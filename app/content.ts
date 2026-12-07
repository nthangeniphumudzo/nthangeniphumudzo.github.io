/* All site copy in one place. Pages and components read from here.

   Voice: plain and descriptive. Describe what the app contains and how a learner uses it,
   and let the reader decide. No slogans, no urgency, no selling lines. The one exception is
   STORY (why QWILO exists), which speaks from the heart, still in plain words.

   Accuracy rule: only describe what the app does or is being built to do. Voice narration
   is not live yet, so the copy says "subtitles" and never promises a narrator. The AI tutor
   needs a connection. Subjects and grades follow the curriculum drafts (Grades 10–12,
   Mathematics, Physical Sciences, Life Sciences and Geography); confirm before launch. */

export const HERO = {
  headline: "Watch your lesson come to life with illustrations.",
  sub: "QWILO turns each CAPS topic into five short animated scenes, with quizzes and an AI tutor alongside. It covers Mathematics, Physical Sciences, Life Sciences and Geography. Try real lessons from the app below.",
};

/* The home page's sections, one feature each (routes/home.tsx). Plain and accurate: describe what the app does. */
export const HOME = {
  hero: {
    title: "Your CAPS lessons come to life. Even without data.",
    body: "Animated lessons, quizzes and past papers for Grades 10 to 12 Mathematics, Physical Sciences, Life Sciences and Geography, in the order your class teaches them. Download a term on Wi-Fi, then study offline.",
  },
  /* What South African learners look for in a study app, and what QWILO does about each. The six needs come from
     learners' reviews of study apps and from research on how they study (December 2026): data costs and load shedding,
     content that follows CAPS for every grade (not only matric), worked answers rather than bare memos, practice that
     shows what to revise, past papers kept on the phone, and a free start. Describe only what the app does. */
  southAfrica: {
    eyebrow: "Made for learners in South Africa",
    title: "Built for how you study.",
    body: "A study app is judged on a few things: does it work without data, follow your syllabus, show how an answer is reached, and cost nothing to start? Here is how QWILO handles each.",
    items: [
      {
        title: "Little or no data",
        body: "Download a term once over Wi-Fi, at home, at school or at a library. Its lessons, quizzes and your progress then work offline, also when load shedding takes the Wi-Fi down, and sync when you are back online.",
      },
      {
        title: "Your syllabus, your term",
        body: "Every topic follows CAPS and the annual teaching plan, so the roadmap matches what your class is doing this term. Grades 10 and 11 are covered, not only matric.",
      },
      {
        title: "The working, not just the answer",
        body: "Every quiz answer shows the working that gets there, and each lesson draws the idea one step at a time. With Qwilo Plus you can also ask about the exact slide you are stuck on.",
      },
      {
        title: "Practice that shows what to revise",
        body: "Topic quizzes and challenges give a different set of questions each attempt, and your results show which topics still need work, so revision goes where it is needed.",
      },
      {
        title: "Past papers and memos together",
        body: "Question papers and memoranda by year and term, for your grade and subject. Save the ones you need to your phone and open them without data.",
      },
      {
        title: "Free to start, no adverts",
        body: "Lessons, quizzes, past papers, the planner and the community are free, with no adverts. Qwilo Plus is optional, and its price is shown in the app before you pay.",
      },
    ],
  },
  lessons: {
    eyebrow: "Lessons",
    title: "Five scenes. One idea at a time.",
    body: "Each topic is five short scenes. The diagram builds itself on screen, and a few sentences underneath say what you are looking at. Try three real lessons from the app.",
  },
  ask: {
    eyebrow: "Ask Qwilo",
    title: "Stuck? Ask about the slide you are on.",
    body: "Ask Qwilo knows your grade, your subject and the scene on screen. It explains in plain words, with a diagram when one helps, and you can ask again until it makes sense.",
    note: "Ask Qwilo is part of Qwilo Plus.",
  },
  notes: {
    eyebrow: "Notes",
    title: "Your notes, right where you learnt it.",
    body: "Write a note on any slide, in your own words. It stays on that slide, and every note on a topic waits for you on its page.",
  },
  quiz: {
    eyebrow: "Quizzes",
    title: "Find out what you really know.",
    body: "Every topic has a quiz. Choose an answer and you see at once whether it is right, with the working that gets there.",
  },
  planner: {
    eyebrow: "Planner",
    title: "Your study week, planned.",
    body: "Add study sessions, tests and exams. Upcoming shows what is next, and times that have already passed are greyed out, so every plan is still to come.",
  },
  papers: {
    eyebrow: "Exams",
    title: "Past papers and memos, in one place.",
    body: "Question papers and memoranda by year and term, for your grade and subject. Open a paper in the app, then jump straight to its memo to check your answers.",
  },
  offline: {
    eyebrow: "Offline",
    title: "Study without data.",
    body: "Download a term over Wi-Fi. Its lessons, quizzes and your progress then work offline, through load shedding too, and everything syncs when you are back online.",
  },
  community: {
    eyebrow: "Community",
    title: "Learn together, safely.",
    body: "Each grade and subject has its own moderated community. There are no private messages and no strangers to find, and anything can be reported.",
  },
};

/* What one lesson is made of, as the demo phone shows it. */
export const LESSON_PARTS = {
  title: "What a QWILO lesson is made of",
  intro: "Every topic in the term is taught the same way, so a learner always knows where to look.",
  parts: [
    {
      title: "Five short scenes",
      body: "A topic is split into five scenes, each one idea. A scene's diagram builds up in small steps: parts appear, arrows move and labels arrive in order.",
    },
    {
      title: "Narration under the drawing",
      body: "Each scene has a few sentences underneath that say what the drawing shows. Go back a scene to watch it again, at your own pace.",
    },
    {
      title: "Ask Qwilo and a quiz",
      body: "Stuck on a scene? Ask Qwilo explains it again, from another angle. A five-question quiz then checks what you understood.",
    },
  ],
};

/* "Get the app" at the foot of the home page. */
export const GET_THE_APP = {
  title: "Get the app",
  intro: "QWILO is free to download on the App Store for iPhone and iPad, and on Google Play for Android.",
};

/* The AI tutor, described as it works. */
export const TUTOR = {
  title: "The AI tutor",
  intro: "Ask a question about the lesson you are watching. The answer comes back as a short animation.",
  steps: [
    {
      title: "Ask about the lesson",
      body: "The tutor knows which lesson, topic and grade you are on, so its explanation fits what you are watching.",
    },
    {
      title: "Ask again in another way",
      body: "You can ask the same question as many times as you like, and the tutor will explain it from a different angle.",
    },
    {
      title: "Check with a quiz",
      body: "When you are ready, the quiz for that topic shows what you understand and what still needs work.",
    },
  ],
};

export const STORE_NOTE = "On the App Store and Google Play.";

export const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose your grade and subjects",
    body: "Each term's roadmap lists the topics in the order your class covers them.",
  },
  {
    step: "2",
    title: "Watch a lesson, then the quiz",
    body: "Each topic has short animated lessons with subtitles. A quiz follows, with instant feedback and worked answers.",
  },
  {
    step: "3",
    title: "Check and revise",
    body: "Quiz results show where you stand. Topics that need more work get a Revise button that opens the tutor.",
  },
];

export const FEATURES = [
  {
    icon: "roadmap",
    title: "Term roadmap",
    body: "The chapters of a term in the order they are taught. Each topic can be marked done, in progress or for later.",
  },
  {
    icon: "lesson",
    title: "Animated lessons",
    body: "Diagrams that show how something works. You can play, pause, replay, change the speed, and follow the subtitles.",
  },
  {
    icon: "quiz",
    title: "Topic quizzes",
    body: "Five multiple-choice questions with four options each, at easy, medium or advanced level. The options are shown in a different order each time, and every answer shows its working.",
  },
  {
    icon: "exams",
    title: "Past papers",
    body: "Question papers and memoranda by year and term, for your grade and subject. Save the ones you need to your phone and open them without data.",
  },
  {
    icon: "community",
    title: "Subject community",
    body: "A community for each grade and subject. Learners ask questions and answer each other, and the QWILO team posts discussions and notices.",
  },
  {
    icon: "progress",
    title: "Progress kept safe",
    body: "Your progress is saved to your account, so it is still there when you move to a new phone or tablet.",
  },
];

export const SCREENS = [
  {
    id: "roadmap",
    label: "Term roadmap",
    caption: "The chapters of a term in teaching order, with the status of each topic.",
    src: "/screens/roadmap.png" as string | undefined,
  },
  {
    id: "lesson",
    label: "Lesson player",
    caption: "A lesson with subtitles. Pause, replay or ask the tutor.",
    // Left out: this screenshot is the old player. The home page now shows the current one live.
    src: undefined,
  },
  {
    id: "quiz",
    label: "Topic quiz",
    caption: "Five questions at three levels, with an instant score.",
    src: "/screens/quiz.png",
  },
  {
    id: "exams",
    label: "Exams",
    caption: "Past papers and memoranda by year and term, ready to save for offline use.",
    src: "/screens/exams.png",
  },
];

export const CURRICULUM = {
  intro:
    "QWILO follows the Department of Basic Education's CAPS curriculum and the annual teaching plan for each grade. Content is loaded by the QWILO team, and each topic appears in the term it is taught.",
  grades: [
    { grade: "Grade 10", subjects: ["Mathematics", "Physical Sciences", "Life Sciences", "Geography"] },
    { grade: "Grade 11", subjects: ["Mathematics", "Physical Sciences", "Life Sciences", "Geography"] },
    { grade: "Grade 12", subjects: ["Mathematics", "Physical Sciences", "Life Sciences", "Geography"] },
  ],
  example: {
    title: "Example: Grade 10 Physical Sciences, Waves",
    body: "A transverse wave is one where the particles move at right angles to the direction the wave travels. The lesson shows a single particle moving only up and down as the wave passes.",
  },
};

/* What the community is, in plain terms. */
export const COMMUNITY_POINTS = [
  {
    title: "One community per subject",
    body: "Each grade and subject has its own community, for the learners taking those subjects.",
  },
  {
    title: "Questions and answers",
    body: "Learners post a question, and others answer it. Everything is visible to the community.",
  },
  {
    title: "Posts from the QWILO team",
    body: "Discussions, tips and notices are posted by the QWILO team, and the post shows who wrote it.",
  },
  {
    title: "Notices before tests",
    body: "Notices from the QWILO team can be pinned to the top of a community, and each one ends on a set date.",
  },
];

export const FAQS = [
  {
    q: "Is QWILO free?",
    a: "Yes. Downloading Qwilo is free, and so are the lessons, topic quizzes, Easy challenges, past papers, the planner and the community. Qwilo Plus is an optional subscription (monthly, every 3 months or yearly) that adds Ask Qwilo, Advanced challenges and a second note on each lesson slide. Prices are shown in the app before you buy.",
  },
  {
    q: "Which grades and subjects does it cover?",
    a: "Grades 10 to 12 Mathematics, Physical Sciences, Life Sciences and Geography, following CAPS. More subjects and grades are added as the content is ready.",
  },
  {
    q: "Is QWILO only for matric?",
    a: "No. It covers Grades 10, 11 and 12, and each grade's topics appear in the term your class teaches them, so you can use it from the start of Grade 10.",
  },
  {
    q: "Can I study without data, or during load shedding?",
    a: "Yes, on the phone app. Download a term over Wi-Fi, and its lessons, quizzes and your progress then work without data or a connection. Past papers you save also open offline. Ask Qwilo, new downloads and community posts need a connection, and anything you do offline syncs when you are back online.",
  },
  {
    q: "How much data does it use?",
    a: "Downloading a term uses data once, so it is best done on Wi-Fi. After that, studying what you downloaded uses no data. A lesson is drawn by the app rather than streamed as a video, which keeps the download small.",
  },
  {
    q: "Is QWILO in Afrikaans or my home language?",
    a: "Lessons are in English for now. Other South African languages are planned but not available yet.",
  },
  {
    q: "How do I sign in?",
    a: "With the Google or Apple account you already use. There is no password to create and no phone number to share.",
  },
  {
    q: "Who can learners talk to?",
    a: "Other learners in the same grade and subject, in the community. Posts there come from the QWILO team.",
  },
  {
    q: "Does QWILO replace the teacher or the textbook?",
    a: "No. QWILO follows the same syllabus as the class, so it is used alongside the teacher and the textbook.",
  },
  {
    q: "What information does QWILO use?",
    a: "Only what the app needs to run lessons, quizzes and the community. The privacy policy has the full details.",
  },
  {
    q: "Which devices does it work on?",
    a: "iPhone, iPad and Android phones. A web version for phone, tablet and laptop will follow.",
  },
];

export const FOOTER_LINKS = [
  { href: "/our-story", label: "Our story" },
  { href: "/features", label: "Features" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/child-safety", label: "Learn together" },
  { href: "/faq", label: "FAQ" },
  { href: "/support", label: "Support" },
];

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/community-guidelines", label: "Community guidelines" },
  { href: "/account-deletion", label: "Delete account" },
];

/* Why QWILO exists: the founder's story (routes/our-story.tsx, and the short version on the home page).
   The one place the site speaks from the heart. Keep it true: no names, places or events beyond what
   the founder has told us, and nothing that identifies his sister, who is a learner. */
export const STORY = {
  teaser: {
    eyebrow: "Why QWILO exists",
    title: "It began with a brother, far from home.",
    body: "Our founder grew up in a remote, rural part of Limpopo, where a learner's results can depend on signal, data and money as much as on effort. When his little sister reached high school, he built QWILO so he could be there for her from the other side of the country. Then he built it for every learner like her.",
    link: "Read our story",
  },
  title: "Why QWILO exists",
  intro: "QWILO began as one brother's way of being there for his little sister. It became a way of being there for every learner who has had to make do with less.",
  sections: [
    {
      heading: "Where it started",
      paragraphs: [
        "Our founder grew up in a remote, deeply rural part of Limpopo. There, how well you did at school was never only about how hard you worked. It also depended on what you could reach: a signal strong enough to load a page, data your family could afford, a textbook you did not have to share, extra help when a topic would not make sense.",
        "He remembers studying science from pages he had to imagine his way through, with no one to show him what a wave or an atom really looks like, and no money for the extra classes other learners take for granted. The learners around him were as able as learners anywhere. What they lacked was access.",
      ],
    },
    {
      heading: "A sister in high school",
      paragraphs: [
        "Today he lives and works in another part of the country. Back home, his little sister is in high school now, facing the same subjects, and many of the same gaps, that he once faced.",
        "He could not be beside her when she got stuck on a problem late at night. So he set out to build something that could be. QWILO was his way of being there for her: lessons that show an idea instead of only describing it, quizzes that explain the working, past papers to practise with, and a tutor to ask when she is stuck. The lessons and quizzes work on the phone she already has, even without data.",
      ],
    },
    {
      heading: "For every learner like her",
      paragraphs: [
        "It did not stay a gift for one person for long. There are learners like her in every province, in villages and townships, on farms and in small towns, far from the resources that learners elsewhere can count on. They deserve the same material, at the same standard, as anyone else in the country.",
        "That is why QWILO follows CAPS, the curriculum their schools teach. It is why lessons download once over Wi-Fi and then work offline. And it is why every explanation is drawn and animated, so a learner can see what a textbook can only describe.",
      ],
    },
    {
      heading: "Bringing back imagination",
      paragraphs: [
        "Science and mathematics are meant to be wonderful. They explain how a heart pumps, why a wave moves the way it does, what holds an atom together. Too often, for learners without resources, they shrink into lists to memorise for an exam. We want to give the wonder back: to let a learner watch the idea happen and think, \"I understand this. I can do this.\"",
        "QWILO is our attempt to level the playing field, one lesson at a time. It is still what a brother built for his sister. We built it for yours too.",
      ],
    },
  ],
};
