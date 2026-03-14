import type { Difficulty } from "../../../data/reviewer-data";
import type { SessionQuestion } from "../../../lib/reviewer/types";
import { QuestionCard } from "../QuestionCard";
import { Card } from "../ui";

export function PracticeSection({
  practiceTopic,
  practiceDifficulty,
  practiceQuestion,
  practiceSelection,
  practiceReveal,
  topics,
  onChangeTopic,
  onChangeDifficulty,
  onSelectAnswer,
  onSubmit,
  onShowAnswer,
  onNext,
}: {
  practiceTopic: string;
  practiceDifficulty: Difficulty | "all";
  practiceQuestion: SessionQuestion;
  practiceSelection: number | null;
  practiceReveal: boolean;
  topics: Array<{ id: string; name: string }>;
  onChangeTopic: (topic: string) => void;
  onChangeDifficulty: (difficulty: Difficulty | "all") => void;
  onSelectAnswer: (index: number) => void;
  onSubmit: () => void;
  onShowAnswer: () => void;
  onNext: () => void;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Card title="Practice Controls" subtitle="Filter questions gradually so the session never feels overloaded.">
        <label className="mb-3 block text-sm text-slate-300">Topic</label>
        <select
          className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3"
          onChange={(event) => onChangeTopic(event.target.value)}
          value={practiceTopic}
        >
          <option value="all">All topics</option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.name}
            </option>
          ))}
        </select>

        <label className="mb-3 mt-5 block text-sm text-slate-300">Difficulty</label>
        <select
          className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3"
          onChange={(event) => onChangeDifficulty(event.target.value as Difficulty | "all")}
          value={practiceDifficulty}
        >
          <option value="all">All difficulty levels</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <div className="mt-6 space-y-3 rounded-[1.4rem] border border-white/10 bg-white/4 p-4 text-sm text-slate-300">
          <p>Answers stay hidden until you submit, tap “Show Answer,” or enter review mode.</p>
          <p>Adaptive targeting improves automatically when weak topics fall behind your average.</p>
        </div>
      </Card>

      <Card title="Practice Question" subtitle={`${practiceQuestion.topicName} • ${practiceQuestion.difficulty}`}>
        <QuestionCard
          question={practiceQuestion}
          selectedIndex={practiceSelection}
          onSelect={onSelectAnswer}
          revealAnswer={practiceReveal}
          reviewMode={practiceReveal}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={onSubmit} type="button">
            Submit Answer
          </button>
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-white" onClick={onShowAnswer} type="button">
            Show Answer
          </button>
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-white" onClick={onNext} type="button">
            Next Question
          </button>
        </div>
        {practiceReveal && (
          <div className="mt-5 rounded-[1.4rem] border border-emerald-300/25 bg-emerald-400/10 p-4">
            <p className="text-sm font-semibold text-emerald-200">
              Correct answer: {String.fromCharCode(97 + practiceQuestion.sessionAnswerIndex)}){" "}
              {practiceQuestion.sessionOptions[practiceQuestion.sessionAnswerIndex]}
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-200">{practiceQuestion.explanation}</p>
          </div>
        )}
      </Card>
    </section>
  );
}
