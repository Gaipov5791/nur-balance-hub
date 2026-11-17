import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/therapist-offer")({
  head: () => ({
    meta: [
      { title: "Договор-оферта для психологов — Nur Balance" },
      { name: "description", content: "Условия сотрудничества психологов с Nur Balance: запись клиентов, обязанности и расчёты с ИП Ескаринова Аяулым." },
      { property: "og:title", content: "Договор-оферта для психологов — Nur Balance" },
      { property: "og:description", content: "Информационные услуги платформы, обязанности специалистов и порядок расчётов." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage kind="therapistOffer" />,
});