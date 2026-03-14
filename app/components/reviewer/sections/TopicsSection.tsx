import type { TopicDefinition } from "../../../data/reviewer-data";
import type { SessionQuestion } from "../../../lib/reviewer/types";
import { QuestionCard } from "../QuestionCard";
import { Card, TopicPanel } from "../ui";

export function TopicsSection({
  topics,
  topicFocus,
  topicReview,
  topicReviewQuestions,
  onSelectTopic,
}: {
  topics: TopicDefinition[];
  topicFocus: string;
  topicReview: TopicDefinition;
  topicReviewQuestions: SessionQuestion[];
  onSelectTopic: (topicId: string) => void;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <Card title="Topic Selector" subtitle="Study one domain deeply before moving to the next.">
        <div className="space-y-2">
          {topics.map((topic) => (
            <button
              key={topic.id}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm ${
                topicFocus === topic.id ? "bg-cyan-300 text-slate-950" : "bg-white/4 text-slate-200 hover:bg-white/10"
              }`}
              onClick={() => onSelectTopic(topic.id)}
              type="button"
            >
              <span>{topic.name}</span>
              <span className="text-xs">{topic.importance}</span>
            </button>
          ))}
        </div>
      </Card>
      <Card title={topicReview.name} subtitle="Simple explanation, technical explanation, examples, traps, and practice.">
        <div className="space-y-4">
          <TopicPanel heading="Simple explanation" body={topicReview.summary} />
          <TopicPanel heading="Technical explanation" body={topicReview.technical} />
          <TopicPanel heading="Past-exam style example" body={topicReview.example} />
          <TopicPanel heading="Common exam trap" body={topicReview.trap} />
        </div>
        <div className="mt-6 grid gap-4">
          {topicReviewQuestions.map((question, index) => (
            <div key={question.id} className="rounded-[1.3rem] border border-white/10 bg-white/4 p-4">
              <QuestionCard
                question={question}
                index={index + 1}
                selectedIndex={null}
                onSelect={() => undefined}
                revealAnswer
                reviewMode
              />
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
