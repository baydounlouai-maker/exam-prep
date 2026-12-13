// Every course on the site. To add a course: create its folder of pages and add an entry here.
// `href` is relative to the site root.

export const TOPICS = [
  {
    id: 'java-uml',
    title: 'Java UML diagrams',
    blurb: 'Class boxes, visibility, the six arrows and multiplicity.',
    lessons: [
      { id: 'class-box', n: '1', title: 'The class box', desc: 'Name, fields, methods: the three floors of every class.', href: 'java-uml/class-box.html' },
      { id: 'visibility', n: '2', title: 'Visibility symbols', desc: '+  -  #  ~ : who is allowed to touch what.', href: 'java-uml/visibility.html' },
      { id: 'relationships', n: '3', title: 'Relationships', desc: 'Six arrows, six meanings. Watch each one draw itself.', href: 'java-uml/relationships.html' },
      { id: 'multiplicity', n: '4', title: 'Multiplicity', desc: '1, 0..1, * : how many sit on each end of a line.', href: 'java-uml/multiplicity.html' },
      { id: 'quiz', n: '★', title: 'Boss quiz', desc: 'Ten mixed questions. Score 80% to clear the course.', href: 'java-uml/quiz.html', boss: true },
    ],
  },
  {
    id: 'ic3',
    title: 'IC3 · Computing Fundamentals',
    blurb: 'Chapters 1–7: operating systems, hardware, networks, files, software, cloud and security.',
    lessons: [
      { id: 'ch1', n: '1', title: 'Operating Systems', desc: 'What the OS does, power options, settings and updates.', href: 'ic3/chapter.html?c=1' },
      { id: 'ch2', n: '2', title: 'Hardware', desc: 'Bits and bytes, what\'s inside the box, devices and computer types.', href: 'ic3/chapter.html?c=2' },
      { id: 'ch3', n: '3', title: 'Networks & Mobile', desc: 'LAN vs WAN, routers and modems, Wi-Fi, broadband and cellular.', href: 'ic3/chapter.html?c=3' },
      { id: 'ch4', n: '4', title: 'File Management', desc: 'Drives, paths, permissions, shortcuts, extensions and wildcards.', href: 'ic3/chapter.html?c=4' },
      { id: 'ch5', n: '5', title: 'Software', desc: 'Licences, installing and removing, app stores and messaging.', href: 'ic3/chapter.html?c=5' },
      { id: 'ch6', n: '6', title: 'Cloud Computing', desc: 'SaaS, PaaS, IaaS, cloud drives, sharing, LMS and CRM.', href: 'ic3/chapter.html?c=6' },
      { id: 'ch7', n: '7', title: 'Security & Maintenance', desc: 'Passwords, malware, firewalls, phishing and backups.', href: 'ic3/chapter.html?c=7' },
      { id: 'exam', n: '★', title: 'Mock exam', desc: '25 random questions from all seven chapters. 70% to pass.', href: 'ic3/exam.html', boss: true },
    ],
  },
  {
    id: 'ebusiness',
    title: 'E-Business · Digital business strategy',
    blurb: 'Chaffey Chapter 5: video lessons, the key models, and case-study practice.',
    extras: [{ label: 'Cheat sheet', href: 'ebusiness/cheatsheet.html' }],
    lessons: [
      { id: 'l1', n: '1', title: 'Strategy & disruption', desc: 'Porter, definitions of strategy, disruptive innovation, growth and platforms.', href: 'ebusiness/lesson.html?l=1' },
      { id: 'l2', n: '2', title: 'Where digital strategy fits', desc: 'The strategy hierarchy, sell-side vs buy-side, and what goes wrong without one.', href: 'ebusiness/lesson.html?l=2' },
      { id: 'l3', n: '3', title: 'The strategy process', desc: 'The generic 4-stage model and the dynamic cycle.', href: 'ebusiness/lesson.html?l=3' },
      { id: 'l4', n: '4', title: 'Where are we now?', desc: 'Situation analysis, the stage model, capability maturity, drivers and barriers.', href: 'ebusiness/lesson.html?l=4' },
      { id: 'l5', n: '5', title: 'Analysis matrices', desc: 'Portfolio analysis, SWOT/TOWS, Perrott and competitive threats.', href: 'ebusiness/lesson.html?l=5' },
      { id: 'l6', n: '6', title: 'Setting objectives', desc: 'VMOST, SMART, conversion modelling and KPIs.', href: 'ebusiness/lesson.html?l=6' },
      { id: 'l7', n: '7', title: 'Choosing & implementing', desc: 'Eight decisions, P1–P4 priorities, Ansoff growth and bricks to clicks.', href: 'ebusiness/lesson.html?l=7' },
      { id: 'final', n: '★', title: 'Case-study final', desc: 'Unseen-style cases: diagnose, apply the models, write and self-mark. 60% to pass.', href: 'ebusiness/case.html', boss: true },
    ],
  },
  {
    id: 'java-oop',
    title: 'Java OOP · 3-hour final sprint',
    blurb: 'A timed session for the OOP final: present your project, drill Lectures 1–12, write classes from scratch, then a mock exam.',
    extras: [{ label: 'Start the 3-hour session', href: 'java-oop/session.html' }, { label: 'Cheat sheet', href: 'java-oop/cheatsheet.html' }],
    lessons: [
      { id: 'project', n: '1', title: 'Present your project', desc: 'The questions graders ask about any OOP project, answered out loud.', href: 'java-oop/block.html?b=project' },
      { id: 'basics', n: '2', title: 'Basics & objects', desc: 'L1–5: integer division, switch, loops, constructors and toString.', href: 'java-oop/block.html?b=basics' },
      { id: 'encap', n: '3', title: 'Encapsulation & static', desc: 'L6–7: private fields, getters and setters, this, static.', href: 'java-oop/block.html?b=encap' },
      { id: 'uml', n: '4', title: 'UML & relationships', desc: 'L8: visibility, aggregation vs composition, multiplicity, UML to code.', href: 'java-oop/block.html?b=uml' },
      { id: 'inherit', n: '5', title: 'Inheritance', desc: 'L9: extends, super, protected, overriding, constructor order.', href: 'java-oop/block.html?b=inherit' },
      { id: 'poly', n: '6', title: 'Polymorphism', desc: 'L10–11: dynamic binding, casting, overloading and output puzzles.', href: 'java-oop/block.html?b=poly' },
      { id: 'abstract', n: '7', title: 'Interfaces & abstract classes', desc: 'L12: full vs partial abstraction and what must be implemented.', href: 'java-oop/block.html?b=abstract' },
      { id: 'except', n: '8', title: 'Exceptions', desc: 'L12: checked vs unchecked, try/catch, throw and throws.', href: 'java-oop/block.html?b=except' },
      { id: 'exam', n: '★', title: 'Mock exam', desc: '15 mixed questions from every block. 70% to pass.', href: 'java-oop/exam.html', boss: true },
    ],
  },
];

/** Placeholder cards shown under the live courses. */
export const COMING_SOON = ['Next course'];

export const topicById = (id) => TOPICS.find((t) => t.id === id);

/** Previous / next lesson inside a course, for the buttons at the end of each lesson. */
export function lessonNeighbours(topicId, lessonId) {
  const lessons = topicById(topicId).lessons;
  const i = lessons.findIndex((l) => l.id === lessonId);
  return { prev: lessons[i - 1] || null, next: lessons[i + 1] || null, index: i, total: lessons.length };
}
