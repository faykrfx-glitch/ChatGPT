import { describe, expect, it } from "vitest";
import { planLimits } from "../lib/limits/plans";
import { toCSVFlashcards, toMarkdown } from "../lib/exports/formatters";

describe("plan limits", () => {
  it("defines premium above free", () => {
    expect(planLimits.PREMIUM.documents).toBeGreaterThan(planLimits.FREE.documents);
    expect(planLimits.PREMIUM.requests).toBeGreaterThan(planLimits.FREE.requests);
  });
});

describe("exports", () => {
  it("creates markdown", () => {
    expect(toMarkdown("Title", "Body")).toContain("# Title");
  });

  it("creates csv", () => {
    expect(toCSVFlashcards([{ question: "Q", answer: "A" }])).toContain("question,answer");
  });
});
