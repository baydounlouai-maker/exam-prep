// Revision cards for the Java OOP course. Each card: { title, block, rows: [[term, meaning], …], code?, tip? }.
// `block` matches an id in blocks.js ('exam' = exam traps). Inline code uses `backticks`.

export const SHEET_GROUPS = [
  { id: 'basics', label: 'Basics & objects' },
  { id: 'encap', label: 'Encapsulation & static' },
  { id: 'uml', label: 'UML' },
  { id: 'inherit', label: 'Inheritance' },
  { id: 'poly', label: 'Polymorphism' },
  { id: 'abstract', label: 'Interfaces & abstract' },
  { id: 'except', label: 'Exceptions' },
  { id: 'exam', label: 'Exam traps' },
];

export const CARDS = [
  /* ---------- Basics & objects (L1–5) ---------- */
  { title: 'Types & operators', block: 'basics', rows: [
    ['Primitives', '`int` `double` `boolean` `char` (String is a class, not a primitive)'],
    ['`7 / 2`', '`3`: int ÷ int drops the decimals'],
    ['`7.0 / 2`', '`3.5`: one double makes it a double division'],
    ['`7 % 2`', '`1`: the remainder'],
    ['`x += 3`, `i++`', 'Add 3 to x; add 1 to i'],
    ['`"a" + 1 + 2`', '`"a12"`: once a String appears, + joins text'],
    ['`1 + 2 + "a"`', '`"3a"`: left to right, numbers are added first'],
  ] },
  { title: 'Control flow', block: 'basics', rows: [
    ['if / else if / else', 'The first true branch runs; the rest are skipped'],
    ['switch', 'Jumps to the matching case. Without `break` it falls through into the next one'],
    ['for', '`for (int i = 0; i < n; i++)`: start, condition, step'],
    ['while', 'Checks first, so it may run zero times'],
    ['do-while', 'Checks after the body, so it always runs at least once'],
  ] },
  { title: 'Arrays', block: 'basics', rows: [
    ['Create', '`int[] a = new int[3];` (filled with 0) or `int[] b = {4, 8, 6};`'],
    ['Length', '`a.length` with no parentheses (a String uses `s.length()`)'],
    ['Indexes', '`0` to `a.length - 1`. Going past the end throws `ArrayIndexOutOfBoundsException`'],
    ['Objects', '`Book[] books = new Book[5];` starts full of `null`'],
    ['Loop', '`for (int i = 0; i < a.length; i++)`. Use `<`, not `<=`'],
  ] },
  { title: 'Classes & objects', block: 'basics', rows: [
    ['Class', 'The blueprint: fields (state) + methods (behaviour)'],
    ['Object', 'One instance, created with `new`'],
    ['Reference', 'A variable holds a reference to the object, not the object itself'],
    ['`b2 = b1`', 'Copies the reference: both names point to the same object'],
    ['`null`', 'Refers to no object. Calling a method on it throws `NullPointerException`'],
  ] },
  { title: 'Constructors & toString', block: 'basics', code: `public class Point {
    private int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}`, rows: [
    ['Constructor', 'Same name as the class, no return type (not even `void`)'],
    ['Default', 'Java adds a no-argument constructor only if you write none'],
    ['Several', 'Overloaded constructors: same name, different parameters'],
    ['toString()', '`println(p)` calls it. Without it you get `Point@1b6d3586`'],
  ], tip: '`public void Point(...)` is a method, not a constructor.' },

  /* ---------- Encapsulation & static (L6–7) ---------- */
  { title: 'Encapsulation', block: 'encap', code: `private double balance;

public double getBalance() {
    return balance;
}

public void setBalance(double balance) {
    if (balance >= 0) {
        this.balance = balance;
    }
}`, rows: [
    ['Fields', '`private`, so only the class itself can touch them'],
    ['Getter', 'Returns the field; its return type matches the field'],
    ['Setter', '`void`, takes a parameter, can check the value first'],
    ['`this.x = x`', 'Field = parameter. Without `this.` the field stays unset (shadowing)'],
  ] },
  { title: 'Access modifiers', block: 'encap', rows: [
    ['`public` (+)', 'Everyone'],
    ['`protected` (#)', 'The class, its subclasses and the same package'],
    ['no modifier (~)', 'The same package only'],
    ['`private` (-)', 'The class itself only, not even subclasses'],
  ] },
  { title: 'static & final', block: 'encap', rows: [
    ['static field', 'One copy shared by every object (e.g. a counter)'],
    ['static method', 'Called on the class: `MathHelper.square(4)`'],
    ['Rule', 'A static method has no `this` and can\'t use instance fields'],
    ['final', '`public static final double TAX_RATE = 0.11;` can never change'],
    ['Naming', 'Constants are written in UPPER_CASE'],
  ] },
  { title: 'this', block: 'encap', rows: [
    ['`this`', 'The current object'],
    ['`this.name`', 'The field, when a parameter has the same name'],
    ['`this(...)`', 'Calls another constructor of the same class; must be the first line'],
  ] },
  { title: 'Member vs local variables', block: 'encap', rows: [
    ['Member (field)', 'Declared in the class; lives as long as the object; gets a default value'],
    ['Local', 'Declared inside a method; gone when the method ends; must be given a value before use'],
  ] },

  /* ---------- UML (L8) ---------- */
  { title: 'The class box', block: 'uml', rows: [
    ['Three parts', 'Name · attributes · operations'],
    ['Attribute', '`- balance : double` (visibility, name, type)'],
    ['Operation', '`+ deposit(amount : double) : void`'],
    ['Symbols', '`+` public · `-` private · `#` protected · `~` package'],
    ['Abstract', 'Name in italics'],
    ['Interface', '«interface» above the name'],
    ['Static', 'Underlined'],
  ] },
  { title: 'Relationships', block: 'uml', rows: [
    ['Inheritance', '"is-a". Solid line, hollow triangle at the parent'],
    ['Realization', '`implements`. Dashed line, hollow triangle at the interface'],
    ['Association', '"uses". In Lecture 8: an object passed as a method argument'],
    ['Aggregation', 'Weak "has-a". Hollow diamond at the whole; the part exists on its own (created outside, passed in)'],
    ['Composition', 'Strong "part-of". Filled diamond at the whole; the part is created inside and dies with it'],
  ], tip: 'Diamonds sit on the side of the whole, triangles point at the parent.' },
  { title: 'Multiplicity', block: 'uml', rows: [
    ['`1`', 'Exactly one'],
    ['`0..1`', 'Zero or one (optional)'],
    ['`*` or `0..*`', 'Zero or more'],
    ['`1..*`', 'At least one'],
    ['In code', '`1` → a single field · `*` → an array (or list) field'],
  ] },

  /* ---------- Inheritance (L9) ---------- */
  { title: 'extends', block: 'inherit', code: `public class Manager extends Employee {
    private double bonus;

    public Manager(String name, double salary, double bonus) {
        super(name, salary);   // first line
        this.bonus = bonus;
    }

    public double getSalary() {
        return super.getSalary() + bonus;
    }
}`, rows: [
    ['Syntax', '`class Manager extends Employee`: exactly one superclass'],
    ['Inherits', 'public and protected members. Constructors are not inherited'],
    ['private', 'Hidden from the subclass. Use a getter, or make it `protected`'],
    ['Multi-level', '`C extends B extends A` is allowed'],
  ] },
  { title: 'super', block: 'inherit', rows: [
    ['`super(...)`', 'Calls the parent constructor. Must be the first line'],
    ['Left out', 'Java inserts `super()`. Compile error if the parent has no no-argument constructor'],
    ['`super.method()`', 'Calls the parent\'s version from inside an override'],
    ['Order', 'Constructors run from the top down: A, then B, then C'],
  ] },
  { title: 'Overriding vs overloading', block: 'inherit', rows: [
    ['Overriding', 'Subclass, same name and same parameters'],
    ['Decided', 'At runtime, by the object\'s type'],
    ['Overloading', 'Same name, different parameters (usually in the same class)'],
    ['Decided', 'At compile time, by the arguments'],
    ['Trap', '`Sound()` vs `sound()`: different names, so no override'],
  ] },

  /* ---------- Polymorphism (L10–11) ---------- */
  { title: 'Polymorphism', block: 'poly', code: `Employee[] staff = { new Lawyer(), new Secretary() };

for (int i = 0; i < staff.length; i++) {
    System.out.println(staff[i].getSalary());   // each runs its own version
}`, rows: [
    ['Idea', 'A superclass variable can hold any subclass object: `Animal a = new Dog();`'],
    ['Compiler', 'Checks the variable type: which methods can be called'],
    ['Runtime', 'The object decides which version runs (dynamic binding)'],
    ['Arrays', '`Animal[]` can mix Dogs and Cats'],
    ['Parameters', '`void feed(Animal a)` accepts any subclass'],
  ] },
  { title: 'Casting & instanceof', block: 'poly', rows: [
    ['Upcast', '`Animal a = new Dog();` is automatic'],
    ['Downcast', '`((Dog) a).bark();` to use a Dog-only method'],
    ['Wrong cast', 'Compiles, but throws `ClassCastException` at runtime'],
    ['instanceof', '`if (a instanceof Dog)` checks the object before casting'],
  ] },
  { title: 'Solving output puzzles', block: 'poly', rows: [
    ['Step 1', 'Draw a table: one column per class, one row per method'],
    ['Step 2', 'Fill each class\'s own methods, then copy the inherited ones from its parent'],
    ['Step 3', 'For each object, read its column'],
    ['Inside methods', 'A call to another method (`m2()`) goes to the object\'s version'],
    ['`super.m1()`', 'Runs the parent\'s m1, but calls inside it are still dynamic'],
  ] },

  /* ---------- Interfaces & abstract (L12 part 1) ---------- */
  { title: 'Interfaces', block: 'abstract', code: `public interface Shape {
    double area();
}

public class Circle implements Shape {
    private double r;
    public Circle(double r) { this.r = r; }
    public double area() { return Math.PI * r * r; }
}`, rows: [
    ['What', 'A list of method headers with no bodies (as taught in the course): full abstraction'],
    ['Use', '`class Circle implements Shape`'],
    ['Must', 'Implement every method, or the class must be declared abstract'],
    ['Fields', 'Constants only'],
    ['Many', 'A class can implement several interfaces'],
    ['new', 'Never: `new Shape()` doesn\'t compile'],
  ] },
  { title: 'Abstract classes', block: 'abstract', code: `public abstract class Animal {
    private String name;

    public Animal(String name) { this.name = name; }

    public String getName() { return name; }

    public abstract void makeSound();   // no body
}`, rows: [
    ['What', 'A class that can\'t be instantiated: partial abstraction'],
    ['Can have', 'Fields, constructors, normal methods and abstract methods'],
    ['Abstract method', 'Header only, ending in `;`. Its class must be abstract'],
    ['Subclass', 'Must implement every abstract method, or be abstract itself'],
    ['Allowed', '`Animal a = new Dog("Rex");` and `Animal[] zoo` are fine'],
  ] },
  { title: 'Concrete vs abstract vs interface', block: 'abstract', rows: [
    ['Create with new?', 'Concrete: yes · Abstract: no · Interface: no'],
    ['Instance fields?', 'Concrete: yes · Abstract: yes · Interface: constants only'],
    ['Method bodies?', 'Concrete: all · Abstract: some · Interface: none'],
    ['Keyword for the child', 'Concrete: extends · Abstract: extends · Interface: implements'],
    ['How many per class?', 'One class to extend · many interfaces to implement'],
  ] },

  /* ---------- Exceptions (L12 part 2) ---------- */
  { title: 'The hierarchy', block: 'except', rows: [
    ['Throwable', 'The top of every error and exception'],
    ['Error', 'Serious JVM problems (`OutOfMemoryError`). Not caught'],
    ['Exception', 'Checked: `IOException`, `ParseException`, `ClassNotFoundException`'],
    ['RuntimeException', 'Unchecked: `NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`, `ClassCastException`, `IllegalArgumentException`, `NumberFormatException`'],
  ] },
  { title: 'Checked vs unchecked', block: 'except', rows: [
    ['Checked', 'The compiler forces you to catch it or declare `throws`'],
    ['Unchecked', 'No forcing. Usually a bug in the code'],
    ['Three ways', 'Ignore it (the program stops with a stack trace) · handle it where it happens · handle it somewhere else'],
    ['`10 / 0`', 'int: throws `ArithmeticException`'],
    ['`10.0 / 0`', 'double: gives `Infinity`, no exception'],
  ] },
  { title: 'try, catch, throw, throws', block: 'except', code: `public static double average(int[] a) {
    if (a.length == 0) {
        throw new IllegalArgumentException("Array is empty");
    }
    ...
}

try {
    System.out.println(average(new int[0]));
} catch (IllegalArgumentException e) {
    System.out.println("Error: " + e.getMessage());
}`, rows: [
    ['try / catch', 'Runs the risky code; jumps to the matching catch if it fails, then carries on after it'],
    ['Match', 'A catch takes the named type and its subclasses. `catch (Error e)` misses Exceptions'],
    ['Order', 'Specific catches before general ones'],
    ['throw', '`throw new X("msg");` creates and throws one now'],
    ['throws', '`void m() throws X` in the header: the caller must deal with it'],
    ['getMessage()', 'Returns the text given when it was thrown'],
  ] },

  /* ---------- Exam traps ---------- */
  { title: 'Compile errors to spot', block: 'exam', rows: [
    ['`new Shape()`', 'Shape is abstract or an interface'],
    ['`super(...)` not first', 'It must be the first line of the constructor'],
    ['`balance` in a subclass', 'The field is private in the parent'],
    ['Instance field in a static method', 'No object, so no instance fields'],
    ['`a.bark()` on an Animal variable', 'The variable type has no bark(): cast first'],
    ['Missing interface method', 'Implement it or declare the class abstract'],
    ['`int getPrice() { return price; }`', 'price is a double: possible lossy conversion'],
    ['`public void Circle(...)`', 'Not a constructor, so `new Circle(5)` fails'],
  ] },
  { title: 'Runtime errors to spot', block: 'exam', rows: [
    ['NullPointerException', 'Calling a method on `null`'],
    ['ArrayIndexOutOfBoundsException', 'Index `length` or more (watch `<=` in loops)'],
    ['ClassCastException', 'Casting to the wrong subclass'],
    ['ArithmeticException', 'int division by zero'],
    ['NumberFormatException', '`Integer.parseInt("abc")`'],
  ] },
  { title: 'Writing a class on paper', block: 'exam', rows: [
    ['1', 'Class header (with `extends` / `implements` if needed)'],
    ['2', 'Private fields with their types'],
    ['3', 'Constructor: `super(...)` first, then `this.x = x;`'],
    ['4', 'Getters and setters with the right types'],
    ['5', 'The required methods, then `toString()` returning a String'],
    ['6', 'Check every `;`, `{ }` and return type before moving on'],
  ], tip: 'Use arrays and toString() the way the lectures do.' },
];
