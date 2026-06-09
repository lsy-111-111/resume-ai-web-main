import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { competitions } from "@/content/competitions";

const forbiddenAbsoluteClaims = ["必然加分", "一定加分", "固定加分", "保证加分"];

describe("competition detail content", () => {
  it("provides complete details for all competitions", () => {
    expect(competitions).toHaveLength(14);

    for (const competition of competitions) {
      expect(competition.detail.intro.trim()).not.toBe("");
      expect(competition.detail.participationPath.trim()).not.toBe("");
      expect(competition.detail.userValue.trim()).not.toBe("");
      expect(competition.detail.resumeBullets.length).toBeGreaterThanOrEqual(3);
      expect(competition.detail.resumeBullets.every((item) => item.trim().length > 0)).toBe(true);
      expect(competition.coverImage.src).toMatch(/^\/competition-posters\/.+\.webp$/);
      expect(competition.coverImage.alt.trim()).not.toBe("");
      expect(competition.coverImage.alt).toContain(competition.name);
      expect(competition.coverImage.sourceName.trim()).not.toBe("");
      expect(competition.coverImage.sourceUrl.trim()).not.toBe("");
      expect(["official", "notice", "fallback"]).toContain(competition.coverImage.kind);
    }
  });

  it("points every cover image at a local poster asset", () => {
    for (const competition of competitions) {
      const assetPath = path.join(process.cwd(), "public", competition.coverImage.src.replace(/^\//, ""));
      expect(existsSync(assetPath), `${competition.id} cover image exists`).toBe(true);
    }
  });

  it("keeps benefit language conservative", () => {
    const allDetailText = competitions
      .flatMap((competition) => [
        competition.detail.intro,
        competition.detail.participationPath,
        competition.detail.userValue,
        ...competition.detail.resumeBullets
      ])
      .join("\n");

    for (const claim of forbiddenAbsoluteClaims) {
      expect(allDetailText).not.toContain(claim);
    }

    expect(allDetailText).toContain("以学校政策为准");
  });
});
