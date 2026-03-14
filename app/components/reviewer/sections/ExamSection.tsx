import { formatMinutes } from "../../../lib/reviewer/session";
import type { SessionQuestion } from "../../../lib/reviewer/types";
import { QuestionCard } from "../QuestionCard";
import { Card, Metric } from "../ui";

export function ExamSection({
  examQuestions,
  examAnswers,
  examSubmitted,
  examTimerEnabled,
  examSecondsLeft,
  examScore,
  onStartExam,
  onSubmitExam,
  onSelectAnswer,
  onToggleTimer,
}: {
  examQuestions: SessionQuestion[];
  examAnswers: Record<string, number>;
  examSubmitted: boolean;
  examTimerEnabled: boolean;
  examSecondsLeft: number;
  examScore: { correct: number; total: number; percent: number } | null;
  onStartExam: () => void;
  onSubmitExam: () => void;
  onSelectAnswer: (questionId: string, value: number) => void;
  onToggleTimer: () => void;
}) {
  return (
    <section className="space-y-6">
      <Card title="Exam Mode" subtitle="30 randomized questions with mixed topics and optional timer.">
        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={onStartExam} type="button">
            Generate new 30-question set
          </button>
          <button className="rounded-full border border-white/15 px-4 py-2 text-sm text-white" onClick={onSubmitExam} type="button">
            Submit exam
          </button>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input checked={examTimerEnabled} onChange={onToggleTimer} type="checkbox" />
            Enable timer
          </label>
          <span className="rounded-full bg-white/8 px-3 py-1 text-sm text-cyan-200">
            Time left: {formatMinutes(examSecondsLeft)}
          </span>
        </div>
      </Card>

      {examQuestions.length > 0 && (
        <Card title="Exam Questions" subtitle="Answers remain hidden until you submit.">
          <div className="space-y-5">
            {examQuestions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                index={index + 1}
                selectedIndex={examAnswers[question.id] ?? null}
                onSelect={(value) => onSelectAnswer(question.id, value)}
                revealAnswer={examSubmitted}
                reviewMode={examSubmitted}
              />
            ))}
          </div>
        </Card>
      )}

      {examScore && (
        <Card title="Exam Results" subtitle="Review mode is now active.">
          <div className="grid gap-4 sm:grid-cols-3">
            <Metric label="Score" value={`${examScore.percent}%`} />
            <Metric label="Correct" value={`${examScore.correct}/${examScore.total}`} />
            <Metric label="Next step" value={examScore.percent >= 80 ? "Take mock exam" : "Repair weak topics"} />
          </div>
        </Card>
      )}
    </section>
  );
}
