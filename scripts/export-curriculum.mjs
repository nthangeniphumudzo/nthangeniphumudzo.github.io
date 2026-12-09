/**
 * Writes app/data/curriculum.json: the published topic list (grade → subject → term → chapter → topic titles)
 * for the Curriculum page and the home page's "Is your topic covered?" chips.
 *
 * Read-only. It reads only what learners can see: published courses of active grades and subjects, and the
 * `published` snapshot of each chapter and topic (drafts and deleted items are skipped). Titles only; no ids,
 * lessons or learner data. Re-run after a content release, then commit the JSON:
 *
 *   MONGODB_URI=… node scripts/export-curriculum.mjs
 *   (or: node scripts/export-curriculum.mjs --env ../qwilo-api/.env)
 *
 * The MongoDB driver is taken from ../qwilo-api/node_modules, so the website needs no database dependency.
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(resolve(here, "../../qwilo-api/package.json"));
const { MongoClient } = require("mongodb");

function uriFromArgs() {
  const i = process.argv.indexOf("--env");
  if (i > 0) {
    const line = readFileSync(resolve(process.argv[i + 1]), "utf8").split("\n").find((l) => /^MONGODB_URI=/.test(l));
    if (line) return line.slice("MONGODB_URI=".length).trim().replace(/^"|"$/g, "");
  }
  return process.env.MONGODB_URI;
}

const uri = uriFromArgs();
if (!uri) {
  console.error("Set MONGODB_URI or pass --env <path to .env>.");
  process.exit(1);
}

const client = new MongoClient(uri, { readPreference: "secondaryPreferred" });
try {
  await client.connect();
  const db = client.db();
  const grades = await db.collection("grades").find({ status: "active" }).sort({ order: 1, level: 1 }).toArray();
  const subjects = await db.collection("subjects").find({ status: "active" }).toArray();
  const courses = await db.collection("courses").find({ status: "published" }).toArray();
  const live = { published: { $ne: null }, deletedAt: null };

  const out = [];
  for (const g of grades) {
    const entry = { grade: g.level, label: g.label, subjects: [] };
    const gradeCourses = courses.filter((c) => String(c.gradeId) === String(g._id));
    for (const c of gradeCourses) {
      const s = subjects.find((x) => String(x._id) === String(c.subjectId));
      if (!s) continue;
      const chapters = await db.collection("chapters").find({ courseId: c._id, ...live }).sort({ "published.term": 1, "published.order": 1 }).toArray();
      const topics = await db.collection("topics").find({ courseId: c._id, ...live }).sort({ "published.order": 1 }).toArray();
      const terms = [];
      for (const ch of chapters) {
        const items = topics.filter((t) => String(t.published.chapterId) === String(ch._id)).map((t) => t.published.title);
        if (!items.length) continue;
        let term = terms.find((t) => t.term === ch.published.term);
        if (!term) terms.push((term = { term: ch.published.term, chapters: [] }));
        term.chapters.push({ title: ch.published.title, topics: items });
      }
      if (terms.length) entry.subjects.push({ code: s.code, name: s.name, terms });
    }
    entry.subjects.sort((a, b) => a.name.localeCompare(b.name));
    if (entry.subjects.length) out.push(entry);
  }

  const file = resolve(here, "../app/data/curriculum.json");
  writeFileSync(file, JSON.stringify({ exportedAt: new Date().toISOString().slice(0, 10), grades: out }, null, 2) + "\n");
  for (const g of out) {
    console.log(g.label, g.subjects.map((s) => `${s.name}: ${s.terms.reduce((n, t) => n + t.chapters.reduce((m, ch) => m + ch.topics.length, 0), 0)} topics`).join(" · "));
  }
} finally {
  await client.close();
}
