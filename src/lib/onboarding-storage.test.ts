import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearStoriesSeen,
  hasSeenStories,
  markStoriesSeen,
} from "./onboarding-storage";
import { ONBOARDING_STORIES } from "@/data/onboarding-stories";

describe("onboarding-storage", () => {
  const store = new Map<string, string>();

  beforeEach(() => {
    store.clear();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("starts unseen and marks seen", () => {
    expect(hasSeenStories()).toBe(false);
    markStoriesSeen();
    expect(hasSeenStories()).toBe(true);
    clearStoriesSeen();
    expect(hasSeenStories()).toBe(false);
  });
});

describe("onboarding-stories", () => {
  it("has seven TZ slides ending with CTA", () => {
    expect(ONBOARDING_STORIES).toHaveLength(7);
    expect(ONBOARDING_STORIES[0]?.title).toContain("Nur Balance");
    expect(ONBOARDING_STORIES.at(-1)?.cta).toBe("Начнём!");
  });
});
