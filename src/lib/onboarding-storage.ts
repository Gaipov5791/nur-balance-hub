const STORIES_SEEN_KEY = "nur-stories-seen";

export function hasSeenStories(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORIES_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markStoriesSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORIES_SEEN_KEY, "1");
  } catch {
    // Private browsing may disallow storage; flow continues without persistence.
  }
}

export function clearStoriesSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORIES_SEEN_KEY);
  } catch {
    // Ignore storage errors.
  }
}
