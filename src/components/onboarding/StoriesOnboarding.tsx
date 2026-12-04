import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Brain,
  HeartHandshake,
  Leaf,
  MessageCircleHeart,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ONBOARDING_STORIES,
  type OnboardingStory,
  type OnboardingStoryId,
} from "@/data/onboarding-stories";
import { cn } from "@/lib/utils";

const SLIDE_ICONS: Record<OnboardingStoryId, LucideIcon> = {
  welcome: Leaf,
  "nur-ai": MessageCircleHeart,
  journal: BookOpen,
  mood: HeartHandshake,
  analysis: Brain,
  therapists: Users,
  final: Sparkles,
};

const SWIPE_THRESHOLD = 48;

type StoriesOnboardingProps = {
  onComplete: () => void;
  slides?: OnboardingStory[];
};

export function StoriesOnboarding({
  onComplete,
  slides = ONBOARDING_STORIES,
}: StoriesOnboardingProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const last = index >= slides.length - 1;
  const slide = slides[index]!;
  const Icon = SLIDE_ICONS[slide.id] ?? Leaf;

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(i + 1, slides.length - 1));
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const finish = useCallback(() => {
    onComplete();
  }, [onComplete]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start == null) return;
    const end = e.changedTouches[0]?.clientX;
    if (end == null) return;
    const delta = end - start;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) {
      if (last) finish();
      else goNext();
    } else {
      goPrev();
    }
  };

  const onTapZone = (side: "left" | "right") => {
    if (side === "left") goPrev();
    else if (last) finish();
    else goNext();
  };

  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden bg-background"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Знакомство с Nur Balance"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in oklch, var(--primary) 28%, transparent), transparent), radial-gradient(ellipse 60% 40% at 90% 90%, color-mix(in oklch, var(--accent) 35%, transparent), transparent)",
        }}
      />

      <header className="relative z-30 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {slides.map((s, i) => (
            <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/15">
              <div
                className={cn(
                  "h-full rounded-full bg-primary",
                  !reduceMotion && "transition-[width] duration-300 ease-out",
                )}
                style={{ width: i <= index ? "100%" : "0%" }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end pt-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={finish}
            className="text-muted-foreground"
          >
            Пропустить
          </Button>
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* Tap zones sit behind the footer CTA */}
        <button
          type="button"
          aria-label="Предыдущий слайд"
          className="absolute inset-y-0 left-0 z-20 w-[28%] cursor-pointer bg-transparent"
          onClick={() => onTapZone("left")}
        />
        <button
          type="button"
          aria-label={last ? "Завершить знакомство" : "Следующий слайд"}
          className="absolute inset-y-0 right-0 z-20 w-[72%] cursor-pointer bg-transparent"
          onClick={() => onTapZone("right")}
        />

        <div
          key={slide.id}
          className={cn(
            "relative z-10 flex flex-1 flex-col items-center justify-center text-center pointer-events-none",
            !reduceMotion && "animate-in fade-in duration-300",
          )}
        >
          <div className="mb-8 grid size-28 place-items-center rounded-[2rem] bg-primary-soft text-primary shadow-soft sm:size-32">
            {slide.image ? (
              <img src={slide.image} alt="" className="size-full rounded-[2rem] object-cover" />
            ) : (
              <Icon className="size-14 sm:size-16" strokeWidth={1.5} aria-hidden="true" />
            )}
          </div>
          <h1 className="max-w-sm font-display text-2xl leading-tight tracking-tight sm:text-3xl">
            {slide.title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {slide.body}
          </p>
        </div>

        <div className="relative z-30 mt-4">
          {last && slide.cta ? (
            <Button type="button" size="lg" className="w-full" onClick={finish}>
              {slide.cta}
            </Button>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Нажми справа, чтобы дальше · слева — назад
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
