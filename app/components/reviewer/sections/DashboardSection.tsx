import { questionBank } from "../../../data/reviewer-data";
import type { TopicDefinition } from "../../../data/reviewer-data";
import type { TopicStat } from "../../../lib/reviewer/types";
import { Card, InsightBlock, Metric, ProgressRow } from "../ui";

export function DashboardSection({
  totalAnswered,
  totalCorrect,
  readiness,
  topicStats,
  weakTopics,
  strongTopics,
  recommendedTopic,
  onOpenAnalytics,
}: {
  totalAnswered: number;
  totalCorrect: number;
  readiness: number;
  topicStats: TopicStat[];
  weakTopics: TopicStat[];
  strongTopics: TopicStat[];
  recommendedTopic: TopicDefinition;
  onOpenAnalytics: () => void;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card title="Performance Dashboard" subtitle="Your progress across practice, exam sets, and mock runs.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric label="Questions available" value={`${questionBank.length}`} />
          <Metric label="Answered" value={`${totalAnswered}`} />
          <Metric label="Correct" value={`${totalCorrect}`} />
          <Metric label="Readiness" value={`${readiness}%`} />
        </div>
        <div className="mt-6 space-y-4">
          {topicStats.slice(0, 8).map((entry) => (
            <ProgressRow
              key={entry.topic.id}
              label={entry.topic.name}
              value={entry.accuracy}
              meta={`${entry.correct}/${entry.attempts || 0} correct`}
            />
          ))}
        </div>
      </Card>
      <Card title="Recommendation Engine" subtitle="Adaptive next moves based on topic weakness and recency.">
        <InsightBlock label="Weakest topic" value={weakTopics[0]?.topic.name ?? "No answer data yet"} />
        <InsightBlock label="Strongest topic" value={strongTopics[0]?.topic.name ?? "No answer data yet"} />
        <InsightBlock label="Suggested next topic" value={recommendedTopic.name} />
        <InsightBlock label="Readiness status" value={readiness >= 80 ? "Mock-exam ready" : "Keep drilling weak topics"} />
        <button
          className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950"
          onClick={onOpenAnalytics}
          type="button"
        >
          Open analytics
        </button>
      </Card>
    </section>
  );
}
