import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Download, Loader2, Mic, RefreshCw, Save, Video } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { CoinsPanel, TipPanel } from "@/components/panels";
import { ReminderInline } from "@/components/ReminderInline";
import { DailyQuestionCard } from "@/components/DailyQuestionCard";
import { FirstVisitHint } from "@/components/FirstVisitHint";
import { VideoRecorder, formatTime, type RecordingResult, type RecorderState } from "@/components/VideoRecorder";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { moodKeys, moods, type MoodKey } from "@/data/demo";
import { useAuth } from "@/hooks/useAuth";
import { createJournalEntry, MAX_RECORD_SECONDS, VIDEO_BUCKET } from "@/lib/journal.functions";
import {
  clearDraftForm,
  clearDraftRecording,
  loadDraftForm,
  loadDraftRecording,
  saveDraftForm,
  saveDraftRecording,
} from "@/lib/journal-draft";
import { localDateString, uploadWithRetry } from "@/lib/upload";

export const Route = createFileRoute("/_authenticated/journal")({
  head: () => ({
    meta: [
      { title: "Видео-дневник эмоций — Nur Balance" },
      {
        name: "description",
        content:
          "Запиши короткое видео о своём дне, отметь эмоцию по шкале от 1 до 5 — запись увидишь только ты.",
      },
      { property: "og:title", content: "Видео-дневник эмоций — Nur Balance" },
      {
        property: "og:description",
        content: "Запись до 3 минут, метка настроения и продолжение твоей серии дней.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JournalPage,
  errorComponent: ({ error, reset }) => (
    <AppShell title="Видео-дневник">
      <div className="surface p-6 text-center">
        <p className="font-semibold">Страница дневника не загрузилась</p>
        <p className="mt-1 text-sm text-muted-foreground">{error instanceof Error ? error.message : String(error)}</p>
        <Button className="mt-4" onClick={reset}>
          Попробовать снова
        </Button>
      </div>
    </AppShell>
  ),
});

type SaveStep = "idle" | "uploading" | "saving" | "done" | "failed";

function extFor(mime: string) {
  if (mime.startsWith("audio/")) {
    if (mime.includes("mp4")) return "m4a";
    if (mime.includes("ogg")) return "ogg";
    return "weba";
  }
  return mime.includes("mp4") ? "mp4" : "webm";
}

function JournalPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const createEntry = useServerFn(createJournalEntry);

  const [recordMode, setRecordMode] = useState<"video" | "audio">("video");
  const [recorderState, setRecorderState] = useState<RecorderState>("idle");
  const [recording, setRecording] = useState<RecordingResult | null>(null);
  const [mood, setMood] = useState<MoodKey | null>(null);
  const [level, setLevel] = useState(3);
  const [note, setNote] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [step, setStep] = useState<SaveStep>("idle");
  const [progressText, setProgressText] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  // Remember uploaded paths so a retry after a server error doesn't re-upload.
  const [uploaded, setUploaded] = useState<{ video: string; thumb: string | null } | null>(null);

  // An unsaved recording brought back from this device after the page was closed.
  const [restored, setRestored] = useState<RecordingResult | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  const savingRef = useRef(false);
  // One file name per recording: a repeated submit can never create a second entry.
  const uploadBaseRef = useRef<string | null>(null);
  const saveSectionRef = useRef<HTMLElement>(null);
  const userId = user?.id ?? null;

  const busy = step === "uploading" || step === "saving";
  const hasUnsaved = !!recording && step !== "done";

  // Bring back the unfinished entry (emotion, note and the recording itself).
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    const form = loadDraftForm(userId);
    if (form) {
      setMood(form.mood);
      setLevel(form.level);
      setNote(form.note);
    }
    setDraftReady(true);
    void loadDraftRecording(userId).then((draft) => {
      if (cancelled || !draft) return;
      const result: RecordingResult = {
        blob: draft.blob,
        mimeType: draft.mimeType,
        durationSeconds: draft.durationSeconds,
        thumbnail: draft.thumbnail,
        previewUrl: URL.createObjectURL(draft.blob),
      };
      uploadBaseRef.current = null;
      setRecordMode(draft.mode);
      setRestored(result);
      setRecording(result);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (!userId || !draftReady || step === "done") return;
    saveDraftForm(userId, { mood, level, note });
  }, [userId, draftReady, step, mood, level, note]);

  useEffect(() => {
    if (!hasUnsaved) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasUnsaved]);

  const resetForm = () => {
    setRecording(null);
    setRestored(null);
    uploadBaseRef.current = null;
    if (userId) void clearDraftRecording(userId);
    setUploaded(null);
    setStep("idle");
    setSaveError(null);
    setProgressText("");
  };

  const downloadRecording = () => {
    if (!recording) return;
    const a = document.createElement("a");
    a.href = recording.previewUrl;
    a.download = `nur-balance-${localDateString()}.${extFor(recording.mimeType)}`;
    a.click();
  };

  const save = async () => {
    if (!recording || !mood || !user) return;
    if (savingRef.current) return; // a second tap while the first one is still running
    savingRef.current = true;
    setSaveError(null);
    let failedAt: "upload" | "save" = "upload";
    try {
      let paths = uploaded;
      if (!paths) {
        setStep("uploading");
        uploadBaseRef.current ??= `${user.id}/${Date.now()}-${crypto.randomUUID()}`;
        const base = uploadBaseRef.current;
        const videoPath = `${base}.${extFor(recording.mimeType)}`;
        await uploadWithRetry(VIDEO_BUCKET, videoPath, recording.blob, recording.mimeType, {
          onAttempt: (a, t) =>
            setProgressText(a === 1 ? "Загружаем запись…" : `Повторная попытка ${a} из ${t}…`),
        });
        let thumbPath: string | null = null;
        if (recording.thumbnail) {
          try {
            thumbPath = await uploadWithRetry(VIDEO_BUCKET, `${base}.jpg`, recording.thumbnail, "image/jpeg", {
              attempts: 2,
              timeoutMs: 30_000,
            });
          } catch (err) {
            console.warn("thumbnail upload skipped", err);
            thumbPath = null; // a missing thumbnail must not block the entry
          }
        }
        paths = { video: videoPath, thumb: thumbPath };
        setUploaded(paths);
      }

      failedAt = "save";
      setStep("saving");
      setProgressText("Сохраняем запись…");
      const result = await createEntry({
        data: {
          entryDate: localDateString(),
          mood,
          level,
          note: note.trim(),
          durationSeconds: recording.durationSeconds,
          videoPath: paths.video,
          thumbnailPath: paths.thumb,
          mimeType: recording.mimeType,
          fileSize: recording.blob.size,
        },
      });
      setStep("done");
      clearDraftForm(user.id);
      void clearDraftRecording(user.id);
      setRestored(null);
      setMood(null);
      setLevel(3);
      setNote("");
      qc.invalidateQueries({ queryKey: ["profile"] });
      qc.invalidateQueries({ queryKey: ["journal"] });
      void result;
      toast.success("Запись сохранена. Её видишь только ты");
    } catch (err) {
      console.error("journal save failed", {
        failedAt,
        error: err,
        mimeType: recording.mimeType,
        sizeBytes: recording.blob.size,
        durationSeconds: recording.durationSeconds,
        online: navigator.onLine,
      });
      setStep("failed");
      setSaveError(err instanceof Error ? err.message : "Неизвестная ошибка");
    } finally {
      savingRef.current = false;
    }
  };

  return (
    <AppShell
      title="Видео-дневник"
      aside={
        <>
          <CoinsPanel />
          <TipPanel />
        </>
      }
    >
      <div className="mb-4">
        <FirstVisitHint
          id="journal-privacy"
          title="Дневник видишь только ты"
          reopenLabel="Кто видит мои записи?"
        >
          <p>
            Видео, голос и заметки доступны только тебе. В приложении их не могут открыть ни другие
            пользователи, ни психологи, ни администраторы Nur Balance.
          </p>
          <p>
            Если ты сам(а) запускаешь ИИ-анализ, речь из записей за выбранный период превращается в
            текст и передаётся ИИ-сервису, чтобы подготовить разбор. Без твоего запуска этого не
            происходит.
          </p>
          <p>
            PIN-код в настройках закрывает архив на этом устройстве — на случай, если телефон
            окажется в чужих руках.
          </p>
        </FirstVisitHint>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="surface flex flex-wrap items-center gap-2 p-2">
            {([
              { id: "video" as const, label: "Видео", icon: Video },
              { id: "audio" as const, label: "Только голос", icon: Mic },
            ]).map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={busy}
                onClick={() => {
                  if (recordMode === opt.id) return;
                  setRecordMode(opt.id);
                  resetForm();
                }}
                className={`flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  recordMode === opt.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/60 text-secondary-foreground hover:bg-secondary"
                }`}
              >
                <opt.icon className="size-4 shrink-0" />
                <span className="truncate">{opt.label}</span>
              </button>
            ))}
          </div>
          <DailyQuestionCard compact />
          <VideoRecorder
            key={recordMode}
            mode={recordMode}
            maxSeconds={MAX_RECORD_SECONDS}
            locked={busy}
            onStateChange={setRecorderState}
            restored={restored}
            onRecorded={(r) => {
              setRecording(r);
              setRestored(null);
              uploadBaseRef.current = null;
              setUploaded(null);
              setStep("idle");
              setSaveError(null);
              if (userId) {
                void saveDraftRecording(userId, {
                  blob: r.blob,
                  mimeType: r.mimeType,
                  durationSeconds: r.durationSeconds,
                  thumbnail: r.thumbnail,
                  mode: recordMode,
                  savedAt: Date.now(),
                });
              }
              // On a phone the save form sits below the recorder: bring it into view.
              if (!window.matchMedia("(min-width: 1024px)").matches) {
                saveSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            onDiscard={resetForm}
          />
          {restored && step !== "done" ? (
            <div role="status" className="rounded-2xl bg-primary-soft p-4 text-sm">
              <p className="font-semibold">Мы вернули твою несохранённую запись</p>
              <p className="mt-1 text-foreground/80">
                Она хранилась только на этом устройстве. Выбери эмоцию и нажми «Сохранить запись» —
                или перезапиши, если она больше не нужна.
              </p>
            </div>
          ) : null}
          <ReminderInline />
          {step === "failed" && saveError ? (
            <div className="surface border-destructive/40 p-4">
              <p className="text-sm font-semibold text-destructive">Не удалось сохранить запись</p>
              <p className="mt-1 text-sm text-muted-foreground">{saveError}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Запись не потеряна: она осталась на этом устройстве и вернётся, даже если закрыть
                страницу. Проверь интернет и повтори.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" onClick={save}>
                  <RefreshCw className="size-4" /> Повторить
                </Button>
                <Button size="sm" variant="secondary" onClick={downloadRecording}>
                  <Download className="size-4" /> Скачать запись
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        <section ref={saveSectionRef} className="surface scroll-mt-24 p-5">
          {step === "done" ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto size-10 text-primary" />
              <h2 className="mt-3 font-display text-base">Запись сохранена</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Она уже в твоём календаре и доступна только тебе.
              </p>
              <div className="mt-5 grid gap-2">
                <Button onClick={() => navigate({ to: "/archive" })}>Открыть календарь</Button>
                <Button variant="secondary" onClick={() => window.location.reload()}>
                  Записать ещё
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-display text-base">Как ты себя чувствуешь?</h2>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {moodKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    disabled={busy}
                    onClick={() => setMood(key)}
                    className={`flex items-center gap-2 rounded-2xl border p-3 text-left text-sm transition-colors ${
                      mood === key
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-secondary/50 hover:bg-secondary"
                    }`}
                  >
                    <span className="shrink-0 text-xl">{moods[key].emoji}</span>
                    <span className="min-w-0 truncate">{moods[key].label}</span>
                  </button>
                ))}
              </div>

              <p className="mt-5 text-sm font-medium">Интенсивность состояния</p>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={busy}
                    onClick={() => setLevel(n)}
                    className={`h-11 flex-1 rounded-xl text-sm font-semibold transition-colors ${
                      level === n
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-primary-soft"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <Textarea
                className="mt-5 min-h-24"
                placeholder="Короткая заметка к записи (необязательно)"
                value={note}
                maxLength={2000}
                disabled={busy}
                onChange={(e) => setNote(e.target.value)}
              />

              <Button
                className="mt-4 w-full"
                size="lg"
                disabled={!mood || !recording || busy}
                onClick={() => setConfirmOpen(true)}
              >
                {busy ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {busy ? progressText : "Сохранить запись"}
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                {!recording
                  ? recorderState === "recording" || recorderState === "paused"
                    ? "Останови запись, чтобы сохранить её"
                    : recordMode === "audio"
                      ? "Сначала запиши голос"
                      : "Сначала запиши видео"
                  : !mood
                    ? "Выбери эмоцию, чтобы сохранить"
                    : "Записи видны только тебе."}{" "}
                <Link to="/settings" className="text-primary hover:underline">
                  Настройки приватности
                </Link>
              </p>
            </>
          )}
        </section>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Сохранить запись?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-1 text-sm">
                <p>
                  {recordMode === "audio" ? "Голосовая запись" : "Видео"}{" "}
                  {recording ? formatTime(recording.durationSeconds) : ""}
                  {recording ? ` · ${(recording.blob.size / 1024 / 1024).toFixed(1)} МБ` : ""}
                </p>
                <p>
                  Эмоция: {mood ? `${moods[mood].emoji} ${moods[mood].label}` : "—"} · интенсивность {level}/5
                </p>
                <p className="text-muted-foreground">
                  Запись загрузится по защищённому соединению в твой личный архив. Её увидишь только
                  ты.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Вернуться</AlertDialogCancel>
            <AlertDialogAction onClick={() => void save()}>Сохранить</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
