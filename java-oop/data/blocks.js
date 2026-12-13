// The 3-hour session: every block in order, with its minutes, topics and key ideas.
// Breaks have kind: 'break'. The lesson ids match TOPICS in assets/js/topics.js.

export const COURSE_ID = 'java-oop';

export const SESSION = [
  {
    id: 'project', lec: 'Your project', min: 35, title: 'Present your project',
    lead: 'Graders ask the same kinds of questions about every OOP project. Answer each one out loud, then compare with what a strong answer covers.',
    split: 'Checklist 5 min · questions 25 min · full run-through 5 min',
  },
  { id: 'break1', kind: 'break', min: 10, title: 'Break', lead: 'Stand up, drink water, look away from the screen.' },
  {
    id: 'basics', lec: 'L1–5', min: 10, title: 'Basics & objects', topics: ['basics', 'classes'],
    lead: 'A fast warm-up: integer division, switch, loops, then classes, objects, constructors and toString.',
    split: 'Key ideas 2 min · drills 8 min',
    ideas: [
      { k: 'int ÷ int', v: '`7 / 2` is `3`. Make one side a double (`7.0 / 2`) to get 3.5.' },
      { k: 'switch', v: 'Without `break`, execution falls through into the next case.' },
      { k: 'do-while', v: 'Checks the condition after the body, so it always runs at least once.' },
      { k: 'new', v: 'A class is the blueprint; `new` creates the object; the variable holds a reference to it.' },
      { k: 'Constructor', v: 'Same name as the class, no return type. Java adds a default one only if you write none.' },
      { k: 'toString()', v: 'Decides what `println(obj)` shows. Without it you get `Point@1b6d3586`.' },
    ],
  },
  {
    id: 'encap', lec: 'L6–7', min: 15, title: 'Encapsulation & static', topics: ['encap'],
    lead: 'Private fields, getters and setters, `this`, and what `static` really means.',
    split: 'Key ideas 2 min · drills 7 min · write BankAccount 6 min',
    ideas: [
      { k: 'Encapsulation', v: 'Fields are `private`; other classes go through public getters and setters.' },
      { k: 'this.x = x', v: 'The parameter shadows the field. `this.` points at the field of the current object.' },
      { k: 'this(...)', v: 'Calls another constructor of the same class. It must be the first line.' },
      { k: 'static field', v: 'One copy shared by every object of the class.' },
      { k: 'static method', v: 'Called on the class (`MathHelper.square(4)`). No `this`, no instance fields.' },
    ],
  },
  {
    id: 'uml', lec: 'L8', min: 15, title: 'UML & relationships', topics: ['uml'],
    lead: 'Reading and writing class diagrams: visibility, the relationships, and multiplicity.',
    split: 'Key ideas 2 min · drills 5 min · write Library from UML 8 min',
    more: { label: 'Need the visuals? Open the Java UML diagrams course', href: '../index.html#courses' },
    ideas: [
      { k: '+  -  #', v: 'public, private, protected.' },
      { k: 'Inheritance', v: '"is-a". Solid line, hollow triangle pointing at the parent.' },
      { k: 'Association', v: '"uses". In Lecture 8: an object passed as a method argument.' },
      { k: 'Aggregation', v: 'Weak "has-a", hollow diamond. The part can exist on its own.' },
      { k: 'Composition', v: 'Strong "part-of", filled diamond. The part dies with its owner.' },
      { k: 'Multiplicity', v: '`1` exactly one · `0..1` optional · `*` many · `1..*` at least one.' },
      { k: 'final', v: '`public static final double TAX = 0.11;` is a constant: it can\'t change.' },
    ],
  },
  {
    id: 'inherit', lec: 'L9', min: 20, title: 'Inheritance', topics: ['inherit'],
    lead: '`extends`, `super`, `protected`, overriding, and the order constructors run in.',
    split: 'Key ideas 2 min · drills 8 min · write Employee/Manager 10 min',
    ideas: [
      { k: 'extends', v: 'A class extends exactly one superclass and inherits its public and protected members.' },
      { k: 'super(...)', v: 'First line of the subclass constructor. Leave it out and Java calls `super()` with no arguments.' },
      { k: 'private', v: 'Hidden even from subclasses. Use a getter, or make the field `protected`.' },
      { k: 'Overriding', v: 'Same signature in the subclass. `super.method()` still reaches the parent\'s version.' },
      { k: 'Order', v: 'Constructors run from the top of the hierarchy down: A, then B, then C.' },
    ],
  },
  {
    id: 'poly', lec: 'L10–11', min: 20, title: 'Polymorphism', topics: ['poly'],
    lead: 'Superclass variables, dynamic binding, casting, overloading vs overriding, and the method-table trick.',
    split: 'Key ideas 2 min · drills 10 min · write the fleet 8 min',
    ideas: [
      { k: 'Super type', v: '`Employee ed = new Lawyer();` A superclass variable can hold any subclass object.' },
      { k: 'Two checks', v: 'The compiler checks the variable type (which methods exist). At runtime, the object decides which version runs.' },
      { k: 'Casting', v: '`((Lawyer) ed).sue();` A wrong cast compiles but throws `ClassCastException`.' },
      { k: 'Overload vs override', v: 'Overload: same name, different parameters. Override: same signature in a subclass.' },
      { k: 'Arrays', v: '`Shape[] s = { new Circle(1), new Square(2) };` plus a loop: each object runs its own version.' },
      { k: 'Trace tip', v: 'For output puzzles, draw a table: one column per class, one row per method.' },
    ],
  },
  { id: 'break2', kind: 'break', min: 5, title: 'Break', lead: 'Short one. Stretch and come back.' },
  {
    id: 'abstract', lec: 'L12 part 1', min: 20, title: 'Interfaces & abstract classes', topics: ['abstract'],
    lead: 'Full vs partial abstraction, what you can and can\'t instantiate, and what a class must implement.',
    split: 'Key ideas 2 min · drills 6 min · write one task 12 min',
    ideas: [
      { k: 'interface', v: 'Method headers only. A class `implements` it and must write every method.' },
      { k: 'Many', v: 'A class extends one class but can implement many interfaces.' },
      { k: 'abstract class', v: 'Can\'t be created with `new`. Can have fields, constructors and normal methods too.' },
      { k: 'abstract method', v: 'No body. If a class has one, the class must be abstract, and subclasses must implement it.' },
      { k: 'Allowed', v: '`Shape s = new Circle(2);` and `Shape[] list` are fine. Only `new Shape()` is not.' },
    ],
  },
  {
    id: 'except', lec: 'L12 part 2', min: 15, title: 'Exceptions', topics: ['except'],
    lead: 'The hierarchy, checked vs unchecked, the three ways to deal with an exception, and try/catch.',
    split: 'Key ideas 2 min · drills 6 min · write average() 7 min',
    ideas: [
      { k: 'Hierarchy', v: '`Throwable` → `Error` (JVM problems) and `Exception` → `RuntimeException` (unchecked).' },
      { k: 'Checked', v: '`IOException`, `ParseException`, `ClassNotFoundException`: the compiler forces try/catch or `throws`.' },
      { k: 'Unchecked', v: '`NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`, `ClassCastException`.' },
      { k: 'Three ways', v: 'Ignore it (program stops with a stack trace), handle it where it happens, or handle it somewhere else.' },
      { k: 'catch', v: 'Matches the named type and its subclasses. `catch (Error e)` won\'t catch an `ArithmeticException`.' },
      { k: 'throw', v: '`throw new IllegalArgumentException("msg");` and later `e.getMessage()` returns "msg".' },
    ],
  },
  {
    id: 'exam', lec: 'All', min: 15, title: 'Mock exam', href: 'exam.html',
    lead: '15 mixed questions from every block, about one minute each. 70% to pass.',
  },
];

export const blockById = (id) => SESSION.find((b) => b.id === id);
export const lessonBlocks = () => SESSION.filter((b) => b.kind !== 'break');
export const blockHref = (b) => (b.kind === 'break' ? 'session.html' : b.href || `block.html?b=${b.id}`);

/** Start minute of each block, e.g. { project: 0, break1: 35, … }. */
export function startMinutes() {
  let t = 0;
  const out = {};
  SESSION.forEach((b) => { out[b.id] = t; t += b.min; });
  return out;
}

export const TOTAL_MIN = SESSION.reduce((a, b) => a + b.min, 0);

export const EXAM_TIPS = [
  { k: 'Paper, not an IDE', v: 'Practise writing at least one class by hand: semicolons, braces, return types.' },
  { k: 'The course style', v: 'Print objects with `toString()` and store them in arrays. That is what the lectures use.' },
  { k: 'Output puzzles', v: 'Draw the method × class table before you write a single line of output.' },
  { k: 'Spot the error', v: 'Check `super(...)` first, `new` on an abstract class or interface, private access, return types, static vs instance.' },
];
