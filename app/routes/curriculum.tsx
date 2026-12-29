import type { Route } from "./+types/curriculum";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import TopicList from "../components/TopicList";
import { CURRICULUM } from "../content";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Curriculum",
    description: "Every CAPS topic in Qwilo for Grades 10 to 12 Mathematics, Mathematical Literacy, Physical Sciences, Life Sciences and Geography, and Grade 10 English First Additional Language, term by term, in the order of the school teaching plan.",
    path: "/curriculum",
  });
}

export default function Curriculum() {
  return (
    <PageShell title="Follows your school syllabus" intro={CURRICULUM.intro}>
      <section>
        <h2>Is your topic covered?</h2>
        <p>Choose your grade and subject to see every topic, term by term, in the order your class teaches them.</p>
        <div className="mt-6 [&_li]:ml-0 [&_li]:list-none">
          <TopicList />
        </div>
      </section>

      <section>
        <h2>How a topic is taught</h2>
        <ul>
          <li>Topics sit inside chapters, in the order of the DBE annual teaching plan for your grade.</li>
          <li>Each topic has short animated lessons (about 30 to 50 seconds) with subtitles on by default.</li>
          <li>Each topic ends with a five-question quiz. Every question has four options, one correct answer and worked reasoning.</li>
          <li>Your understanding is shown on the CAPS seven-level scale once you have answered enough questions.</li>
        </ul>
      </section>
    </PageShell>
  );
}
