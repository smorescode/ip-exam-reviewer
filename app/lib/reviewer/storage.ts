import type { SavedAnswer } from "./types";

export const storageKey = "ip-reviewer-state-v1";

export function readStoredState() {
  if (typeof window === "undefined") {
    return {
      answers: [] as SavedAnswer[],
      recentScores: [] as number[],
    };
  }

  const raw = window.localStorage.getItem(storageKey);
  if (!raw) {
    return {
      answers: [] as SavedAnswer[],
      recentScores: [] as number[],
    };
  }

  try {
    const parsed = JSON.parse(raw) as {
      answers?: SavedAnswer[];
      recentScores?: number[];
    };

    return {
      answers: parsed.answers ?? [],
      recentScores: parsed.recentScores ?? [],
    };
  } catch {
    return {
      answers: [] as SavedAnswer[],
      recentScores: [] as number[],
    };
  }
}
