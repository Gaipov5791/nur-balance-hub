import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Loader2, Send, Unlink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { getJournalTelegramLink, sendJournalTelegramTest } from "@/lib/telegram.functions";

/** Lets the user connect the Telegram bot for journal reminders (used in the journal and in settings). */
export function JournalTelegramConnect() {
  const { user } = useProfile();
  const qc = useQueryClient();
  const [link, setLink] = useState<string | null>(null);
  const [busy, setBusy] = useState<"link" | "test" | "unlink" | null>(null);
  const key = ["journal-telegram", user?.id];

  const status = useQuery({
    queryKey: key,
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_telegram")
        .select("tg_username, linked_at")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    // While a connect link is open, check every few seconds for the bot confirmation.
    refetchInterval: (q) => (link && !q.state.data ? 4000 : false),
  });

  const createLink = async () => {
    setBusy("link");
    try {
      const r = await getJournalTelegramLink();
      setLink(r.url);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Не удалось создать ссылку", {
        action: { label: "Повторить", onClick: () => void createLink() },
      });
    } finally {
      setBusy(null);
    }
  };

  const test = async () => {
    setBusy("test");
    try {
      await sendJournalTelegramTest();
      toast.success("Тестовое сообщение отправлено в Telegram");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Не удалось отправить сообщение");
    } finally {
      setBusy(null);
    }
  };

  const unlink = async () => {
    setBusy("unlink");
    const { error } = await supabase.rpc("unlink_my_journal_telegram");
    setBusy(null);
    if (error) {
      toast.error("Не удалось отключить Telegram");
      return;
    }
    setLink(null);
    await qc.invalidateQueries({ queryKey: key });
    toast.success("Напоминания в Telegram отключены");
  };

  if (!user) return null;

  return (
    <div className="mt-4 rounded-2xl bg-secondary/70 p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <Send className="size-4 shrink-0 text-primary" /> Напоминание в Telegram
      </p>

      {status.isLoading ? (
        <p className="mt-2 text-sm text-muted-foreground">Проверяем подключение…</p>
      ) : status.data ? (
        <>
          <p className="mt-2 break-words text-sm text-muted-foreground">
            Подключено
            {status.data.tg_username ? (
              <span className="font-medium text-foreground"> · @{status.data.tg_username}</span>
            ) : null}
            . Напоминание придёт в Telegram вместо письма в выбранное время.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => void test()} disabled={!!busy}>
              {busy === "test" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              Отправить тест
            </Button>
            <Button size="sm" variant="ghost" onClick={() => void unlink()} disabled={!!busy}>
              <Unlink className="size-4" /> Отключить
            </Button>
          </div>
        </>
      ) : link ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Открой бота и нажми «Старт» (Start). Ссылка действует 30 минут — после этого здесь
            появится «Подключено».
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button asChild size="sm">
              <a href={link} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" /> Открыть Telegram
              </a>
            </Button>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin" /> Ждём подтверждения от бота
            </span>
          </div>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Подключи бота — и напоминание будет приходить сообщением в Telegram, а не письмом. В
            сообщении нет текста твоих записей.
          </p>
          <Button className="mt-3" size="sm" onClick={() => void createLink()} disabled={!!busy}>
            {busy === "link" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Подключить Telegram
          </Button>
        </>
      )}
    </div>
  );
}
