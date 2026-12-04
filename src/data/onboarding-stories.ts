export type OnboardingStoryId =
  | "welcome"
  | "nur-ai"
  | "journal"
  | "mood"
  | "analysis"
  | "therapists"
  | "final";

export type OnboardingStory = {
  id: OnboardingStoryId;
  title: string;
  body: string;
  /** Optional future screenshot / illustration URL. */
  image?: string;
  cta?: string;
};

/** Product tour slides — copy from TZ_Nur_Balance_Onboarding. */
export const ONBOARDING_STORIES: OnboardingStory[] = [
  {
    id: "welcome",
    title: "Добро пожаловать в Nur Balance!",
    body: "Пространство, где ты можешь лучше понять себя, свои эмоции и постепенно найти внутренний баланс.",
  },
  {
    id: "nur-ai",
    title: "Нур Ай — твой виртуальный собеседник",
    body: "Делись своими мыслями, переживаниями и эмоциями. Нур Ай поможет выразить то, что у тебя на душе, и посмотреть на ситуацию с другой стороны.",
  },
  {
    id: "journal",
    title: "Твои мысли — в одном месте",
    body: "Записывай свои мысли, чувства и события. Сохраняй важные моменты и возвращайся к ним, когда захочешь.",
  },
  {
    id: "mood",
    title: "Следи за своим настроением",
    body: "Отмечай своё настроение и наблюдай, как меняется твоё эмоциональное состояние со временем.",
  },
  {
    id: "analysis",
    title: "Узнавай себя лучше",
    body: "Анализируй свои записи и настроение, замечай возможные закономерности и открывай новые стороны себя.",
  },
  {
    id: "therapists",
    title: "Профессиональная поддержка рядом",
    body: "Знакомься со специалистами и находи психолога, к которому сможешь обратиться за профессиональной поддержкой.",
  },
  {
    id: "final",
    title: "Готов(а) начать путь к себе?",
    body: "Иногда всё начинается с одного маленького шага. Познай себя. Найди свой баланс.",
    cta: "Начнём!",
  },
];
