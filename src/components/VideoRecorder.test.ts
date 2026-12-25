import { describe, expect, it } from "vitest";
import { mimeCandidates, prefersMp4 } from "./VideoRecorder";

const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const IPHONE_CHROME =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0 Mobile/15E148 Safari/604.1";
const ANDROID_CHROME =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36";
const MAC_SAFARI =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15";

describe("recording format", () => {
  it("records MP4 first on iPhone and Safari", () => {
    expect(prefersMp4(IPHONE)).toBe(true);
    expect(prefersMp4(IPHONE_CHROME)).toBe(true);
    expect(prefersMp4(MAC_SAFARI)).toBe(true);
    expect(mimeCandidates(false, true)[0]).toContain("video/mp4");
    expect(mimeCandidates(true, true)[0]).toBe("audio/mp4");
  });

  it("keeps WebM first elsewhere", () => {
    expect(prefersMp4(ANDROID_CHROME)).toBe(false);
    expect(mimeCandidates(false, false)[0]).toContain("video/webm");
    expect(mimeCandidates(true, false)[0]).toContain("audio/webm");
  });
});
