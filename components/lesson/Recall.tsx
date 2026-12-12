"use client";
// "From earlier": one quick check from a lesson this one builds on, at the end of every topic. Mixing a little
// old material into new work is cumulative review: it keeps earlier lessons alive without a separate study session.
// The answer is recorded under the original topic, so it schedules and masters the same review item.
// Pip (the Lantern guide) asks it: this is the topic's recall step, so there is no second recall card.
import Link from "next/link";
import Quiz from "./Quiz";

export type RecallItem = { topic: string; topicTitle: string; lessonTitle: string; quiz: { q: string; options: string[]; answer: number; explain?: string } };

export default function Recall({ item }: { item: RecallItem }) {
  return (
    <section className="recall" aria-label="From earlier">
      <kr-guide name="pip" mood="think">
        Before you go, one from earlier: <Link href={`/learn/${item.topic}`}>{item.topicTitle}</Link>. Answer it from memory. Recalling older material while you learn new material is what keeps it.
      </kr-guide>
      <Quiz raw={JSON.stringify(item.quiz)} label={`From earlier · ${item.lessonTitle}`} icon="refresh" topicOverride={{ id: item.topic, title: item.topicTitle }} />
    </section>
  );
}
