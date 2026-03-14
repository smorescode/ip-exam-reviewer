import { questionBank, type Difficulty, type ReviewerQuestion } from "../../data/reviewer-data";
import type { SessionQuestion, View } from "./types";

export const letters = ["a", "b", "c", "d"];

export const viewLabels: Record<View, string> = {
  home: "Home",
  dashboard: "Dashboard",
  practice: "Practice",
  exam: "Exam Mode",
  topics: "Topic Review",
  mock: "Mock Exam",
  roadmap: "Roadmap",
  analytics: "Analytics",
};

export function shuffleArray<T>(items: T[]) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

export function randomizeQuestion(question: ReviewerQuestion): SessionQuestion {
  const pairs = question.options.map((option, index) => ({
    option,
    isAnswer: index === question.answerIndex,
  }));
  const shuffled = shuffleArray(pairs);

  return {
    ...question,
    sessionOptions: shuffled.map((pair) => pair.option),
    sessionAnswerIndex: shuffled.findIndex((pair) => pair.isAnswer),
  };
}

export function createMixedSet(
  size: number,
  options?: {
    topicId?: string;
    difficulty?: Difficulty | "all";
    excludeIds?: string[];
  },
) {
  const exclude = new Set(options?.excludeIds ?? []);
  const filtered = questionBank.filter((question) => {
    const matchesTopic = options?.topicId ? question.topicId === options.topicId : true;
    const matchesDifficulty =
      !options?.difficulty || options.difficulty === "all"
        ? true
        : question.difficulty === options.difficulty;

    return matchesTopic && matchesDifficulty && !exclude.has(question.id);
  });

  const topicGroups = new Map<string, ReviewerQuestion[]>();
  for (const question of filtered) {
    const group = topicGroups.get(question.topicId) ?? [];
    group.push(question);
    topicGroups.set(question.topicId, group);
  }

  const topicIds = shuffleArray([...topicGroups.keys()]);
  const picked: ReviewerQuestion[] = [];

  while (picked.length < size && topicIds.length > 0) {
    let addedInPass = false;

    for (const topicId of topicIds) {
      const group = topicGroups.get(topicId);
      if (!group?.length) continue;
      picked.push(group.shift()!);
      addedInPass = true;
      if (picked.length >= size) break;
    }

    if (!addedInPass) break;
  }

  if (picked.length < size) {
    for (const question of shuffleArray(filtered)) {
      if (picked.some((item) => item.id === question.id)) continue;
      picked.push(question);
      if (picked.length >= size) break;
    }
  }

  return picked.slice(0, size).map(randomizeQuestion);
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function percentage(value: number, total: number) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

export function formatMinutes(seconds: number) {
  const safe = Math.max(seconds, 0);
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export function getTopicColor(score: number) {
  if (score >= 80) return "bg-emerald-400";
  if (score >= 60) return "bg-amber-400";
  return "bg-rose-400";
}
