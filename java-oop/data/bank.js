// Every exercise in the Java OOP course. Each item has a topic `t`; blocks.js decides which
// topics each block shows. All code answers here were compiled and run with Java 17.
// Inline code in text uses `backticks`; drills.js turns them into <code>.

export const TOPIC_NAMES = {
  basics: 'L1–2 · Basics',
  classes: 'L3–5 · Classes & objects',
  encap: 'L6–7 · Encapsulation & static',
  uml: 'L8 · UML & relationships',
  inherit: 'L9 · Inheritance',
  poly: 'L10–11 · Polymorphism',
  abstract: 'L12 · Interfaces & abstract classes',
  except: 'L12 · Exceptions',
};

/* ---------- Multiple choice: { id, t, q, code?, o[], a, e } ---------- */

export const MCQ = [
  { id: 'm1', t: 'basics', q: 'What does this print?', code: `int x = 7;
int y = 2;
System.out.println(x / y);`, o: ['3.5', '3', '4', '3.0'], a: 1,
    e: 'Both operands are `int`, so Java does integer division and drops the decimal part. Write `7.0 / 2` to get 3.5.' },
  { id: 'm2', t: 'basics', q: 'What does this print?', code: `int i = 5;
i += 3;
i++;
System.out.println(i);`, o: ['8', '9', '6', '10'], a: 1,
    e: '`i += 3` makes it 8, then `i++` adds 1, giving 9.' },
  { id: 'm3', t: 'basics', q: 'Which loop always runs its body at least once?', o: ['`for`', '`while`', '`do-while`', 'None of them'], a: 2,
    e: '`do-while` checks its condition after the body, so the body runs once even if the condition is false from the start.' },
  { id: 'm4', t: 'basics', q: 'What does this print?', code: `int day = 2;
switch (day) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}`, o: ['B', 'BC', 'BCD', 'ABC'], a: 1,
    e: 'It jumps to `case 2` and prints B. There is no `break`, so it falls through into `case 3` and prints C, and that `break` stops it.' },
  { id: 'm5', t: 'classes', q: 'What is the return type of a constructor?', o: ['`void`', 'The class\'s own type', 'It has no return type, not even `void`', '`Object`'], a: 2,
    e: 'A constructor has no return type. If you put `void` in front of it, Java treats it as an ordinary method that happens to share the class\'s name.' },
  { id: 'm6', t: 'classes', q: 'A class defines no constructor at all. What happens when you write `new Car()`?', o: ['Compile error: no constructor', 'Java provides a default constructor with no parameters', 'Runtime error', 'Only static methods can be called'], a: 1,
    e: 'With no constructor written, Java adds a default no-argument one. As soon as you write any constructor yourself, that default disappears.' },
  { id: 'm7', t: 'classes', q: 'What happens when this runs?', code: `Car c = null;
c.drive();`, o: ['Compile error', '`NullPointerException` at runtime', 'Nothing is printed', 'A default Car is created'], a: 1,
    e: '`c` refers to no object, so calling a method on it throws `NullPointerException` when the program runs. The compiler doesn\'t catch it.' },
  { id: 'm8', t: 'classes', q: 'A `Point` class has no `toString()` method. What does `System.out.println(p)` print?', o: ['The values of its fields', 'Something like `Point@1b6d3586`', 'Nothing', 'A compile error'], a: 1,
    e: 'Without `toString()`, Java uses the version inherited from `Object`: the class name, `@`, and a hash code. Override `toString()` to print something readable.' },
  { id: 'm34', t: 'classes', q: 'Which line creates an object?', o: ['`Car c;`', '`Car c = new Car();`', '`Car.drive();`', '`class Car {}`'], a: 1,
    e: 'Only `new` creates an object. `Car c;` declares a variable that doesn\'t refer to any object yet.' },
  { id: 'm9', t: 'encap', q: 'Which best describes encapsulation?', o: ['A class inheriting fields and methods from another', 'Hiding an object\'s data in private fields and giving access through methods', 'One method call behaving differently depending on the object', 'A class that can\'t be instantiated'], a: 1,
    e: 'Encapsulation means private fields plus controlled access through getters and setters. The other options describe inheritance, polymorphism and abstract classes.' },
  { id: 'm10', t: 'encap', q: 'After `new Student("Rana")`, what is the value of the field `name`?', code: `public class Student {
    private String name;

    public Student(String name) {
        name = name;
    }
}`, o: ['"Rana"', '`null`', 'An empty string', 'It doesn\'t compile'], a: 1,
    e: 'Inside the constructor, `name` means the parameter (shadowing), so the parameter is assigned to itself and the field stays `null`. Fix: `this.name = name;`.' },
  { id: 'm11', t: 'encap', q: 'What does the last line print?', code: `public class Counter {
    private static int count = 0;

    public Counter() {
        count++;
    }

    public static int getCount() {
        return count;
    }
}

// in main:
new Counter();
new Counter();
new Counter();
System.out.println(Counter.getCount());`, o: ['0', '1', '3', 'Compile error'], a: 2,
    e: '`count` is `static`, so all objects share one copy. Each constructor call adds 1 to the same variable.' },
  { id: 'm12', t: 'encap', q: 'Can a `static` method use `this`?', o: ['Yes, always', 'No, because a static method belongs to the class, not to an object', 'Only inside constructors', 'Only if the class is abstract'], a: 1,
    e: '`this` means the current object. A static method runs without any object, so there is no `this`, and it can\'t use instance fields directly either.' },
  { id: 'm13', t: 'uml', q: 'In a UML class diagram, which symbol marks a `protected` member?', o: ['`+`', '`-`', '`#`', '`~`'], a: 2,
    e: '`+` is public, `-` is private, `#` is protected.' },
  { id: 'm14', t: 'uml', q: 'A `House` creates its `Room` objects, and the rooms can\'t exist without the house. Which relationship is this?', o: ['Association', 'Aggregation', 'Composition', 'Inheritance'], a: 2,
    e: 'Composition is the strong "part-of" / "owns-a" relationship: the part lives and dies with its owner. It is drawn with a filled diamond.' },
  { id: 'm15', t: 'uml', q: 'A `Department` has `Professor` objects, but the professors still exist if the department closes. Which relationship is this?', o: ['Composition', 'Aggregation', 'Inheritance', 'Dependency'], a: 1,
    e: 'Aggregation is the weak "has-a": the part can exist on its own. It is drawn with a hollow diamond.' },
  { id: 'm16', t: 'uml', q: 'What does the multiplicity `1..*` mean?', o: ['Exactly one', 'Zero or more', 'One or more', 'Zero or one'], a: 2,
    e: '`1..*` means at least one, with no upper limit. `0..*` (or `*`) is zero or more, and `0..1` is optional.' },
  { id: 'm17', t: 'uml', q: 'Which relationship is described as "is-a"?', o: ['Association', 'Aggregation', 'Composition', 'Inheritance'], a: 3,
    e: 'A `Dog` is an `Animal`: inheritance, drawn as a hollow triangle arrow pointing at the superclass.' },
  { id: 'm36', t: 'uml', q: 'Which statement about a local variable is true?', o: ['It is declared inside a method and disappears when the method ends', 'Every object gets its own copy', 'It is shared by all objects of the class', 'It must be private'], a: 0,
    e: 'Local variables live inside a method or block. Member variables (fields) belong to an object, or to the class if they are static.' },
  { id: 'm18', t: 'inherit', q: 'Where must `super(...)` go in a subclass constructor?', o: ['Anywhere in the constructor', 'The first statement', 'The last statement', 'Outside the constructor'], a: 1,
    e: 'The superclass part of the object is built first, so `super(...)` has to be the very first statement.' },
  { id: 'm19', t: 'inherit', q: 'Which superclass members can a subclass use directly by name?', o: ['Only `private` ones', '`public` and `protected` ones', 'All of them, including `private`', 'None'], a: 1,
    e: '`private` members are hidden even from subclasses. The subclass needs a getter, or the field must be `protected`.' },
  { id: 'm20', t: 'inherit', q: 'How many classes can a Java class `extends`?', o: ['Zero', 'Exactly one', 'Two', 'As many as needed'], a: 1,
    e: 'Java has single inheritance for classes. A class can `implements` many interfaces, though.' },
  { id: 'm21', t: 'inherit', q: 'What does `new C();` print?', code: `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }`, o: ['C', 'CBA', 'ABC', 'AC'], a: 2,
    e: 'Each constructor calls `super()` first, even when you don\'t write it, so construction starts at the top: A, then B, then C.' },
  { id: 'm40', t: 'inherit', q: '`Person` has only the constructor `Person(String name)`. What happens with this subclass?', code: `class Student extends Person {
    private int id;

    public Student(int id) {
        this.id = id;
    }
}`, o: ['It compiles, and name stays null', 'Compile error: the automatic `super()` call finds no no-argument constructor in Person', 'Runtime error', 'Java calls `Person(String)` with an empty name'], a: 1,
    e: 'Without `super(...)`, Java inserts `super()`. Person has no constructor without parameters, so it doesn\'t compile. Fix: call `super(name)` with a name.' },
  { id: 'm22', t: 'poly', q: 'Which of these is method overloading?', o: ['A subclass method with the same name and parameters as the superclass method', 'Two methods in the same class with the same name but different parameters', 'A method that calls `super.method()`', 'A method declared `abstract`'], a: 1,
    e: 'Overloading: same name, different parameters. Overriding: a subclass redefines a method with the same signature.' },
  { id: 'm23', t: 'poly', q: '`sue()` exists only in `Lawyer`. What happens?', code: `Employee ed = new Lawyer();
ed.sue();`, o: ['It works and calls Lawyer\'s sue()', 'Compile error', 'Runtime error', 'It calls Employee\'s version'], a: 1,
    e: 'The compiler only looks at the variable\'s type, `Employee`, which has no `sue()`. Fix it with a cast: `((Lawyer) ed).sue();`.' },
  { id: 'm24', t: 'poly', q: 'With `Animal a = new Dog();`, which version of an overridden method runs when you call `a.speak()`?', o: ['Animal\'s, because of the variable type', 'Dog\'s, because of the object\'s actual type', 'Both', 'It depends on the order of the classes'], a: 1,
    e: 'Dynamic binding: Java picks the method at runtime from the actual object (`Dog`), not from the variable\'s type.' },
  { id: 'm25', t: 'poly', q: 'What happens?', code: `Animal a = new Cat();
Dog d = (Dog) a;`, o: ['It works fine', 'Compile error', '`ClassCastException` at runtime', '`d` becomes null'], a: 2,
    e: 'It compiles, because an `Animal` variable could hold a Dog. At runtime the object is a Cat, so the cast fails with `ClassCastException`.' },
  { id: 'm39', t: 'poly', q: 'What does `e instanceof Lawyer` check?', o: ['Whether the object e refers to is a Lawyer (or a subclass of Lawyer)', 'Whether the variable e was declared with type Lawyer', 'Whether Lawyer has a method named e', 'It converts e into a Lawyer'], a: 0,
    e: '`instanceof` looks at the actual object at runtime. It is often used before a cast to make sure the cast is safe.' },
  { id: 'm26', t: 'abstract', q: 'Which statement about interfaces is true?', o: ['You can create one with `new`', 'A class can implement only one interface', 'An interface cannot be instantiated', 'Interfaces can have instance fields'], a: 2,
    e: 'Interfaces can\'t be instantiated, a class can implement many of them, and their only fields are constants.' },
  { id: 'm27', t: 'abstract', q: 'A class `implements` an interface but doesn\'t write one of its methods. What happens?', o: ['It compiles; the method does nothing', 'Compile error, unless the class is declared `abstract`', 'Runtime error when the method is called', 'The method is inherited automatically'], a: 1,
    e: 'Every interface method must be implemented. The only way out is declaring the class `abstract` and leaving the work to its subclasses.' },
  { id: 'm28', t: 'abstract', q: 'What can an abstract class have that an interface (as taught in the course) can\'t?', o: ['Abstract methods', 'Instance fields and methods with bodies', 'A name', 'Subclasses'], a: 1,
    e: 'Abstract classes give partial abstraction: fields, constructors and normal methods alongside abstract ones. Interfaces give full abstraction.' },
  { id: 'm29', t: 'abstract', q: '`Shape` is an abstract class and `Circle` extends it. Which line won\'t compile?', o: ['`Shape s;`', '`Shape s = new Circle(2);`', '`Shape s = new Shape();`', '`Shape[] list = new Shape[3];`'], a: 2,
    e: 'You can declare variables and arrays of an abstract type and store subclass objects in them. `new Shape[3]` creates an empty array, not Shape objects. Only `new Shape()` is illegal.' },
  { id: 'm38', t: 'abstract', q: 'According to Lecture 12, which one gives full abstraction?', o: ['Interfaces', 'Abstract classes', 'Concrete classes', 'Static methods'], a: 0,
    e: 'Interfaces only describe what a class must do, with no implementation: full abstraction. Abstract classes can mix in implemented code: partial abstraction.' },
  { id: 'm30', t: 'except', q: 'Which of these is an unchecked (runtime) exception?', o: ['`IOException`', '`ParseException`', '`NullPointerException`', '`ClassNotFoundException`'], a: 2,
    e: '`RuntimeException` and its subclasses, like `NullPointerException`, are unchecked. The others are checked, so the compiler forces you to handle them.' },
  { id: 'm31', t: 'except', q: 'What happens when an exception is never caught?', o: ['The program skips that line and continues', 'The program terminates and prints a message with a call stack trace', 'The program doesn\'t compile', 'Nothing; it is silently ignored'], a: 1,
    e: 'Lecture 12: an ignored exception terminates the program with a message showing the line and the trail of method calls that led to it.' },
  { id: 'm32', t: 'except', q: 'Which `catch` block will catch an `ArithmeticException`?', o: ['`catch (Error e)`', '`catch (IOException e)`', '`catch (Exception e)`', '`catch (NullPointerException e)`'], a: 2,
    e: 'A catch matches the named type or any subclass of it. `ArithmeticException` is a `RuntimeException`, which is an `Exception`. `Error` is a separate branch.' },
  { id: 'm33', t: 'except', q: 'What does the `Error` class represent?', o: ['Mistakes in your program\'s logic', 'Serious system problems thrown by the JVM, like running out of memory', 'Checked exceptions', 'Compile errors'], a: 1,
    e: 'Errors are internal system problems such as `OutOfMemoryError`. There is little to do except let the program terminate.' },
  { id: 'm37', t: 'except', q: 'What does `System.out.println(6.0 / 0);` print?', o: ['It throws `ArithmeticException`', '`Infinity`', '`0`', '`NaN`'], a: 1,
    e: 'Dividing a `double` by zero gives `Infinity` (and `0.0 / 0` gives `NaN`). Only `int` division by zero throws `ArithmeticException`.' },
];

/* ---------- Fill in the blank: { id, t, q, code with {{n}}, ans[][] } ---------- */

export const FILL = [
  { id: 'f1', t: 'inherit', q: 'Make `Dog` a subclass of `Animal` and pass `name` to Animal\'s constructor.', code: `public class Dog {{0}} Animal {
    private String breed;

    public Dog(String name, String breed) {
        {{1}}(name);
        this.breed = breed;
    }
}`, ans: [['extends'], ['super']] },
  { id: 'f2', t: 'encap', q: 'Complete the encapsulated class.', code: `public class Student {
    {{0}} double gpa;

    public {{1}} getGpa() {
        return gpa;
    }

    public {{2}} setGpa(double gpa) {
        {{3}}.gpa = gpa;
    }
}`, ans: [['private'], ['double'], ['void'], ['this']] },
  { id: 'f3', t: 'abstract', q: 'Declare the interface and make `Circle` follow it.', code: `public {{0}} Shape {
    double area();
}

public class Circle {{1}} Shape {
    private double r;

    public Circle(double r) {
        this.r = r;
    }

    public double area() {
        return Math.PI * r * r;
    }
}`, ans: [['interface'], ['implements']] },
  { id: 'f4', t: 'abstract', q: '`Animal` can\'t be created with `new`, and every subclass must write its own `makeSound()`.', code: `public {{0}} class Animal {
    private String name;

    public Animal(String name) {
        this.name = name;
    }

    public {{1}} void makeSound();
}`, ans: [['abstract'], ['abstract']] },
  { id: 'f5', t: 'except', q: 'Catch the division by zero and print its message.', code: `{{0}} {
    int x = 10 / 0;
    System.out.println(x);
} {{1}} ({{2}} e) {
    System.out.println("Error: " + e.{{3}}());
}`, ans: [['try'], ['catch'], ['ArithmeticException', 'RuntimeException', 'Exception'], ['getMessage']] },
  { id: 'f6', t: 'encap', q: 'Make `square` callable without creating an object.', code: `public class MathHelper {
    public {{0}} int square(int n) {
        return n * n;
    }
}

// in main:
int s = {{1}}.square(4);`, ans: [['static'], ['MathHelper']] },
  { id: 'f7', t: 'classes', q: 'Make `System.out.println(p)` print `(3, 4)`.', code: `public class Point {
    private int x;
    private int y;

    public {{0}} toString() {
        {{1}} "(" + x + ", " + y + ")";
    }
}`, ans: [['String'], ['return']] },
  { id: 'f15', t: 'classes', q: 'Create a Car object.', code: `{{0}} c = {{1}} Car("Toyota");`, ans: [['Car'], ['new']] },
  { id: 'f8', t: 'poly', q: 'Call a Lawyer-only method through an Employee variable.', code: `Employee ed = new Lawyer();
Lawyer l = ({{0}}) ed;
l.sue();`, ans: [['Lawyer']] },
  { id: 'f9', t: 'poly', q: 'Loop over every shape in the array.', code: `Shape[] shapes = { new Circle(2), new Square(3) };

for (int i = 0; i < shapes.{{0}}; i++) {
    System.out.println(shapes[{{1}}].area());
}`, ans: [['length'], ['i']] },
  { id: 'f10', t: 'encap', q: 'Make the second constructor reuse the first one.', code: `public class Rectangle {
    private double width;
    private double height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    public Rectangle(double side) {
        {{0}}(side, side);
    }
}`, ans: [['this']] },
  { id: 'f12', t: 'inherit', q: 'Reuse Employee\'s `getSalary()` inside the override.', code: `public class Manager extends Employee {
    private double bonus;

    public double getSalary() {
        return {{0}}.getSalary() + bonus;
    }
}`, ans: [['super']] },
  { id: 'f13', t: 'uml', q: 'Make `TAX_RATE` a constant that can never change.', code: `public class Invoice {
    public static {{0}} double TAX_RATE = 0.11;
}`, ans: [['final']] },
  { id: 'f11', t: 'except', q: '`ParseException` is checked. Pass it on to the caller instead of catching it.', code: `public static Date parse(String text) {{0}} ParseException {
    SimpleDateFormat f = new SimpleDateFormat("dd/MM/yyyy");
    return f.parse(text);
}`, ans: [['throws']] },
  { id: 'f14', t: 'except', q: 'Reject a withdrawal that is bigger than the balance.', code: `public void withdraw(double amount) {
    if (amount > balance) {
        {{0}} {{1}} IllegalArgumentException("Not enough balance");
    }
    balance -= amount;
}`, ans: [['throw'], ['new']] },
];

/* ---------- Find the mistake: { id, t, kind, bad[], code, e, fix } ---------- */

export const MISTAKES = [
  { id: 'x1', t: 'abstract', kind: 'Compile error', bad: [7], code: `public abstract class Shape {
    public abstract double area();
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
        System.out.println(s.area());
    }
}`, e: '`Shape` is abstract, so it can\'t be created with `new`.', fix: 'Shape s = new Circle(3);   // a concrete subclass' },
  { id: 'x2', t: 'inherit', kind: 'Compile error', bad: [6], code: `public class Car extends Vehicle {
    private int doors;

    public Car(String brand, int doors) {
        this.doors = doors;
        super(brand);
    }
}`, e: '`super(brand)` must be the first statement in the constructor.', fix: `public Car(String brand, int doors) {
    super(brand);
    this.doors = doors;
}` },
  { id: 'x3', t: 'inherit', kind: 'Compile error', bad: [7], code: `public class Account {
    private double balance;
}

public class Savings extends Account {
    public void addInterest() {
        balance = balance * 1.05;
    }
}`, e: '`balance` is private in Account, so Savings can\'t use it directly, even though it inherits from Account.', fix: `// in Account:
protected double balance;
// or give Account a getter and setter and use those` },
  { id: 'x4', t: 'encap', kind: 'Logic error', bad: [5], code: `public class Book {
    private String title;

    public Book(String title) {
        title = title;
    }

    public String getTitle() {
        return title;
    }
}`, e: 'It compiles, but the parameter is assigned to itself. The field stays `null`, so `getTitle()` returns null.', fix: 'this.title = title;' },
  { id: 'x5', t: 'abstract', kind: 'Compile error', bad: [6], code: `public interface Payable {
    double getAmount();
    void pay();
}

public class Invoice implements Payable {
    public double getAmount() {
        return 100;
    }
}`, e: 'Invoice promises to implement Payable but has no `pay()` method. Every interface method must be written, or the class declared abstract.', fix: `public void pay() {
    System.out.println("Paid");
}` },
  { id: 'x6', t: 'poly', kind: 'Compile error', bad: [11], code: `public class Animal {
    public void eat() { System.out.println("eating"); }
}
public class Dog extends Animal {
    public void bark() { System.out.println("woof"); }
}

// in main:
Animal a = new Dog();
a.eat();
a.bark();`, e: 'The variable\'s type is `Animal`, and Animal has no `bark()`. The compiler checks the variable type, not the object.', fix: '((Dog) a).bark();' },
  { id: 'x7', t: 'encap', kind: 'Compile error', bad: [4, 5], code: `public class Product {
    private double price;

    public int getPrice() {
        return price;
    }
}`, e: 'The getter returns `int` but `price` is a `double`. Java won\'t silently turn a double into an int ("possible lossy conversion").', fix: `public double getPrice() {
    return price;
}` },
  { id: 'x8', t: 'basics', kind: 'Runtime error', bad: [3], code: `int[] scores = {90, 85, 70};

for (int i = 0; i <= scores.length; i++) {
    System.out.println(scores[i]);
}`, e: 'Valid indexes are 0 to 2. With `<=` the loop also tries `scores[3]` and throws `ArrayIndexOutOfBoundsException`.', fix: 'for (int i = 0; i < scores.length; i++) {' },
  { id: 'x9', t: 'encap', kind: 'Compile error', bad: [5], code: `public class Counter {
    private int count;

    public static void increment() {
        count++;
    }
}`, e: 'A static method has no object, so it can\'t use the instance field `count`.', fix: `// either make the field static:
private static int count;
// or make the method non-static:
public void increment() {` },
  { id: 'x10', t: 'except', kind: 'Runtime error', bad: [4], code: `try {
    int result = 10 / 0;
    System.out.println(result);
} catch (Error e) {
    System.out.println("Cannot divide by zero");
}
System.out.println("Done");`, e: '`ArithmeticException` is an Exception, not an Error, so this catch never matches. The program crashes and "Done" never prints.', fix: '} catch (ArithmeticException e) {' },
  { id: 'x11', t: 'classes', kind: 'Compile error', bad: [4, 10], code: `public class Circle {
    private double radius;

    public void Circle(double radius) {
        this.radius = radius;
    }
}

// in main:
Circle c = new Circle(5);`, e: '`void` turns the constructor into an ordinary method named Circle. The class is left with only the default constructor, so `new Circle(5)` doesn\'t compile. The root cause is line 4.', fix: 'public Circle(double radius) {' },
  { id: 'x12', t: 'poly', kind: 'Logic error', bad: [5], code: `public class Animal {
    public String sound() { return "..."; }
}
public class Cat extends Animal {
    public String Sound() { return "meow"; }
}

// in main:
Animal a = new Cat();
System.out.println(a.sound());`, e: '`Sound` with a capital S is a new method, not an override, because Java is case-sensitive. `a.sound()` still runs Animal\'s version and prints "...".', fix: 'public String sound() { return "meow"; }' },
];

/* ---------- Trace the output: { id, t, note?, code, out, e } ---------- */

export const TRACE = [
  { id: 't8', t: 'basics', code: `int total = 0;
for (int i = 1; i <= 4; i++) {
    if (i % 2 == 0) {
        total += i;
    } else {
        total -= 1;
    }
}
System.out.println(total);`, out: '4', e: 'i=1: −1. i=2: +2 → 1. i=3: −1 → 0. i=4: +4 → 4.' },
  { id: 't7', t: 'classes', code: `public class Box {
    private int size;
    public Box(int size) { this.size = size; }
    public void setSize(int size) { this.size = size; }
    public int getSize() { return size; }
}

// in main:
Box b1 = new Box(5);
Box b2 = b1;
b2.setSize(9);
System.out.println(b1.getSize());`, out: '9', e: '`b2 = b1` copies the reference, not the object. Both variables point to the same Box.' },
  { id: 't4', t: 'encap', code: `public class Ticket {
    private static int nextId = 1;
    private int id;

    public Ticket() {
        id = nextId;
        nextId++;
    }

    public int getId() { return id; }
}

// in main:
Ticket t1 = new Ticket();
Ticket t2 = new Ticket();
Ticket t3 = new Ticket();
System.out.println(t1.getId() + " " + t3.getId());`, out: '1 3', e: '`nextId` is static and shared: t1 gets 1, t2 gets 2, t3 gets 3. `1 + " "` becomes a String, so the next `+` joins text instead of adding.' },
  { id: 't2', t: 'inherit', code: `class Vehicle {
    public Vehicle() { System.out.println("Vehicle created"); }
}
class Car extends Vehicle {
    public Car() { System.out.println("Car created"); }
}
class SportsCar extends Car {
    public SportsCar() {
        super();
        System.out.println("SportsCar created");
    }
}

// in main:
SportsCar s = new SportsCar();`, out: `Vehicle created
Car created
SportsCar created`, e: 'Constructors run from the top of the hierarchy down. Each one calls its superclass constructor before running its own body.' },
  { id: 't9', t: 'inherit', code: `class Pet {
    private String name;
    public Pet(String name) { this.name = name; }
    public String toString() { return "Pet: " + name; }
}
class Cat extends Pet {
    public Cat(String name) { super(name); }
    public String toString() { return super.toString() + " (cat)"; }
}

// in main:
Pet p = new Cat("Luna");
System.out.println(p);`, out: 'Pet: Luna (cat)', e: '`println` calls `toString()`. The object is a Cat, so Cat\'s version runs and adds " (cat)" to Pet\'s version.' },
  { id: 't1', t: 'poly', note: 'The classic Lecture 10–11 table exercise.', code: `class Tea {
    public void brew()  { System.out.println("tea brew"); }
    public void serve() { System.out.println("tea serve"); }
    public String toString() { return "tea"; }
}
class Mint extends Tea {
    public void brew() { System.out.println("mint brew"); }
}
class Jasmine extends Mint {
    public void serve() { System.out.println("jasmine serve"); }
    public String toString() { return "jasmine"; }
}
class Chai extends Tea {
    public void serve() { System.out.println("chai serve"); }
}

// in main:
Tea[] cups = { new Mint(), new Jasmine(), new Chai(), new Tea() };
for (int i = 0; i < cups.length; i++) {
    System.out.println(cups[i]);
    cups[i].brew();
    cups[i].serve();
}`, out: `tea
mint brew
tea serve
jasmine
mint brew
jasmine serve
tea
tea brew
chai serve
tea
tea brew
tea serve`, e: 'Build a table of method × class. Mint inherits serve() and toString() from Tea. Jasmine inherits brew() from Mint. Chai inherits brew() and toString() from Tea.' },
  { id: 't3', t: 'poly', code: `class A {
    public void m1() { System.out.print("A1 "); m2(); }
    public void m2() { System.out.print("A2 "); }
}
class B extends A {
    public void m2() { System.out.print("B2 "); }
}
class C extends B {
    public void m1() { super.m1(); System.out.print("C1 "); }
}

// in main:
A x = new C();
x.m1();`, out: 'A1 B2 C1', e: 'x is really a C. C\'s m1 calls `super.m1()`, which is A\'s version and prints A1, then calls `m2()`. That call is dynamic, so it uses the object\'s m2, which C inherits from B.' },
  { id: 't5', t: 'poly', code: `class B {
    public void p(double i) {
        System.out.println(i * 2);
    }
}
class A extends B {
    public void p(int i) {
        System.out.println(i);
    }
}

// in main:
A a = new A();
a.p(4);
a.p(4.0);`, out: `4
8.0`, e: '`p(int)` in A overloads `p(double)`; it doesn\'t override it. `a.p(4)` matches the int version. `a.p(4.0)` can only match B\'s double version, which doubles it.' },
  { id: 't6', t: 'except', code: `try {
    System.out.println("Start");
    int[] a = new int[3];
    a[5] = 10;
    System.out.println("After assignment");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Caught");
}
System.out.println("End");`, out: `Start
Caught
End`, e: '`a[5]` throws before "After assignment" can print. The catch handles it, and the program carries on after the try/catch.' },
];

/* ---------- Write code from scratch: { id, t, title, task[], uml?, test?, out, model, checks[] } ---------- */

export const WRITE = [
  { id: 'w1', t: 'encap', title: 'BankAccount', task: [
    'Two private fields: `accountNumber` (String) and `balance` (double).',
    'A constructor that sets both, and a getter for each.',
    '`deposit(double amount)` adds to the balance only if the amount is positive.',
    '`withdraw(double amount)` returns `boolean`: it subtracts and returns `true` only if the amount is positive and not more than the balance. Otherwise it returns `false`.',
    '`toString()` returns `Account <number>: $<balance>`.',
  ], test: `BankAccount acc = new BankAccount("LB-1001", 500);
acc.deposit(200);
acc.deposit(-50);
System.out.println(acc.withdraw(1000));
System.out.println(acc.withdraw(100));
System.out.println(acc);`, out: `false
true
Account LB-1001: $600.0`, model: `public class BankAccount {
    private String accountNumber;
    private double balance;

    public BankAccount(String accountNumber, double balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            return true;
        }
        return false;
    }

    public String toString() {
        return "Account " + accountNumber + ": $" + balance;
    }
}`, checks: [
    'Both fields are `private`',
    'The constructor uses `this.` to set the fields',
    'Getters have the right return types',
    '`deposit` ignores amounts of 0 or less',
    '`withdraw` returns `false` and changes nothing when the balance is too low',
    '`toString()` returns a String instead of printing',
  ] },
  { id: 'w6', t: 'uml', title: 'Library and Book from a UML diagram', task: [
    'Write both classes exactly as the diagram shows. `-` means private, `+` means public.',
    'The Library constructor creates the `books` array with the given capacity and starts `count` at 0.',
    '`addBook` stores the book at index `count` and increases `count`. If the array is full, it prints `Library is full`.',
    '`printBooks` prints `<name> has <count> books:`, then each book on its own line starting with `- `.',
    'Book\'s `toString()` returns `<title> by <author>`.',
  ], uml: {
    left: { name: 'Library', fields: ['- name : String', '- books : Book[]', '- count : int'], methods: ['+ Library(name : String, capacity : int)', '+ addBook(b : Book) : void', '+ printBooks() : void'] },
    right: { name: 'Book', fields: ['- title : String', '- author : String'], methods: ['+ Book(title : String, author : String)', '+ getTitle() : String', '+ toString() : String'] },
    rel: 'diamond-hollow', mult: ['1', '0..*'],
  }, test: `Library lib = new Library("City Library", 2);
lib.addBook(new Book("Clean Code", "Robert Martin"));
lib.addBook(new Book("Head First Java", "Kathy Sierra"));
lib.addBook(new Book("Java Basics", "Ali Hassan"));
lib.printBooks();`, out: `Library is full
City Library has 2 books:
- Clean Code by Robert Martin
- Head First Java by Kathy Sierra`, model: `public class Book {
    private String title;
    private String author;

    public Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    public String getTitle() {
        return title;
    }

    public String toString() {
        return title + " by " + author;
    }
}

public class Library {
    private String name;
    private Book[] books;
    private int count;

    public Library(String name, int capacity) {
        this.name = name;
        books = new Book[capacity];
        count = 0;
    }

    public void addBook(Book b) {
        if (count < books.length) {
            books[count] = b;
            count++;
        } else {
            System.out.println("Library is full");
        }
    }

    public void printBooks() {
        System.out.println(name + " has " + count + " books:");
        for (int i = 0; i < count; i++) {
            System.out.println("- " + books[i]);
        }
    }
}`, checks: [
    'Field visibility matches the diagram (`-` → `private`)',
    'The `books` array is created in the constructor with the capacity',
    '`count` tracks how many books are stored',
    '`addBook` checks for space before adding',
    '`printBooks` loops up to `count`, not `books.length`',
    'Book has a `toString()` that returns the text',
  ] },
  { id: 'w2', t: 'inherit', title: 'Employee and Manager', task: [
    '`Employee` has private `name` (String) and `salary` (double), a constructor, `getName()` and `getSalary()`.',
    'Employee\'s `toString()` returns `<name> earns $<salary>`. Use `getSalary()` in it, not the field.',
    '`Manager` extends Employee and adds a private `bonus` (double).',
    'Manager\'s constructor takes name, salary and bonus, and passes the first two to Employee.',
    'Manager overrides `getSalary()` to return the normal salary plus the bonus.',
  ], test: `Employee e1 = new Employee("Rami", 1000);
Employee e2 = new Manager("Nour", 1500, 500);
System.out.println(e1);
System.out.println(e2);`, out: `Rami earns $1000.0
Nour earns $2000.0`, model: `public class Employee {
    private String name;
    private double salary;

    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }

    public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }

    public String toString() {
        return name + " earns $" + getSalary();
    }
}

public class Manager extends Employee {
    private double bonus;

    public Manager(String name, double salary, double bonus) {
        super(name, salary);
        this.bonus = bonus;
    }

    public double getSalary() {
        return super.getSalary() + bonus;
    }
}`, checks: [
    'Manager uses `extends Employee`',
    '`super(name, salary)` is the first line of Manager\'s constructor',
    '`bonus` is private in Manager',
    '`getSalary()` is overridden with exactly the same signature',
    'Uses `super.getSalary()` instead of Employee\'s private field',
    'Can explain why e2 prints 2000.0: `toString()` calls `getSalary()`, and dynamic binding picks Manager\'s version',
  ] },
  { id: 'w7', t: 'poly', title: 'Vehicle fleet', task: [
    '`Vehicle` has a private `plate` (String), a constructor, `getPlate()`, and `double dailyRate()` that returns 50.',
    'Vehicle\'s `toString()` returns `<plate> costs $<dailyRate>/day`, calling `dailyRate()`.',
    '`Car` extends Vehicle and overrides `dailyRate()` to return 70.',
    '`Truck` extends Vehicle, adds a private `loadTons` (int), and returns `100 + 20 * loadTons`.',
    'In `main`, put `new Vehicle("V-1")`, `new Car("C-7")` and `new Truck("T-3", 2)` in a `Vehicle[]` array. Print each one and the total daily rate.',
  ], out: `V-1 costs $50.0/day
C-7 costs $70.0/day
T-3 costs $140.0/day
Total per day: $260.0`, model: `public class Vehicle {
    private String plate;

    public Vehicle(String plate) {
        this.plate = plate;
    }

    public String getPlate() {
        return plate;
    }

    public double dailyRate() {
        return 50;
    }

    public String toString() {
        return plate + " costs $" + dailyRate() + "/day";
    }
}

public class Car extends Vehicle {
    public Car(String plate) {
        super(plate);
    }

    public double dailyRate() {
        return 70;
    }
}

public class Truck extends Vehicle {
    private int loadTons;

    public Truck(String plate, int loadTons) {
        super(plate);
        this.loadTons = loadTons;
    }

    public double dailyRate() {
        return 100 + 20 * loadTons;
    }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] fleet = { new Vehicle("V-1"), new Car("C-7"), new Truck("T-3", 2) };
        double total = 0;

        for (int i = 0; i < fleet.length; i++) {
            System.out.println(fleet[i]);
            total += fleet[i].dailyRate();
        }
        System.out.println("Total per day: $" + total);
    }
}`, checks: [
    'Car and Truck both use `extends Vehicle` and call `super(plate)` first',
    'Each subclass overrides `dailyRate()` with the same signature',
    'Vehicle\'s `toString()` calls `dailyRate()`, so each object prints its own rate',
    'Uses a `Vehicle[]` array and one loop for every kind of vehicle',
    'The total is 260.0',
  ] },
  { id: 'w3', t: 'abstract', title: 'Abstract Shape with a polymorphic array', task: [
    '`Shape` is an abstract class with a private `name` (String), a constructor, `getName()`, and an abstract method `double area()`.',
    '`Circle` (radius) and `Rectangle` (width, height) extend Shape. Each passes its name ("Circle" or "Rectangle") to Shape\'s constructor and implements `area()`.',
    'In `main`, put a Circle(1), a Rectangle(2, 3) and a Rectangle(4, 5) in a `Shape[]` array.',
    'Loop over the array, print `<name>: <area>` for each, then print the total area.',
  ], out: `Circle: 3.141592653589793
Rectangle: 6.0
Rectangle: 20.0
Total area: 29.141592653589793`, model: `public abstract class Shape {
    private String name;

    public Shape(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public abstract double area();
}

public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        super("Circle");
        this.radius = radius;
    }

    public double area() {
        return Math.PI * radius * radius;
    }
}

public class Rectangle extends Shape {
    private double width;
    private double height;

    public Rectangle(double width, double height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }

    public double area() {
        return width * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1), new Rectangle(2, 3), new Rectangle(4, 5) };
        double total = 0;

        for (int i = 0; i < shapes.length; i++) {
            System.out.println(shapes[i].getName() + ": " + shapes[i].area());
            total += shapes[i].area();
        }
        System.out.println("Total area: " + total);
    }
}`, checks: [
    '`Shape` is declared `abstract`',
    '`area()` is `abstract` and has no body',
    'Each subclass calls `super("…")` as its first line',
    'Each subclass implements `area()`',
    'Uses a `Shape[]` array and a loop',
    'The total is added up with `+=`',
  ] },
  { id: 'w4', t: 'abstract', title: 'Payable interface', task: [
    'Write an interface `Payable` with one method: `double getPaymentAmount()`.',
    '`Invoice` implements Payable. Fields: item (String), quantity (int), pricePerItem (double). Its payment is quantity × price.',
    '`Salary` implements Payable. Fields: employeeName (String), monthlyAmount (double). Its payment is the monthly amount.',
    'In `main`, store `new Invoice("Chairs", 4, 25.0)` and `new Salary("Maya", 1200.0)` in a `Payable[]` array, add up the payments in a loop, and print the total.',
  ], out: 'Total to pay: $1300.0', model: `public interface Payable {
    double getPaymentAmount();
}

public class Invoice implements Payable {
    private String item;
    private int quantity;
    private double pricePerItem;

    public Invoice(String item, int quantity, double pricePerItem) {
        this.item = item;
        this.quantity = quantity;
        this.pricePerItem = pricePerItem;
    }

    public double getPaymentAmount() {
        return quantity * pricePerItem;
    }
}

public class Salary implements Payable {
    private String employeeName;
    private double monthlyAmount;

    public Salary(String employeeName, double monthlyAmount) {
        this.employeeName = employeeName;
        this.monthlyAmount = monthlyAmount;
    }

    public double getPaymentAmount() {
        return monthlyAmount;
    }
}

public class Main {
    public static void main(String[] args) {
        Payable[] payments = { new Invoice("Chairs", 4, 25.0), new Salary("Maya", 1200.0) };
        double total = 0;

        for (int i = 0; i < payments.length; i++) {
            total += payments[i].getPaymentAmount();
        }
        System.out.println("Total to pay: $" + total);
    }
}`, checks: [
    '`Payable` is declared with `interface`',
    'The interface method has no body',
    'Both classes use `implements Payable`',
    'Both write `getPaymentAmount()` with the exact same signature',
    'Uses a `Payable[]` array',
    'The total comes out to 1300.0',
  ] },
  { id: 'w5', t: 'except', title: 'Average with an exception', task: [
    'Write `public static double average(int[] numbers)` that returns the average of the array.',
    'If the array is empty, throw an `IllegalArgumentException` with the message `Array is empty`.',
    'In `main`, call it with `{4, 8, 6}` and then with an empty array `{}`, both inside one `try`.',
    'Catch the exception and print `Error: ` followed by its message, then print `Done` after the try/catch.',
  ], out: `6.0
Error: Array is empty
Done`, model: `public class Main {
    public static double average(int[] numbers) {
        if (numbers.length == 0) {
            throw new IllegalArgumentException("Array is empty");
        }
        int sum = 0;
        for (int i = 0; i < numbers.length; i++) {
            sum += numbers[i];
        }
        return (double) sum / numbers.length;
    }

    public static void main(String[] args) {
        int[] a = {4, 8, 6};
        int[] b = {};

        try {
            System.out.println(average(a));
            System.out.println(average(b));
            System.out.println("Not printed");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("Done");
    }
}`, checks: [
    'The method is `static` and returns `double`',
    'Uses `throw new IllegalArgumentException("Array is empty")`',
    'Avoids integer division (a cast or a double sum)',
    'Both calls are inside the `try`',
    'The `catch` prints `e.getMessage()`',
    '"Done" prints after the try/catch',
  ] },
];

/* ---------- Presenting a project: questions graders ask about any OOP project ---------- */

export const PITCH = [
  { id: 'p1', q: 'Give a 30-second overview. What does your system do?', covers: [
    'The problem it solves, in one sentence',
    'The main classes and what each one represents',
    'What the program prints when it runs',
  ] },
  { id: 'p2', q: 'Where do you use inheritance? Point to the line.', covers: [
    'The `extends` line, with the superclass and subclass names',
    'What the subclass adds: its own fields or methods',
    'The `super(...)` call in the subclass constructor, and why it must come first',
  ] },
  { id: 'p3', q: 'Where is polymorphism in your code?', covers: [
    'A superclass-type variable holding a subclass object, like `Animal a = new Dog();`',
    'A method call that runs the subclass\'s overridden version',
    'Its name: dynamic binding, decided at runtime by the object\'s type',
  ] },
  { id: 'p4', q: 'Why are your fields private? Why are some protected?', covers: [
    'Encapsulation: other classes can\'t change the data directly',
    'Access goes through getters and setters, which can check values',
    '`protected` only where a subclass needs direct access',
  ] },
  { id: 'p5', q: 'Pick one line between two classes in your UML. What relationship is it, and where is it in the code?', covers: [
    'Its name: association, aggregation, composition or inheritance',
    'The matching code: a field, a constructor parameter or a method parameter',
    'The multiplicity on each end and what it means',
  ] },
  { id: 'p6', q: 'You overrode a method. What is different from the superclass version?', covers: [
    'Same name, same parameters, same return type',
    'Which class\'s version runs for which object',
    'If the body is the same as the parent\'s, `super.method()` could reuse it, or the override isn\'t needed',
  ] },
  { id: 'p7', q: 'What happens when the input is invalid?', covers: [
    'The check that catches it: an `if` on the value',
    'What the program does next: prints a message, returns false, or throws an exception',
    'Which data stays unchanged',
  ] },
  { id: 'p8', q: 'Walk me through how one of your totals is calculated.', covers: [
    'The loop that goes over the objects',
    'The formula for one item',
    'A check against a real number in your output',
  ] },
  { id: 'p9', q: 'Why did you use an ArrayList instead of an array (or the other way round)?', covers: [
    'Arrays have a fixed size. An ArrayList grows as you add to it.',
    'The operations you needed: add, loop, size',
    'How you would write it with the other one',
  ] },
  { id: 'p10', q: 'What does `this` do in your constructor?', covers: [
    '`this` is the current object',
    '`this.name = name` tells the field apart from the parameter (shadowing)',
    'Without it, the field is never set',
  ] },
  { id: 'p11', q: 'Why is this method (or field) static?', covers: [
    'Static members belong to the class, not to each object',
    'It can be called without creating an object',
    'A static method can\'t use `this` or instance fields',
  ] },
  { id: 'p12', q: 'How would you add a new type to your system?', covers: [
    'Create a class that `extends` the superclass',
    'Override the methods that behave differently',
    'The rest of the code works unchanged, thanks to polymorphism',
  ] },
  { id: 'p13', q: 'Your method says `throws …`. What does that mean?', covers: [
    'The exception is checked, so the compiler insists it is handled',
    '`throws` passes it to the caller instead of catching it here',
    'If nothing catches it, the program stops with a stack trace',
  ] },
  { id: 'p14', q: '"Explain this line." (The grader points at any line.)', covers: [
    'Read the line in plain words',
    'Say which object or class it acts on',
    'Say what changes or gets printed because of it',
  ] },
];

export const PITCH_CHECKLIST = [
  'The program compiles and runs from a clean start',
  'You can open any class file in a few seconds',
  'Your screenshots match what the program prints now',
  'You can draw your UML from memory, arrows and multiplicities included',
  'You can name which lecture concepts your project uses, with one line of code for each',
  'You have one design decision ready to defend, and the alternative you didn\'t pick',
  'You can explain every line in your own words, since the grader can point at any of them',
];
