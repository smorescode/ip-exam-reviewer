import { letters } from "../../lib/reviewer/session";
import type { SessionQuestion } from "../../lib/reviewer/types";

export function QuestionCard({
  question,
  selectedIndex,
  onSelect,
  revealAnswer,
  reviewMode,
  index,
}: {
  question: SessionQuestion;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  revealAnswer: boolean;
  reviewMode: boolean;
  index?: number;
}) {
  return (
    <div className="rounded-[1.6rem] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
        {typeof index === "number" && <span>Question {index}</span>}
        <span>{question.topicName}</span>
        <span>{question.difficulty}</span>
        <span>{question.sourceSession}</span>
      </div>
      <p className="text-base leading-8 text-white">{question.question}</p>
      <div className="mt-5 space-y-3">
        {question.sessionOptions.map((option, optionIndex) => {
          const isSelected = selectedIndex === optionIndex;
          const isCorrect = question.sessionAnswerIndex === optionIndex;
          const showState = revealAnswer || reviewMode;

          return (
            <button
              key={`${question.id}-${option}`}
              className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                showState && isCorrect
                  ? "border-emerald-300/40 bg-emerald-400/12 text-emerald-100"
                  : showState && isSelected && !isCorrect
                    ? "border-rose-300/40 bg-rose-400/12 text-rose-100"
                    : isSelected
                      ? "border-cyan-300/40 bg-cyan-400/12 text-cyan-50"
                      : "border-white/10 bg-slate-950/40 text-slate-200 hover:bg-white/8"
              }`}
              disabled={reviewMode}
              onClick={() => onSelect(optionIndex)}
              type="button"
            >
              <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">
                {letters[optionIndex]}
              </span>
              <span className="leading-7">{option}</span>
            </button>
          );
        })}
      </div>
      {reviewMode && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-7 text-slate-200">
          {question.explanation}
        </div>
      )}
    </div>
  );
}
