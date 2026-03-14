import { formatMinutes } from "../../../lib/reviewer/session";
import type { SessionQuestion, TopicStat } from "../../../lib/reviewer/types";
import { QuestionCard } from "../QuestionCard";
import { Card, Metric } from "../ui";

export function MockSection({
  mockQuestions,
  mockAnswers,
  mockSubmitted,
  mockTimerEnabled,
  mockSecondsLeft,
  mockScore,
  weakTopics,
  onStartMock,
  onSubmitMock,
  onSelectAnswer,
  onToggleTimer,
}: {
  mockQuestions: SessionQuestion[];
  mockAnswers: Record<string, number>;
  mockSubmitted: boolean;
  mockTimerEnabled: boolean;
  mockSecondsLeft: number;
  mockScore: { correct: number; total: number; percent: number } | null;
  weakTopics: TopicStat[];
  onStartMock: () => void;
  onSubmitMock: () => void;
  onSelectAnswer: (questionId: string, value: number) => void;
  onToggleTimer: () => void;
}) {
  return (
    <section className="space-y-6">
      <Card title="Mock Exam Simulation" subtitle="100 exam-style questions, mixed topics, timed simulation.">
        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={onStartMock} type="button">
            Generate full mock exam
          </button>
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-white" onClick={onSubmitMock} type="button">
            Submit mock
          </button>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input checked={mockTimerEnabled} onChange={onToggleTimer} type="checkbox" />
            Enable timer
          </label>
          <span className="rounded-full bg-white/8 px-3 py-1 text-sm text-cyan-200">
            Time left: {formatMinutes(mockSecondsLeft)}
          </span>
        </div>
      </Card>

      {mockQuestions.length > 0 && (
        <Card title="Mock Questions" subtitle="Designed to feel like a full-length readiness check.">
          <div className="space-y-5">
            {mockQuestions.slice(0, 15).map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                index={index + 1}
                selectedIndex={mockAnswers[question.id] ?? null}
                onSelect={(value) => onSelectAnswer(question.id, value)}
                revealAnswer={mockSubmitted}
                reviewMode={mockSubmitted}
              />
            ))}
            <p className="rounded-2xl border border-white/10 bg-white/4 p-4 text-sm text-slate-300">
              The simulation contains 100 questions. To keep the page usable, this screen previews the first 15 items while still scoring the full randomized set in state.
            </p>
          </div>
        </Card>
      )}

      {mockScore && (
        <Card title="Mock Analytics" subtitle="Use this to decide whether you are ready to sit the exam again.">
          <div className="grid gap-4 sm:grid-cols-4">
            <Metric label="Score" value={`${mockScore.percent}%`} />
            <Metric label="Correct" value={`${mockScore.correct}/${mockScore.total}`} />
            <Metric label="Weak areas" value={weakTopics[0]?.topic.name ?? "Not enough data"} />
            <Metric label="Status" value={mockScore.percent >= 80 ? "Ready to pass" : "Continue training"} />
          </div>
        </Card>
      )}
    </section>
  );
}
