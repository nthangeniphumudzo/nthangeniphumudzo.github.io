/* The three lessons shown in the phone on the home page. Generated from the QWILO app's lesson content
   (qwilo-app/lesson-content/regenerated/<grade-subject>/<chapter>.json): the topic's title, each scene's heading
   and its narration, word for word. The drawings are the same pages, copied to public/lessons/<id>.html
   (with data-theme="light" set, since the site is light only). To change a demo, regenerate both from the app. */

export type DemoScene = { title: string; narration: string };
export type DemoLesson = {
  key: "life" | "physical" | "maths";
  subject: string;
  grade: string;
  chapter: string;
  title: string;
  src: string;
  scenes: DemoScene[];
};

export const DEMO_LESSONS: DemoLesson[] = [
  {
    key: "life",
    subject: "Life Sciences",
    grade: "Grade 10",
    chapter: "Transport systems in mammals",
    title: "The heart and circulation",
    src: "/lessons/g10ls-the-heart-and-circulation.html",
    scenes: [
      {
        title: "Double circulation",
        narration:
          "Mammals have a double circulation, which means blood passes through the heart twice in each complete circuit of the body. In the pulmonary circulation, the right side of the heart pumps deoxygenated blood to the lungs, where it picks up oxygen, and it returns to the left side. In the systemic circulation, the left side pumps oxygenated blood to the rest of the body, and deoxygenated blood returns to the right side.",
      },
      {
        title: "Why a double circulation?",
        narration:
          "A double circulation is efficient. Blood loses pressure as it passes through the tiny capillaries of the lungs. Returning to the heart allows it to be pumped again, at high pressure, so that oxygen-rich blood reaches every organ quickly. The right side pumps at a lower pressure to protect the delicate lungs. The septum keeps oxygenated and deoxygenated blood apart.",
      },
      {
        title: "External structure of the heart",
        narration:
          "The heart is a hollow muscular organ about the size of your fist, found between the lungs. Blood enters it through large veins: the superior and inferior venae cavae from the body, and the pulmonary veins from the lungs. It leaves through large arteries: the aorta to the body and the pulmonary artery to the lungs. Coronary arteries on its surface supply the heart muscle itself with oxygen and food.",
      },
      {
        title: "Internal structure of the heart",
        narration:
          "Inside, the heart has four chambers. The two upper chambers, the right and left atria, receive blood and have thin walls. The two lower chambers, the ventricles, pump blood out and have thick, muscular walls; the left ventricle's wall is thickest because it pumps blood around the whole body. The septum separates the two sides. Valves, the tricuspid on the right, the bicuspid on the left, and the semilunar valves in the arteries, stop blood flowing backwards.",
      },
      {
        title: "The path of blood through the heart",
        narration:
          "Follow the path of blood. Deoxygenated blood from the body enters the right atrium through the venae cavae, passes through the tricuspid valve into the right ventricle, and is pumped through the pulmonary artery to the lungs. Oxygenated blood returns through the pulmonary veins to the left atrium, passes through the bicuspid valve into the left ventricle, and is pumped out through the aorta to the body.",
      },
    ],
  },
  {
    key: "physical",
    subject: "Physical Sciences",
    grade: "Grade 10",
    chapter: "Transverse waves",
    title: "What is a transverse wave?",
    src: "/lessons/g10ps-what-is-a-transverse-wave.html",
    scenes: [
      {
        title: "A wave is a series of pulses",
        narration:
          "If you keep moving your hand up and down at one end of a rope, you make one pulse after another. A continuous series of pulses is a wave. A wave is a periodic disturbance, which means it repeats regularly, travelling through a medium. The wave on the rope moves away from your hand.",
      },
      {
        title: "Transverse waves",
        narration:
          "A transverse wave is a wave in which the particles of the medium vibrate perpendicular, at right angles, to the direction in which the wave travels. In this rope, the wave moves to the right while every particle of the rope moves only up and down about its rest position.",
      },
      {
        title: "One particle at three moments",
        narration:
          "Watch the coral particle at the same place on the rope at three moments in time. The wave shape moves to the right, and the particle moves up and down about its rest position, over and over. The particle never travels along with the wave. Every particle does the same, but slightly later than the particle before it.",
      },
      {
        title: "Waves carry energy",
        narration:
          "Waves carry energy from one place to another without carrying the medium with them. Ocean waves are an example. The water mainly moves up and down, and a floating ball just bobs in place, but energy travels across the ocean to the shore, where it can move sand, wear away rocks and be used to generate electricity.",
      },
      {
        title: "Examples of transverse waves",
        narration:
          "There are many examples of transverse waves. Waves on guitar and violin strings are transverse. Ripples on water are mostly transverse. Light, radio waves and X-rays are electromagnetic waves, which are also transverse. Some earthquake waves, called S-waves, shake the ground from side to side as they travel.",
      },
    ],
  },
  {
    key: "maths",
    subject: "Mathematics",
    grade: "Grade 10",
    chapter: "Functions and graphs",
    title: "The parabola y = ax² + q",
    src: "/lessons/g10m-the-parabola-y-ax2-q.html",
    scenes: [
      {
        title: "The graph of y = x²",
        narration:
          "The graph of y equals x squared is called a parabola. Make a table: x equals negative 2 gives 4, negative 1 gives 1, 0 gives 0, 1 gives 1 and 2 gives 4. Plotting these points and joining them with a smooth curve gives a U shape. The graph is symmetrical about the y-axis, which is its axis of symmetry, the line x equals 0. The lowest point, where the graph turns, is the turning point, 0; 0.",
      },
      {
        title: "The effect of a",
        narration:
          "The value of a controls the shape of the parabola. When a is positive, the parabola opens upwards, like a smile, and its turning point is a minimum, the lowest point. When a is negative, it opens downwards, like a frown, and the turning point is a maximum, the highest point. The bigger the size of a, the narrower the graph: y equals 2x squared is narrower than y equals x squared, and y equals one half x squared is wider.",
      },
      {
        title: "The effect of q",
        narration:
          "The value of q moves the parabola up or down without changing its shape. y equals x squared plus 2 is y equals x squared moved up by 2 units, so its turning point is 0; 2. y equals x squared minus 3 is moved down by 3 units, with turning point 0; negative 3. In general, the turning point of y equals a x squared plus q is the point 0; q, which is also the y-intercept, and the axis of symmetry is the y-axis.",
      },
      {
        title: "Sketching y = −x² + 4",
        narration:
          "To sketch y equals negative x squared plus 4, first note that a is negative 1, so the graph opens downwards with a maximum turning point at 0; 4, which is also the y-intercept. For the x-intercepts, let y equal 0: x squared equals 4, so x equals 2 or negative 2. Plot these points and draw a smooth curve. The highest y value is 4, so the range is y less than or equal to 4. The domain is all real numbers.",
      },
      {
        title: "Maximum or minimum",
        narration:
          "For y equals 2x squared minus 8, a is 2, which is positive, so the graph opens upwards with a minimum turning point at 0; negative 8. The minimum value of y is negative 8, so the range is y greater than or equal to negative 8. For the x-intercepts, solve 2x squared minus 8 equals 0: x squared equals 4, so x equals plus or minus 2. Check: 2 times 4 minus 8 is 0. So a positive a gives a minimum and a negative a gives a maximum.",
      },
    ],
  },
];
