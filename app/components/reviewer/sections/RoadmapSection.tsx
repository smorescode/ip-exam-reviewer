import { topicFrequencyTable } from "../../../data/reviewer-data";
import { Card } from "../ui";

export function RoadmapSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-4">
      {[
        {
          week: "Week 1",
          focus: [topicFrequencyTable[0].topicName, topicFrequencyTable[1].topicName, "Algorithms and Pseudocode"],
          drills: "20 one-question drills per day, then one 30-question set on Day 6.",
        },
        {
          week: "Week 2",
          focus: ["Computer Architecture", "Operating Systems", "Memory Systems"],
          drills: "Alternate topic review with medium difficulty practice and one weekend exam set.",
        },
        {
          week: "Week 3",
          focus: ["Networking", "Databases", "Web Technologies"],
          drills: "Do one mixed-topic exam set every other day and review all mistakes immediately.",
        },
        {
          week: "Week 4",
          focus: ["Cloud Computing", "IT Governance", "Project Management"],
          drills: "Take two full mock exams and repeat weak topics until scores stabilize above 80%.",
        },
      ].map((item) => (
        <Card key={item.week} title={item.week} subtitle={item.drills}>
          <div className="space-y-3">
            {item.focus.map((focus) => (
              <div key={focus} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-200">
                {focus}
              </div>
            ))}
          </div>
        </Card>
      ))}
    </section>
  );
}
