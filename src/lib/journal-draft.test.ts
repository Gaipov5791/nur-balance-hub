import { describe, expect, it } from "vitest";
import { DRAFT_MAX_AGE_MS, isDraftExpired, isEmptyDraftForm, parseDraftForm } from "./journal-draft";

describe("journal draft", () => {
  it("restores the chosen emotion, intensity and note", () => {
    expect(parseDraftForm(JSON.stringify({ mood: "joy", level: 4, note: "день" }))).toEqual({
      mood: "joy",
      level: 4,
      note: "день",
    });
  });

  it("ignores broken or foreign values instead of failing the page", () => {
    expect(parseDraftForm("{oops")).toBeNull();
    expect(parseDraftForm(null)).toBeNull();
    expect(parseDraftForm(JSON.stringify({ mood: "rage", level: 9, note: "x" }))).toEqual({
      mood: null,
      level: 3,
      note: "x",
    });
  });

  it("does not keep an empty draft", () => {
    expect(isEmptyDraftForm({ mood: null, level: 3, note: "  " })).toBe(true);
    expect(parseDraftForm(JSON.stringify({ mood: null, level: 2, note: "" }))).toBeNull();
  });

  it("drops a forgotten recording after three days", () => {
    const now = 1_000_000_000_000;
    expect(isDraftExpired(now - DRAFT_MAX_AGE_MS + 1000, now)).toBe(false);
    expect(isDraftExpired(now - DRAFT_MAX_AGE_MS - 1000, now)).toBe(true);
  });
});
