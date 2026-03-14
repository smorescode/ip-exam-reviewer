import type { Difficulty, ReviewerQuestion, TopicDefinition } from "../../data/reviewer-data";

export type View =
  | "home"
  | "dashboard"
  | "practice"
  | "exam"
  | "topics"
  | "mock"
  | "roadmap"
  | "analytics";

export type SessionQuestion = ReviewerQuestion & {
  sessionOptions: string[];
  sessionAnswerIndex: number;
};

export type SavedAnswer = {
  questionId: string;
  topicId: string;
  correct: boolean;
  difficulty: Difficulty;
  mode: "practice" | "exam" | "mock";
  timestamp: number;
};

export type TopicStat = {
  topic: TopicDefinition;
  attempts: number;
  correct: number;
  accuracy: number;
};
