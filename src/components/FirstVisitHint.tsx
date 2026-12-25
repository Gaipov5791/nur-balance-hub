import { useEffect, useState, type ReactNode } from "react";
import { ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  /** Unique id of the hint; once closed it stays collapsed on this device. */
  id: string;
  title: string;
  /** Label of the small link that opens the hint again after it was closed. */
  reopenLabel: string;
  children: ReactNode;
};

const key = (id: string) => `nur-hint-seen:${id}`;

/** A first-visit explanation that the user can close and reopen at any time. */
export function FirstVisitHint({ id, title, reopenLabel, children }: Props) {
  // Unknown until the browser storage is read, so the server render stays neutral.
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setOpen(window.localStorage.getItem(key(id)) !== "1");
    } catch {
      setOpen(true);
    }
  }, [id]);

  const close = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(key(id), "1");
    } catch {
      // Without storage the hint simply shows again next time.
    }
  };

  if (open === null) return null;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-left text-sm font-medium text-primary hover:underline"
      >
        <ShieldCheck className="size-4 shrink-0" /> {reopenLabel}
      </button>
    );
  }

  return (
    <section
      role="note"
      aria-label={title}
      className="rounded-3xl border border-primary/25 bg-primary-soft p-4 sm:p-5"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <h2 className="flex min-w-0 items-center gap-2 font-display text-base">
          <ShieldCheck className="size-5 shrink-0 text-primary" />
          <span className="min-w-0">{title}</span>
        </h2>
        <button
          type="button"
          onClick={close}
          aria-label="Закрыть подсказку"
          className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-background/60"
        >
          <X className="size-4" />
        </button>
      </div>
      <div className="mt-2 space-y-2 text-sm text-foreground/85">{children}</div>
      <Button size="sm" className="mt-4" onClick={close}>
        Понятно
      </Button>
    </section>
  );
}
