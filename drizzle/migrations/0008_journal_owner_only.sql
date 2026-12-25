-- Journal is owner-only: admins lose read access to entries and media.
DROP POLICY IF EXISTS "Admins view all entries" ON public.journal_entries;

DROP POLICY IF EXISTS "Owners view journal videos" ON storage.objects;
CREATE POLICY "Owners view journal videos" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'journal-videos' AND (select auth.uid())::text = (storage.foldername(name))[1]);

-- One media file = one entry, so a repeated submit can never create a copy.
CREATE UNIQUE INDEX IF NOT EXISTS journal_entries_video_path_key
  ON public.journal_entries (video_path) WHERE video_path IS NOT NULL;

CREATE OR REPLACE FUNCTION public.save_journal_entry(_entry_date date, _mood text, _level integer, _note text, _duration integer, _video_path text, _thumbnail_path text, _mime_type text, _file_size bigint)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  me uuid := auth.uid();
  server_today date := (timezone('utc', now()))::date;
  entry_id uuid;
BEGIN
  IF me IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
  IF _mood NOT IN ('calm', 'joy', 'anxiety', 'sadness', 'tired') THEN
    RAISE EXCEPTION 'Некорректное настроение';
  END IF;
  IF _level < 1 OR _level > 5 THEN
    RAISE EXCEPTION 'Некорректная интенсивность';
  END IF;
  IF _duration < 1 OR _duration > 185 THEN
    RAISE EXCEPTION 'Некорректная длительность';
  END IF;
  IF _video_path IS NULL OR _video_path NOT LIKE me::text || '/%' THEN
    RAISE EXCEPTION 'Недопустимый путь файла';
  END IF;
  IF _thumbnail_path IS NOT NULL AND _thumbnail_path NOT LIKE me::text || '/%' THEN
    RAISE EXCEPTION 'Недопустимый путь файла';
  END IF;
  IF abs(server_today - _entry_date) > 1 THEN
    RAISE EXCEPTION 'Некорректная дата записи';
  END IF;

  -- Repeated submit of the same file returns the entry that already exists.
  SELECT id INTO entry_id FROM public.journal_entries
    WHERE user_id = me AND video_path = _video_path;

  IF entry_id IS NULL THEN
    BEGIN
      INSERT INTO public.journal_entries (
        user_id, entry_date, mood, level, note, duration_seconds,
        video_path, thumbnail_path, mime_type, file_size
      ) VALUES (
        me, _entry_date, _mood, _level, COALESCE(LEFT(_note, 2000), ''), _duration,
        _video_path, _thumbnail_path, _mime_type, COALESCE(_file_size, 0)
      ) RETURNING id INTO entry_id;
      RETURN public._economy_apply_journal(me, entry_id, _entry_date);
    EXCEPTION WHEN unique_violation THEN
      SELECT id INTO entry_id FROM public.journal_entries
        WHERE user_id = me AND video_path = _video_path;
      IF entry_id IS NULL THEN RAISE; END IF;
    END;
  END IF;

  RETURN jsonb_build_object(
    'entryId', entry_id,
    'awards', '[]'::jsonb,
    'total', 0,
    'coins', (SELECT coins FROM public.profiles WHERE id = me),
    'streak', (SELECT streak FROM public.profiles WHERE id = me)
  );
END;
$function$;