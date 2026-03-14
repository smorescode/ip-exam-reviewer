import { examSources, topicDefinitions, topicFrequencyTable } from "../../../data/reviewer-data";
import type { TopicDefinition } from "../../../data/reviewer-data";
import type { TopicStat } from "../../../lib/reviewer/types";
import { ActionButton, Card, Metric, ProgressRow, StatCard, TimelineItem } from "../ui";

export function HomeSection({
  recentScores,
  recommendedTopic,
  weakTopics,
  topicStats,
  onOpenPractice,
  onStartExam,
  onStartMock,
  onReviewTopic,
}: {
  recentScores: number[];
  recommendedTopic: TopicDefinition;
  weakTopics: TopicStat[];
  topicStats: TopicStat[];
  onOpenPractice: () => void;
  onStartExam: () => void;
  onStartMock: () => void;
  onReviewTopic: (topicId: string) => void;
}) {
  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <Card title="Mission Control" subtitle="Start from the highest-frequency and weakest topics first.">
          <div className="grid gap-3 sm:grid-cols-3">
            <ActionButton label="Continue Practice" description="Resume one-question drills" onClick={onOpenPractice} />
            <ActionButton label="Start Exam Set" description="30 mixed randomized questions" onClick={onStartExam} />
            <ActionButton label="Launch Mock" description="100-question simulation" onClick={onStartMock} />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Bundled exams" value={`${examSources.length}`} />
            <Metric label="Tracked topics" value={`${topicDefinitions.length}`} />
            <Metric label="Recent average" value={`${recentScores.length ? Math.round(recentScores.reduce((sum, score) => sum + score, 0) / recentScores.length) : 0}%`} />
            <Metric label="Adaptive focus" value={recommendedTopic.name} />
          </div>
        </Card>

        <Card title="Predicted Next Focus" subtitle="Frequency and your own performance are combined here.">
          <div className="rounded-[1.4rem] border border-amber-300/20 bg-amber-300/10 p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-amber-200">Recommended next topic</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{recommendedTopic.name}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{recommendedTopic.summary}</p>
            <p className="mt-3 text-sm text-amber-100">Prediction level: {recommendedTopic.importance}</p>
            <button
              className="mt-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950"
              onClick={() => onReviewTopic(recommendedTopic.id)}
              type="button"
            >
              Review topic now
            </button>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card title="Study Flow" subtitle="The app follows a pass-focused sequence.">
          <TimelineItem step="1" text="Study highest-frequency and weakest topics through one-question drills." />
          <TimelineItem step="2" text="Validate readiness with 30-question sets before taking the 100-question mock." />
          <TimelineItem step="3" text="Repeat weak-topic review until exam performance stabilizes above 80%." />
        </Card>
        <Card title="Weak Topics" subtitle="Areas to repair before the next exam attempt.">
          {(weakTopics.length ? weakTopics : topicStats.slice(0, 3)).map((entry) => (
            <ProgressRow
              key={entry.topic.id}
              label={entry.topic.name}
              value={entry.accuracy}
              meta={`${entry.attempts} attempts`}
            />
          ))}
        </Card>
        <Card title="High Probability Topics" subtitle="Based on the bundled exam trend model.">
          {topicFrequencyTable.slice(0, 5).map((entry) => (
            <div key={entry.topicId} className="flex items-center justify-between border-b border-white/6 py-3 text-sm last:border-b-0">
              <span className="max-w-[70%] text-slate-200">{entry.topicName}</span>
              <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-cyan-200">{entry.importance}</span>
            </div>
          ))}
        </Card>
      </section>
    </>
  );
}

export function HomeHeroStats({
  overallAccuracy,
  readiness,
  totalAnswered,
  questionBankSize,
}: {
  overallAccuracy: number;
  readiness: number;
  totalAnswered: number;
  questionBankSize: number;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <StatCard label="Question Bank" value={`${questionBankSize}`} sub="Generated + pattern-based" />
      <StatCard label="Overall Accuracy" value={`${overallAccuracy}%`} sub={`${totalAnswered} answered`} />
      <StatCard label="Exam Readiness" value={`${readiness}%`} sub="Target: 80%+" />
    </div>
  );
}
