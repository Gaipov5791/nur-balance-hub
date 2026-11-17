import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/cancel-subscription")({
  head: () => ({
    meta: [
      { title: "Правила отмены подписки — Nur Balance" },
      { name: "description", content: "Порядок отмены подписки Nur Balance, сохранение доступа и контакты для обращения." },
      { property: "og:title", content: "Правила отмены подписки — Nur Balance" },
      { property: "og:description", content: "Условия отмены подписки и доступа до конца оплаченного периода." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage kind="cancelSubscription" />,
});