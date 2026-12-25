import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const sql = readFileSync(join(root, "drizzle/migrations/0008_journal_owner_only.sql"), "utf8");

describe("journal privacy SQL", () => {
  it("removes administrator access to journal entries", () => {
    expect(sql).toContain('DROP POLICY IF EXISTS "Admins view all entries" ON public.journal_entries');
  });

  it("lets only the owner open journal media", () => {
    const policy = sql.slice(sql.indexOf('CREATE POLICY "Owners view journal videos"'), sql.indexOf("CREATE UNIQUE INDEX"));
    expect(policy).toContain("bucket_id = 'journal-videos'");
    expect(policy).toContain("(storage.foldername(name))[1]");
    expect(policy).not.toContain("has_role");
  });

  it("never stores the same recording twice", () => {
    expect(sql).toContain("CREATE UNIQUE INDEX IF NOT EXISTS journal_entries_video_path_key");
    expect(sql).toContain("WHEN unique_violation");
  });
});
