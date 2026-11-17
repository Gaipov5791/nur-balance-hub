import { Link } from "@tanstack/react-router";
import { LEGAL_DOCS } from "@/content/legal";
import { PaymentBadges, PaymentInfo } from "@/components/PaymentBadges";

type Kind = keyof typeof LEGAL_DOCS;

const isHeading = (t: string) => /^\d+\.\s+\S/.test(t);

export function LegalPage({ kind }: { kind: Kind }) {
  const [title, subtitle, ...rest] = LEGAL_DOCS[kind];
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 text-foreground">
      <nav className="mb-6 flex flex-wrap gap-3 text-sm">
        <Link to="/" className="text-primary underline-offset-4 hover:underline">← На главную</Link>
        <Link to="/terms" className="text-muted-foreground hover:text-primary">Оферта</Link>
        <Link to="/privacy" className="text-muted-foreground hover:text-primary">Конфиденциальность</Link>
        <Link to="/refund" className="text-muted-foreground hover:text-primary">Возврат</Link>
        <Link to="/cancel-subscription" className="text-muted-foreground hover:text-primary">Отмена подписки</Link>
        <Link to="/therapist-offer" className="text-muted-foreground hover:text-primary">Для психологов</Link>
      </nav>
      <h1 className="font-display text-2xl md:text-3xl">{title}</h1>
      <p className="mt-2 text-muted-foreground">{subtitle}</p>
      <div className="mt-8 space-y-3 leading-relaxed">
        {rest.map((p, i) =>
          isHeading(p) ? (
            <h2 key={i} className="pt-4 font-display text-lg">{p}</h2>
          ) : (
            <p key={i} className="break-words text-sm md:text-base">{p}</p>
          ),
        )}
      </div>
      {kind !== "privacy" ? <PaymentInfo className="mt-10" /> : null}
      <footer className="mt-10 border-t border-border pt-6">
        <PaymentBadges centered />
        <LegalLinks className="mt-3" />
      </footer>
    </main>
  );
}

export function LegalLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground ${className}`}>
      <Link to="/terms" className="hover:text-primary underline-offset-2 hover:underline">Оферта</Link>
      <Link to="/privacy" className="hover:text-primary underline-offset-2 hover:underline">Конфиденциальность</Link>
      <Link to="/refund" className="hover:text-primary underline-offset-2 hover:underline">Возврат средств</Link>
      <Link to="/cancel-subscription" className="hover:text-primary underline-offset-2 hover:underline">Правила отмены подписки</Link>
      <Link to="/therapist-offer" className="hover:text-primary underline-offset-2 hover:underline">Договор-оферта для психологов</Link>
    </div>
  );
}
