import { FAQ_SECTIONS } from "./faq-content";
import { gameInfoSection } from "./game-info-section";

describe("gameInfoSection", () => {
  it("lists only games with info, setup first", () => {
    const section = gameInfoSection([
      { id: "CIV7", displayName: "Civilization 7", setupInfo: "Get the mod.", tips: "- Tip" },
      { id: "CIV5", displayName: "Civilization 5" },
      { id: "OLD_WORLD", displayName: "Old World", setupInfo: "1. Step" },
    ]);

    expect(section?.questions).toEqual([
      { id: "civ7-info", question: "Civilization 7", answer: "Get the mod.\n\n- Tip" },
      { id: "old-world-info", question: "Old World", answer: "1. Step" },
    ]);
  });

  it("leaves the section out until there's something to show", () => {
    expect(gameInfoSection([])).toBeUndefined();
  });

  it("doesn't reuse an existing anchor", () => {
    const ids = FAQ_SECTIONS.flatMap(s => [s.id, ...s.questions.map(q => q.id)]);

    expect(ids.filter(id => id === "game-info" || id.endsWith("-info"))).toEqual([]);
  });
});
