/** Freedom Pay signature helpers (pure, testable). */
export type FpParams = Record<string, string>;

/** Live mode is enabled only by an explicit `0`; missing configuration stays safe in test mode. */
export function freedomPayTestingMode(value: string | undefined): "0" | "1" {
  return value === "0" ? "0" : "1";
}

/** Values sorted by key, joined as `script;v1;v2;...;secret`. pg_sig itself is excluded. */
export function fpSignString(script: string, params: FpParams, secret: string): string {
  const values = Object.keys(params)
    .filter((k) => k !== "pg_sig")
    .sort()
    .map((k) => params[k]);
  return [script, ...values, secret].join(";");
}

export async function fpSign(script: string, params: FpParams, secret: string): Promise<string> {
  const { createHash } = await import("node:crypto");
  return createHash("md5").update(fpSignString(script, params, secret), "utf8").digest("hex");
}

export async function fpVerify(script: string, params: FpParams, secret: string): Promise<boolean> {
  const sig = params["pg_sig"];
  if (!sig) return false;
  const expected = await fpSign(script, params, secret);
  const { timingSafeEqual } = await import("node:crypto");
  const a = Buffer.from(sig.toLowerCase());
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function xmlValue(xml: string, tag: string): string | null {
  const m = xml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  if (!m?.[1]) return null;
  return m[1]
    .trim()
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}
