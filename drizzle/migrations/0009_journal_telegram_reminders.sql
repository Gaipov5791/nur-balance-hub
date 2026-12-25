CREATE TABLE public.user_telegram (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  chat_id bigint NOT NULL,
  tg_username text,
  linked_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX user_telegram_chat_id_idx ON public.user_telegram (chat_id);
GRANT SELECT ON public.user_telegram TO authenticated;
GRANT ALL ON public.user_telegram TO service_role;
ALTER TABLE public.user_telegram ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User reads own telegram link" ON public.user_telegram
  FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE TABLE public.user_telegram_link_codes (
  code text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX user_telegram_link_codes_user_idx ON public.user_telegram_link_codes (user_id);
GRANT ALL ON public.user_telegram_link_codes TO service_role;
ALTER TABLE public.user_telegram_link_codes ENABLE ROW LEVEL SECURITY;

-- Codes start with "j" so the bot can tell them from therapist codes (pure hex).
CREATE OR REPLACE FUNCTION public.create_journal_telegram_link_code()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_code text;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  DELETE FROM public.user_telegram_link_codes WHERE user_id = auth.uid() OR expires_at < now();
  new_code := 'j' || replace(gen_random_uuid()::text, '-', '');
  INSERT INTO public.user_telegram_link_codes (code, user_id, expires_at)
    VALUES (new_code, auth.uid(), now() + interval '30 minutes');
  RETURN new_code;
END $$;
REVOKE ALL ON FUNCTION public.create_journal_telegram_link_code() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_journal_telegram_link_code() TO authenticated;

CREATE OR REPLACE FUNCTION public.unlink_my_journal_telegram()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  DELETE FROM public.user_telegram WHERE user_id = auth.uid();
END $$;
REVOKE ALL ON FUNCTION public.unlink_my_journal_telegram() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.unlink_my_journal_telegram() TO authenticated;

CREATE OR REPLACE FUNCTION public.consume_journal_telegram_link_code(_code text, _chat_id bigint, _username text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  uid uuid;
BEGIN
  DELETE FROM public.user_telegram_link_codes
    WHERE code = _code AND expires_at > now()
    RETURNING user_id INTO uid;
  IF uid IS NULL THEN RETURN false; END IF;
  INSERT INTO public.user_telegram (user_id, chat_id, tg_username, linked_at)
    VALUES (uid, _chat_id, NULLIF(_username, ''), now())
    ON CONFLICT (user_id) DO UPDATE
      SET chat_id = EXCLUDED.chat_id, tg_username = EXCLUDED.tg_username, linked_at = now();
  RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.consume_journal_telegram_link_code(text, bigint, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_journal_telegram_link_code(text, bigint, text) TO service_role;