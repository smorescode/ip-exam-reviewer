import type { TopicStat } from "../../../lib/reviewer/types";
import { Card, InsightBlock } from "../ui";

export function AnalyticsSection({
  topicStats,
  recentScores,
  weakTopics,
  strongTopics,
  readiness,
}: {
  topicStats: TopicStat[];
  recentScores: number[];
  weakTopics: TopicStat[];
  strongTopics: TopicStat[];
  readiness: number;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <Card title="Topic Accuracy" subtitle="Per-topic accuracy across practice, exam, and mock work.">
        <div className="space-y-3">
          {topicStats.map((entry) => (
            <div key={entry.topic.id}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-slate-200">{entry.topic.name}</span>
                <span className="text-slate-400">{entry.accuracy}%</span>
              </div>
              <div className="h-3 rounded-full bg-white/8">
                <div
                  className={`${entry.accuracy >= 80 ? "bg-emerald-400" : entry.accuracy >= 60 ? "bg-amber-400" : "bg-rose-400"} h-3 rounded-full`}
                  style={{ width: `${entry.accuracy}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Trend and Readiness" subtitle="Recent scores, weak areas, and predicted exam readiness.">
        <InsightBlock label="Recent scores" value={recentScores.length ? `${recentScores.join("%, ")}%` : "No exam attempts recorded"} />
        <InsightBlock label="Weak areas" value={weakTopics.map((entry) => entry.topic.name).join(", ") || "No weak areas detected yet"} />
        <InsightBlock label="Strong areas" value={strongTopics.map((entry) => entry.topic.name).join(", ") || "No strong areas detected yet"} />
        <InsightBlock label="Exam readiness" value={`${readiness}%`} />
        <div className="mt-4 rounded-[1.4rem] border border-white/10 bg-white/4 p-4 text-sm leading-7 text-slate-300">
          Recommendation: keep training until both your 30-question exam sets and 100-question mock exams stay at or above 80%. This build tracks that trend locally and keeps the next suggested topic visible from the home dashboard.
        </div>
      </Card>
    </section>
  );
}
