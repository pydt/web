import type { CivGame } from "pydt-shared";
import type { FaqSection } from "./faq-content";

// The same markdown as the game page's Info tab. It comes from the api's game metadata, so there's
// only one copy to keep up to date.
export const gameInfoSection = (
  games: Pick<CivGame, "id" | "displayName" | "setupInfo" | "tips">[],
): FaqSection | undefined => {
  const questions = games
    .filter(game => game.setupInfo || game.tips)
    .map(game => ({
      // e.g. #civ7-info, #old-world-info
      id: `${game.id.toLowerCase().replace(/_/g, "-")}-info`,
      question: game.displayName,
      answer: [game.setupInfo, game.tips].filter(Boolean).join("\n\n"),
    }));

  return questions.length ? { id: "game-info", title: "Game-specific info", questions } : undefined;
};
