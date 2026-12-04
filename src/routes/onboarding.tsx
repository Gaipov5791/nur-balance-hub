import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { StoriesOnboarding } from "@/components/onboarding/StoriesOnboarding";
import {
  hasSeenStories,
  markStoriesSeen,
} from "@/lib/onboarding-storage";

const searchSchema = z.object({
  replay: z.union([z.literal("1"), z.literal(1), z.boolean()]).optional(),
});

function isReplay(value: unknown): boolean {
  return value === true || value === 1 || value === "1";
}

export const Route = createFileRoute("/onboarding")({
  ssr: false,
  validateSearch: (s) => searchSchema.parse(s),
  beforeLoad: ({ search }) => {
    if (!isReplay(search.replay) && hasSeenStories()) {
      throw redirect({ to: "/auth", search: { mode: "welcome" } });
    }
  },
  head: () => ({
    meta: [
      { title: "Знакомство — Nur Balance" },
      {
        name: "description",
        content:
          "Короткое знакомство с Nur Balance: Нур Ай, дневник, трекер настроения, анализ и каталог психологов.",
      },
      { property: "og:title", content: "Знакомство — Nur Balance" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OnboardingPage,
});

function OnboardingPage() {
  const navigate = useNavigate();

  const complete = () => {
    markStoriesSeen();
    void navigate({ to: "/auth", search: { mode: "welcome" }, replace: true });
  };

  return <StoriesOnboarding onComplete={complete} />;
}
