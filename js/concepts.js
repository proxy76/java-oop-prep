/* concepts.js — plain explanations. fields: id,title,one,body,pts,anim,code,table,trap */
J.TOPICS = [
{ id: 'oop', name: 'OOP basics', deck: 'Course 1 · Revision', concepts: [
  { id: 'class-object', title: 'Classes, objects & references', anim: 'classObj',
    one: 'A class is a blueprint; an object is one thing built from it; a variable holds a reference (an arrow) to the object.',
    body: 'OOP groups **data** (fields) and the **operations** on that data (methods) into one type. A class describes them once; `new` creates as many objects as you want, each with its own field values.\n\nObject variables never contain the object itself, only a reference. Assigning one variable to another copies the arrow, not the object.',
    pts: ['Fields = state, methods = behaviour, constructor = initialisation', '`==` on references compares *identity* (same object?), `equals()` compares *content*', 'Objects with no references left are cleaned by the garbage collector'],
    code: `class Employee {
    private String name;          // field (state)
    private int salary;
    public Employee(String n, int s) { name = n; salary = s; }  // constructor
    public void raiseSalary(double pct) {                      // method (behaviour)
        salary = (int) Math.round((1 + pct) * salary);
    }
}
Employee e1 = new Employee("John", 100);
Employee e2 = e1;      // same object, two references`,
    trap: 'Changing the object through `e2` is visible through `e1` — they point to the same object.' },
  { id: 'encapsulation', title: 'Encapsulation & immutability', anim: 'immut',
    one: 'Hide the internal data (private fields) and expose only safe operations. Immutable objects never change after construction.',
    body: 'Encapsulation means the internal representation is hidden. Other classes use public methods, so you can later change the inside without breaking them.\n\nAn **immutable** class goes further: once built, its state never changes. `String`, wrapper classes (`Integer`…), `LocalDate` and **records** are immutable.',
    pts: ['Immutable recipe: class `final`, fields `private final`, no setters, defensive copies of mutable fields', 'Benefits: thread-safe, no defensive copying needed, always valid, easy to share/reuse', '**Records** (Java 14+): `record Planet(String name, double size) {}` generates private final fields, constructor, accessors, equals, hashCode, toString'],
    code: `public record Planet(String name, double size) {
    public Planet {                       // compact constructor: validation
        if (size <= 0) throw new IllegalArgumentException("size must be > 0");
    }
}`,
    trap: 'A `final` reference to a List does not make the list immutable — you can still call `add`. `final` freezes the variable, not the object.' },
  { id: 'access', title: 'Access modifiers (incl. protected)', anim: 'access',
    one: 'private < (default) package < protected < public — they decide who may see a class member.',
    body: '**protected** is the one asked most often: a protected member is visible in the **same package** and in **subclasses**, even if the subclass is in another package (there it is reached through inheritance, i.e. on `this`/subclass objects).\n\nUse `private` for fields, `public` for the API, and `protected` for hooks meant for subclasses (e.g. `doGet` in a servlet, `connection` in a base DAO).',
    table: { head: ['Modifier', 'Class', 'Package', 'Subclass', 'World'], rows: [['private', '✓', '✗', '✗', '✗'], ['(none)', '✓', '✓', '✗', '✗'], ['protected', '✓', '✓', '✓', '✗'], ['public', '✓', '✓', '✓', '✓']] },
    code: `package dao;
public class CoreJDBCDao {
    protected Connection connection;      // visible to subclasses
}
package dao.impl;
public class JDBCAddressDaoImpl extends CoreJDBCDao {
    void findAll() { connection.prepareStatement("..."); }  // OK: inherited
}`,
    trap: 'Top-level classes can only be `public` or package-private. When overriding you may widen access (protected → public) but never narrow it.' },
  { id: 'static-final', title: 'static and final', anim: 'staticA',
    one: '`static` = belongs to the class (one shared copy). `final` = cannot change: final variable (assigned once), final method (no override), final class (no subclass).',
    body: 'A static field is shared by all objects; a static method is called on the class (`Math.max`) and has no `this`, so it cannot use instance fields directly.\n\n`final` has three meanings depending on where you put it. Constants are usually `public static final` with UPPER_CASE names.',
    pts: ['final variable / parameter: assigned exactly once', 'final method: cannot be overridden', 'final class: cannot be extended (String, wrappers)', 'static final = constant; static block runs once when the class loads'],
    code: `public class Counter {
    private static int count = 0;      // shared
    private final int id;              // per object, set once
    public static final int MAX = 100; // constant
    public Counter() { id = ++count; }
}`,
    trap: 'A static method cannot be overridden — a static method with the same signature in a subclass only **hides** it.' },
  { id: 'relations', title: 'Relationships between classes', anim: 'relations',
    one: 'Dependency (uses-a), association (knows-a), aggregation & composition (has-a), generalization (is-a).',
    body: 'A program is a set of objects with different responsibilities that send messages to each other. To send a message, an object must know the other one — that is a relationship.\n\nTest for aggregation vs composition: can the part move to another whole? Student → other Group: aggregation. Head → other Body: composition.',
    pts: ['Dependency: B appears as parameter, local variable or return type in A', 'Association: A has a field of type B (multiplicity 1, *, 0..1)', 'Composition: the part\'s lifetime depends on the whole', 'In code, association/aggregation/composition often look the same — it\'s a design distinction'],
    code: `public class Person {
    private Address address;    // association (1)
    private List<Account> accounts; // association (*)
}
public class Order {
    private LineItem[] lineItems;   // composition: items belong to this order
}` },
  { id: 'inheritance', title: 'Inheritance & constructor chaining', anim: 'ctorChain',
    one: 'A subclass `extends` one superclass, inheriting its non-private members and adding or overriding behaviour.',
    body: 'Inheritance is a form of code reuse (the other is composition). Java allows only **single** class inheritance; every class ultimately extends `Object`.\n\nConstructors are not inherited. Each constructor first calls `super(...)` (explicitly or implicitly) — or `this(...)` to reuse another constructor of the same class. Only one of them, and it must be the first statement.',
    pts: ['Private fields exist in the subclass object but are reached via getters/setters', 'A field with the same name in the subclass **shadows** the inherited one (`super.salary`)', 'Liskov substitution: a subclass object must work anywhere the superclass is expected', 'Open–Closed principle: extend with subclasses instead of modifying tested code'],
    code: `public class Employee extends Person {
    private int salary;
    public Employee(String name, int salary) {
        super(name);          // must be first
        this.salary = salary;
    }
}`,
    trap: 'If the superclass has no no-arg constructor, every subclass constructor must call `super(args)` explicitly — otherwise it does not compile.' },
  { id: 'polymorphism', title: 'Polymorphism, overriding & overloading', anim: 'dispatch',
    one: 'The method that runs is chosen by the real object at run time (overriding), not by the variable\'s type.',
    body: '**Dynamic polymorphism**: `Employee e = new Manager(); e.raise();` runs Manager\'s version. This lets you add new subclasses without changing the code that uses the superclass.\n\n**Overloading** is different: same method name, different parameter lists, chosen by the compiler.',
    pts: ['Overriding rules: same signature; same or **covariant** (subtype) return type; access can widen, not narrow; may throw fewer/narrower checked exceptions', 'Use `@Override` so the compiler checks you really override', 'Static, private and final methods are not overridden'],
    code: `Object o = new Person("John");
System.out.println(o);   // calls Person.toString() — dynamic binding

void print(int x) {}     // overloads
void print(String s) {}` },
  { id: 'abstract', title: 'Abstract classes', anim: 'ifaceVsAbs',
    one: 'A class that cannot be instantiated and may contain abstract methods (no body) for subclasses to implement.',
    body: 'An abstract class gives a partial implementation: shared fields and code, plus abstract "holes". A concrete subclass must implement all abstract methods.\n\nYou cannot call `new` on it, but you can use it as a reference type: `Account a = new DebitAccount(...)`.',
    pts: ['Any class with an abstract method must be declared abstract', 'Can have constructors (called via super), fields, concrete methods', 'Abstract class = what a thing **is**; interface = what it **can do**'],
    code: `abstract class Account {
    private double amount;
    public abstract boolean withdraw(double sum);   // no body
    public void deposit(double sum) { amount += sum; }
}
class DebitAccount extends Account {
    public boolean withdraw(double sum) { /* rules */ return true; }
}` },
  { id: 'wrappers', title: 'Wrapper classes, boxing & conversions', anim: 'boxing',
    one: 'Each primitive has an immutable wrapper object; Java converts between them automatically (autoboxing / unboxing).',
    body: 'Primitives: `byte short int long float double char boolean`. Wrappers: `Byte Short Integer Long Float Double Character Boolean`. Collections and generics only work with objects, so `List<Integer>`.\n\nConversions: widening (int → long → double) is automatic; narrowing needs a cast `(int) 3.9` → 3. Parse strings with `Integer.parseInt("42")` (NumberFormatException if invalid).',
    pts: ['Compare wrappers with `equals`, not `==`', 'Unboxing `null` → NullPointerException', '`Integer.valueOf` is a static factory and caches −128…127'] },
  { id: 'cohesion', title: 'Coupling & cohesion, SOLID', anim: 'coupling',
    one: 'Aim for HIGH cohesion (one clear job per class) and LOW coupling (few, simple dependencies).',
    body: 'These are the two main quality measures of a design. High cohesion = a class has a single reason to change (e.g. `String`). Low coupling = changing one class rarely forces changes in others. Most design patterns exist to raise cohesion and lower coupling.',
    table: { head: ['SOLID', 'Meaning'], rows: [['S — Single Responsibility', 'one reason to change'], ['O — Open/Closed', 'open for extension, closed for modification'], ['L — Liskov Substitution', 'subtypes usable wherever the supertype is'], ['I — Interface Segregation', 'many small interfaces, not one fat one'], ['D — Dependency Inversion', 'depend on abstractions, not concrete classes']] } },
  { id: 'sealed', title: 'Sealed classes', anim: 'sealed',
    one: 'A sealed class names exactly which classes may extend it (`permits`).',
    body: 'Before, a class was either open to everyone or `final`. Sealed classes give the middle ground: strong control of the hierarchy and safe, exhaustive pattern matching.',
    code: `public sealed class Shape permits Circle, Rectangle { }
public final class Circle extends Shape { }
public non-sealed class Rectangle extends Shape { }` }
]},
{ id: 'iface', name: 'Interfaces', deck: 'Course 2 · Interfaces', concepts: [
  { id: 'interfaces', title: 'Interfaces vs abstract classes', anim: 'ifaceVsAbs',
    one: 'An interface is a contract — a list of methods a class promises to provide. A class can implement many.',
    body: 'Problem from the course: one sort method for Employees, BankAccounts and UrgentOrders, which share no superclass. Solution: they all implement `Comparable`, and `sort(Comparable[] a)` works for all.\n\nInterfaces solve "multiple inheritance" of type in Java. Interfaces can extend several other interfaces.',
    table: { head: ['', 'Abstract class', 'Interface'], rows: [['Instances', 'no', 'no'], ['Fields', 'any instance fields', 'only public static final constants'], ['Constructors', 'yes', 'no'], ['Methods', 'abstract + concrete, any access', 'public abstract by default + default, static, private'], ['Inheritance', 'extend ONE', 'implement MANY'], ['Meaning', 'what it IS', 'what it CAN DO']] },
    pts: ['Marker interface: no methods, just tags a class (`Serializable`, `Cloneable`)', 'Functional interface: exactly one abstract method (`Runnable`, `Comparator`) → lambdas'] },
  { id: 'comparable', title: 'Comparable & Comparator', anim: 'compare',
    one: 'Comparable = the class\'s own natural order (compareTo). Comparator = an external order you can swap (compare).',
    body: '`int compareTo(T o)` returns negative if `this` comes before `o`, 0 if equal, positive if after — not necessarily -1/1. Used by `Arrays.sort`, `Collections.sort`, `TreeSet`, `TreeMap`.\n\nThe order must be consistent: antisymmetric, reflexive, transitive. Compare the most important field first, then the next if equal (year → month → day).',
    code: `class Employee implements Comparable<Employee> {
    public int compareTo(Employee other) {
        return Integer.compare(salary, other.salary);
    }
}
emps.sort(Comparator.comparing(Employee::getName).reversed());`,
    trap: 'Implement `java.lang.Comparable<T>` — don\'t write your own Comparable interface. With the raw `Comparable` you get `compareTo(Object)` and need a cast.' },
  { id: 'default-methods', title: 'Default & static methods in interfaces', anim: 'diamond',
    one: 'Default methods have a body in the interface, so existing implementing classes don\'t break when the interface grows (Java 8).',
    body: 'A **default** method is inherited by every implementing class, which may override it. A **static** interface method belongs to the interface only: call it as `MyInterface.helper()` — it is not inherited and cannot be called through an object.\n\nIf a class inherits the same default method from two interfaces, it must override it (diamond problem). Same for an interface extending both.',
    code: `public interface MyInterface {
    void method();                          // abstract
    default void defMethod() {              // has a body
        System.out.println("Default method");
        staticMethod();
    }
    static void staticMethod() { System.out.println("Static"); }
}
obj.defMethod();             // OK
MyInterface.staticMethod();  // OK
obj.staticMethod();          // compile error`,
    trap: 'Default methods can\'t override `equals`, `hashCode` or `toString` from Object, and a superclass method always wins over a default method.' }
]},
{ id: 'enum', name: 'Enumerations', deck: 'Course 3 · Enumerations', concepts: [
  { id: 'enums', title: 'Enums', anim: 'enumA',
    one: 'A type with a fixed set of named constant objects — type-safe replacement for "magic numbers".',
    body: 'Motivation: `if (ram != 2 && ram != 4 && ram != 8)` checks happen at run time and int constants print as numbers. With `enum Ram {TWO, FOUR, EIGHT}` the compiler rejects anything else.\n\nEnums are classes: they can have fields, constructors (always private), methods, and implement interfaces. They implicitly extend `java.lang.Enum`, so they can\'t extend anything else.',
    code: `public enum Currency {
    RON(4.56), DOLLAR(1.4), EURO(1);
    private double rateEuro;
    Currency(double r) { rateEuro = r; }        // private constructor
    public double getRateEuro() { return rateEuro; }
}
for (Currency c : Currency.values()) System.out.println(c.name());
Currency.valueOf("DOLLAR").ordinal();   // 1`,
    pts: ['Compare with `==`, use in `switch`', '`values()`, `valueOf()`, `name()`, `ordinal()`, `compareTo()` (by ordinal)', 'Cannot be instantiated with new, cannot be cloned'] }
]},
{ id: 'nested', name: 'Nested classes & lambdas', deck: 'Course 5 · Nested classes, lambdas', concepts: [
  { id: 'nested-kinds', title: 'The four kinds of nested classes', anim: 'nested',
    one: 'Static nested, inner (member), local, anonymous.',
    body: 'Nested classes are used for helper classes that nobody else should see, and to give a class access to another class\'s private parts.',
    table: { head: ['Kind', 'Declared', 'Outer object?', 'Create with'], rows: [['static nested', 'class body, `static`', 'no', '`new Outer.Nested()`'], ['inner (member)', 'class body', 'yes (`Outer.this`)', '`outer.new Inner()`'], ['local', 'inside a method/block', 'yes if in instance method', '`new Local()` in that block'], ['anonymous', 'inside an expression', 'yes if in instance context', '`new Iface() { … }`']] },
    code: `public class BST {
    private Node root;
    private static class Node {   // static nested: hides implementation
        int val; Node left, right;
        Node(int v) { val = v; }
    }
}` },
  { id: 'inner', title: 'Inner classes access the outer object', anim: 'innerRef',
    one: 'An inner object secretly keeps a reference to the outer object that created it, so it can use its private fields.',
    body: 'Typical use: an Iterator over a collection\'s private nodes, a listener that changes the outer object, a Builder. Inner classes can also be private, hiding them even from the package.\n\nLocal and anonymous classes can additionally use local variables of the enclosing method — but only if they are **final or effectively final** (never reassigned), because the class gets a copy of the value.',
    code: `public class LinkedList implements Iterable<Integer> {
    private Node first;
    public Iterator<Integer> iterator() { return new ListIterator(); }
    private class ListIterator implements Iterator<Integer> {
        private Node current = first;          // outer's private field
        public boolean hasNext() { return current != null; }
        public Integer next() { int v = current.value; current = current.next; return v; }
    }
}` },
  { id: 'anonymous', title: 'Anonymous classes', anim: 'lambda',
    one: 'A class without a name, declared and instantiated in one expression: `new SuperType(args) { body }`.',
    body: 'Use it when you need **one** object of a small class, e.g. a callback. `SuperType` can be an interface (the class implements it) or a class (the class extends it, constructor args are passed to the super constructor).\n\nAn anonymous class cannot declare a constructor (it has no name), cannot implement two interfaces, and is created once at that spot.',
    code: `ActionListener adder = new ActionListener() {
    public void actionPerformed(ActionEvent e) {
        balance += balance * rate / 100;
    }
};
Thread t = new Thread() {          // extends Thread
    public void run() { System.out.println("hi"); }
};` },
  { id: 'lambdas', title: 'Lambdas & method references', anim: 'lambda',
    one: 'A lambda is a short way to implement a functional interface (one abstract method): `(params) -> body`.',
    body: 'Lambdas replace anonymous classes when the interface is functional. Parameter types are usually inferred. Unlike anonymous classes, `this` inside a lambda refers to the enclosing object.',
    table: { head: ['Method reference', 'Equivalent lambda'], rows: [['`Product::compareByPrice` (static)', '`(a, b) -> Product.compareByPrice(a, b)`'], ['`System.out::println` (object)', '`x -> System.out.println(x)`'], ['`String::length` (arbitrary object)', '`s -> s.length()`'], ['`ArrayList::new` (constructor)', '`() -> new ArrayList<>()`']] },
    code: `Arrays.sort(roster, (a, b) -> a.getPrice() - b.getPrice());
Runnable r = () -> System.out.println("run");
Predicate<Product> cheap = p -> p.getPrice() < 50;` }
]},
{ id: 'exc', name: 'Exceptions', deck: 'Course 4 · Exceptions', concepts: [
  { id: 'propagation', title: 'Call stack & exception propagation', anim: 'stack',
    one: 'An uncaught exception climbs down the call stack, popping frames, until some method catches it — or the thread dies.',
    body: 'Each thread has its own call stack; each method call is a frame. When an exception is thrown, the current method stops immediately (it does not return normally). The JVM looks for a matching catch in that method, then its caller, and so on.\n\nThe printed **stack trace** is the list of frames that were active, from the throwing method down to `main`.',
    pts: ['`throw new X(...)` throws; `throws X` in the header declares', 'Once thrown, the rest of the try block is skipped', 'Catch only what you can handle; otherwise let it propagate'] },
  { id: 'checked', title: 'Checked vs unchecked exceptions', anim: 'excTree',
    one: 'Checked must be caught or declared (compiler enforces). Unchecked (RuntimeException, Error) need not be.',
    body: '**Checked** (subclasses of `Exception` except `RuntimeException`): problems outside your control — missing file (IOException, FileNotFoundException), DB errors (SQLException), InterruptedException. The compiler forces *catch or declare*.\n\n**Unchecked**: `RuntimeException` and subclasses — programming bugs (NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException, ClassCastException, IllegalArgumentException, NumberFormatException) — and `Error` (OutOfMemoryError, StackOverflowError) which you shouldn\'t catch.',
    code: `public void read(String f) throws IOException {   // declare (propagate)
    InputStream in = new FileInputStream(f);
}
try { read("a.txt"); }
catch (FileNotFoundException e) { … }   // specific first
catch (IOException e) { … }             // then general`,
    trap: 'A catch for a superclass placed before a catch for its subclass makes the second one unreachable → compile error.' },
  { id: 'try-catch', title: 'try / catch / finally, try-with-resources', anim: 'tcf',
    one: 'try = risky code; catch = handle a type of exception; finally = always runs (cleanup).',
    body: 'Several catch blocks are allowed (specific first), or multi-catch `catch (ParseException | IOException e)`. `finally` runs whether or not an exception occurred, even after `return`.\n\n**try-with-resources** declares resources in parentheses; they must implement `AutoCloseable` and are closed automatically, in reverse order.',
    code: `try (FileOutputStream fos = new FileOutputStream(name, true);
     PrintWriter pw = new PrintWriter(fos)) {
    pw.println(this);
} catch (IOException e) {
    e.printStackTrace();
}   // fos and pw are closed automatically` },
  { id: 'custom-exc', title: 'Custom exceptions, chaining, assertions',
    one: 'Create your own exception by extending Exception (checked) or RuntimeException (unchecked).',
    body: 'Good messages include context. **Chaining** wraps a low-level cause in a high-level exception without losing it: `throw new ServiceException("Error processing file", e)`.\n\nThe only way to stop a constructor from creating an object is to throw an exception. **Assertions** (`assert x > 0 : "msg"`) check internal assumptions during development; they are disabled by default (enable with `-ea`), so never use them to validate user input.',
    code: `class FileFormatException extends IOException {
    public FileFormatException(String msg) { super(msg); }
}`,
    pts: ['Don\'t use exceptions for normal control flow', 'Document thrown exceptions with @throws', 'AssertionError is an Error'] }
]},
{ id: 'gen', name: 'Generics', deck: 'Course 6 · Generics', concepts: [
  { id: 'generics', title: 'Why generics? Generic classes', anim: 'genBox',
    one: 'Type parameters make classes and methods work with any type while keeping compile-time type safety and removing casts.',
    body: 'Before Java 5, collections stored `Object`: you had to cast when reading, and wrong types were discovered only at run time (ClassCastException). With `ArrayList<String>` the compiler checks every `add` and `get` returns String.\n\nA generic class declares type variables after its name: `class Pair<T, U>`. Naming: E element, K key, V value, T type, N number.',
    code: `public class Box<T> {
    private T t;
    public void add(T t) { this.t = t; }
    public T get() { return t; }
}
Box<Integer> b = new Box<>();   // diamond operator (Java 7)
b.add(10);
Integer i = b.get();            // no cast` },
  { id: 'generic-methods', title: 'Generic methods & bounded types',
    one: 'A method can have its own type parameter, written before the return type: `public static <T> T getMiddle(T[] a)`.',
    body: 'The compiler usually **infers** T from the arguments, so `ArrayAlg.getMiddle(names)` is enough (`ArrayAlg.<String>getMiddle(names)` is the explicit form).\n\nA **bound** restricts T: `<T extends Comparable<T>>` means T must implement Comparable, so you can call `compareTo`. Here `extends` means "extends or implements". Several bounds: `<T extends Number & Comparable<T>>` (class first).',
    code: `public static <T extends Comparable<T>> T min(T[] a) {
    T smallest = a[0];
    for (T x : a) if (x.compareTo(smallest) < 0) smallest = x;
    return smallest;
}` },
  { id: 'wildcards', title: 'Wildcards & PECS', anim: 'pecs',
    one: '`?` = unknown type. `? extends T` = T or a subtype (read). `? super T` = T or a supertype (write).',
    body: '`List<Integer>` is **not** a subtype of `List<Number>` (generics are invariant), even though Integer is a Number. Wildcards add flexibility in method parameters.\n\n`List<?>` accepts a list of anything, but you can only read `Object`s and add nothing (except null). That\'s different from a raw `List`, which turns off all checks.',
    pts: ['PECS: **P**roducer **E**xtends, **C**onsumer **S**uper', 'Wildcards are used for parameters, fields, return types — not in `new Box<?>()`, not in class headers, not as supertype', 'Arrays are covariant (`Employee[]` is an `Object[]`) → ArrayStoreException risk; generics avoid that'],
    code: `static double sum(List<? extends Number> nums) { … }      // reads
static void addInts(List<? super Integer> list) { list.add(42); }
static <T> void copy(List<? super T> dst, List<? extends T> src) {
    for (T e : src) dst.add(e);
}` },
  { id: 'erasure', title: 'Type erasure & restrictions', anim: 'erasure',
    one: 'Generic types exist only at compile time; the compiler replaces T with Object (or its bound) and inserts casts.',
    body: 'Erasure keeps compatibility with old bytecode. The JVM knows only raw types, so `Pair<String>` and `Pair<Employee>` share the same class at run time.',
    pts: ['No primitive type arguments: `Pair<double>` ✗ → `Pair<Double>`', '`instanceof Pair<String>` ✗ (only `instanceof Pair` / `Pair<?>`)', '`new T()` ✗ and `new T[10]` ✗', 'No type variables in static fields/methods of a generic class', 'Methods whose erasures are the same cannot be overloaded'] }
]},
{ id: 'coll', name: 'Collections', deck: 'Course 7 · Collections', concepts: [
  { id: 'coll-overview', title: 'The Collections Framework', anim: 'collHier',
    one: 'Interfaces (Collection, List, Set, Queue, Map) + implementations (ArrayList, HashSet, HashMap…) + algorithms (Collections.sort…).',
    body: 'Declare variables with the **interface** type and pick the implementation once: `List<String> l = new ArrayList<>();`. Then you can switch implementation without changing other code.\n\n`Collection<E>` methods: `add`, `remove`, `contains`, `size`, `isEmpty`, `iterator`, `addAll`, `removeAll`, `retainAll`, `containsAll`, `clear`, `toArray`.',
    table: { head: ['Need', 'Use'], rows: [['ordered by index, duplicates ok', 'ArrayList (LinkedList)'], ['no duplicates, fast', 'HashSet'], ['no duplicates, insertion order', 'LinkedHashSet'], ['no duplicates, sorted', 'TreeSet'], ['key → value', 'HashMap / LinkedHashMap / TreeMap'], ['FIFO / stack', 'ArrayDeque, LinkedList, PriorityQueue']] } },
  { id: 'lists', title: 'List: ArrayList vs LinkedList', anim: 'listInsert',
    one: 'List = ordered, indexed, allows duplicates. ArrayList is backed by an array; LinkedList by doubly linked nodes.',
    body: '"Ordered" means each element has a position, not that it is sorted. List adds positional methods to Collection.\n\n**When to use LinkedList**: many insertions/removals at the beginning/end or through an iterator, queue/deque behaviour. **ArrayList**: frequent `get(i)` — the default choice.',
    table: { head: ['', 'ArrayList', 'LinkedList'], rows: [['get(i)', 'O(1) fast', 'O(n) walks'], ['add at end', 'O(1) amortised', 'O(1)'], ['add/remove at start/middle', 'O(n) shift', 'O(1) relink (once there)'], ['extra methods', 'ensureCapacity, trimToSize', 'addFirst/Last, getFirst/Last, removeFirst/Last (Deque, Queue)']] },
    code: `List<String> l = new LinkedList<>();
l.add("a"); l.add(0, "b");      // [b, a]
l.get(1); l.set(1, "c"); l.remove(0);
l.indexOf("c"); l.subList(0, 1); l.listIterator();
LinkedList<String> ll = new LinkedList<>();
ll.addFirst("x"); ll.removeLast();` },
  { id: 'iterator', title: 'Iterator & ListIterator', anim: 'iterator',
    one: 'An iterator walks a collection without exposing how it is stored: `hasNext()`, `next()`, `remove()`.',
    body: 'Every Collection has `iterator()`. The for-each loop uses it behind the scenes. `iterator.remove()` is the only safe way to remove while iterating — modifying the collection otherwise throws `ConcurrentModificationException`.\n\n`ListIterator` (for lists) also goes backwards (`hasPrevious`, `previous`), and has `add` and `set`.',
    code: `Iterator<Item> it = coll.iterator();
while (it.hasNext()) {
    Item x = it.next();
    if (shouldRemove(x)) it.remove();   // safe removal
}` },
  { id: 'hashing', title: 'Hash tables, equals & hashCode', anim: 'hash',
    one: 'A hash table puts each element in a bucket chosen by its hashCode; equals decides if two elements are the same.',
    body: 'Structure: an array of buckets; `hashCode()` → bucket index; collisions are kept in the same bucket. Add / remove / contains are **O(1)** on average. HashSet, HashMap, LinkedHashSet/Map and the old synchronized Hashtable use it.\n\nFor your own classes in a HashSet / as HashMap keys you **must override both** `equals` and `hashCode`, based on the same (ideally unchanging) fields.',
    code: `@Override public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Order)) return false;   // also handles null
    return orderId.equals(((Order) o).orderId);
}
@Override public int hashCode() { return Objects.hash(orderId); }`,
    pts: ['equal objects ⇒ equal hash codes (not the other way round)', '`x.equals(null)` is false; objects of different classes are not equal', 'Changing a field used in hashCode while the object is in a HashSet "loses" it'] },
  { id: 'sets', title: 'Set: HashSet vs TreeSet', anim: 'tree',
    one: 'Set = no duplicates. HashSet: fastest, no order. LinkedHashSet: insertion order. TreeSet: sorted.',
    body: 'Adding a duplicate is silently ignored — `add` returns false. HashSet detects duplicates with hashCode + equals; **TreeSet** with `compareTo` / `compare` (red-black tree, O(log n)), so its elements must be Comparable or you pass a Comparator to its constructor.',
    code: `List<Order> list = new LinkedList<>(List.of(o1, o2, o1copy));
Set<Order> unique = new HashSet<>(list);       // duplicates removed (equals/hashCode)
Set<Order> sorted = new TreeSet<>(unique);     // sorted (compareTo)
Set<String> byLen = new TreeSet<>(Comparator.comparing(String::length));`,
    trap: 'Putting objects without Comparable into a TreeSet (and no Comparator) compiles but throws ClassCastException at run time.' },
  { id: 'maps', title: 'Map: HashMap, TreeMap, LinkedHashMap', anim: 'map',
    one: 'A Map stores key → value pairs; keys are unique. It is not a Collection.',
    body: 'Methods: `put` (replaces the value of an existing key, returns old value), `get` (null if absent), `remove`, `containsKey`, `containsValue`, `size`, `getOrDefault`, `keySet()`, `values()`, `entrySet()`.\n\nHashMap — hash table, no order. TreeMap — sorted by keys (SortedMap). LinkedHashMap — insertion order. Hashtable — old, synchronized, no null keys.',
    code: `Map<String, Integer> freq = new HashMap<>();
for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
for (Map.Entry<String, Integer> e : freq.entrySet())
    System.out.println(e.getKey() + " -> " + e.getValue());
Map<String, Integer> sorted = new TreeMap<>(freq);` },
  { id: 'queues', title: 'Queue, Deque, Stack', anim: 'deque',
    one: 'Queue = FIFO; Deque = both ends (also a stack); PriorityQueue = smallest first.',
    body: 'Queue has two method families: `add / remove / element` throw an exception when they fail; `offer / poll / peek` return false / null. Deque adds `addFirst/offerFirst/pollLast…` and stack methods `push / pop / peek`.',
    code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(4); stack.push(5);
int top = stack.pop();         // 5 (LIFO)
Queue<String> q = new LinkedList<>();
q.offer("a"); q.offer("b");
q.poll();                      // "a" (FIFO)` }
]},
{ id: 'conc', name: 'Concurrency', deck: 'Courses 8 & 13 · Concurrency', concepts: [
  { id: 'conc-basics', title: 'Concurrency basics', anim: 'concPar',
    one: 'Multiple threads of execution make progress in the same program at the same time; they share the same memory.',
    body: 'A **thread** is an independent sequential path of execution in a program. **Processes** each have their own memory; **threads** of one process share the heap, so they are lighter and communicate easily — but must synchronize.\n\nConcurrent = conceptually simultaneous; parallel = physically simultaneous on different cores.',
    pts: ['Key problems: race conditions, visibility, deadlock, starvation, livelock', 'Tools: synchronized, wait/notify, volatile, atomic variables, Lock/Condition, executors, concurrent collections', 'The scheduler decides who runs — never rely on the order'] },
  { id: 'threads', title: 'Creating threads; user vs daemon', anim: 'daemon',
    one: 'Extend Thread and override run(), or implement Runnable and pass it to a Thread. Start with start().',
    body: 'Implementing **Runnable** (often a lambda) is preferred: it separates the task from the thread and leaves your class free to extend something else.\n\nThe JVM keeps running while any **user** thread is alive; **daemon** threads (set with `setDaemon(true)` before start) are killed when the last user thread ends.',
    code: `class CounterThread extends Thread {
    public void run() { for (int i = 0; i < 3; i++) System.out.println(getName() + " " + i); }
}
new CounterThread().start();

Runnable r = () -> System.out.println(Thread.currentThread().getName());
Thread t = new Thread(r, "C1");
t.start();
t.join();     // wait for t to finish`,
    pts: ['`sleep(ms)` and `join()` throw InterruptedException (checked)', 'Stop a thread with a flag or `interrupt()` + `isInterrupted()` — `stop()` is deprecated', 'Priorities 1–10 (default 5) are only hints'],
    trap: 'Calling `run()` directly runs the code in the current thread — no new thread is created.' },
  { id: 'lifecycle', title: 'Thread life cycle', anim: 'lifecycle',
    one: 'NEW → RUNNABLE → (BLOCKED / WAITING / TIMED_WAITING) → TERMINATED.',
    body: 'BLOCKED = waiting to get a monitor lock. WAITING = `wait()`, `join()` without timeout. TIMED_WAITING = `sleep(ms)`, `wait(ms)`, `join(ms)`. A terminated thread cannot be restarted.' },
  { id: 'sync', title: 'Race conditions & synchronized (object/class locks)', anim: 'race',
    one: 'When threads write shared data, interleaving can corrupt it. synchronized lets only one thread at a time into a critical section.',
    body: '`i++` is read-modify-write, not atomic. A **critical section** is code that at most one thread should run at a time.\n\nEvery object has an **implicit lock (monitor)**. A `synchronized` instance method locks `this`; a `static synchronized` method locks the **class** object; a `synchronized(obj) {}` block locks `obj` (finer control, less waiting).',
    code: `public class Account {
    private int amount;
    public synchronized void deposit(int s)  { amount += s; }
    public synchronized void withdraw(int s) { amount -= s; }
}
synchronized (account) { account.update(); }   // block`,
    pts: ['While T1 is in any synchronized method of an object, other threads can\'t enter any synchronized method of the **same** object', 'Object locks and class locks are independent', 'Locks are reentrant: a thread holding a lock can call another synchronized method of the same object'] },
  { id: 'monitor', title: 'Implicit object locks (monitors)', anim: 'monitor',
    one: 'Each Java object has one monitor lock; synchronized code must own it; others block until it\'s released.',
    body: 'Over-using synchronized turns a multithreaded program into a single-threaded one — keep critical sections small (synchronized blocks).' },
  { id: 'wait-notify', title: 'wait / notify & producer–consumer', anim: 'prodCons',
    one: 'wait() releases the lock and sleeps until notify()/notifyAll(); used so threads can wait for a condition.',
    body: 'Producer–consumer: producers add to a bounded buffer, consumers remove. When full, producers wait; when empty, consumers wait. After changing the buffer, a thread notifies the others.\n\nAlways wait in a **while** loop (re-check the condition after waking). `wait`, `notify`, `notifyAll` must be called while holding the object\'s lock.',
    code: `class Runway {
    private final Queue<Flight> q = new LinkedList<>();
    private final int capacity = 5;
    public synchronized void add(Flight f) throws InterruptedException {
        while (q.size() == capacity) wait();
        q.add(f);
        notifyAll();
    }
    public synchronized Flight remove() throws InterruptedException {
        while (q.isEmpty()) wait();
        Flight f = q.poll();
        notifyAll();
        return f;
    }
}` },
  { id: 'locks', title: 'Explicit locks & conditions', anim: 'locks',
    one: 'Lock/ReentrantLock + Condition replace synchronized + wait/notify, with more control and several wait-sets.',
    body: '`lock()` / `unlock()` (always in `finally`), `tryLock()`, `lockInterruptibly()`, fair mode `new ReentrantLock(true)`. `lock.newCondition()` creates a Condition: `await()` (like wait), `signal()` / `signalAll()` (like notify).',
    code: `class Store {
    private final Queue<Order> store = new LinkedList<>();
    private final int capacity = 5;
    private final Lock lock = new ReentrantLock();
    private final Condition notFull = lock.newCondition();
    private final Condition notEmpty = lock.newCondition();

    public void addOrder(Order o) throws InterruptedException {
        lock.lock();
        try {
            while (store.size() == capacity) notFull.await();
            store.add(o);
            notEmpty.signal();
        } finally { lock.unlock(); }
    }
    public Order removeOrder() throws InterruptedException {
        lock.lock();
        try {
            while (store.isEmpty()) notEmpty.await();
            Order o = store.poll();
            notFull.signal();
            return o;
        } finally { lock.unlock(); }
    }
}` },
  { id: 'deadlock', title: 'Deadlock, volatile, atomic, thread safety', anim: 'deadlock',
    one: 'Deadlock = threads wait for each other forever. volatile = visibility. Atomic classes = lock-free atomic updates.',
    body: '`volatile` makes reads/writes go to main memory so other threads see them — enough for a "stop" flag written by one thread, **not** for `count++`.\n\n`AtomicInteger.incrementAndGet()`, `getAndIncrement()`, `compareAndSet()` are atomic and usually faster than synchronized.',
    pts: ['Thread-safety levels: immutable, unconditionally thread-safe, conditionally thread-safe, not thread-safe, thread-hostile', 'Avoid deadlock: acquire locks in a fixed global order, keep critical sections small, use tryLock with timeout'] },
  { id: 'executors', title: 'Executors, thread pools, Future', anim: 'pool',
    one: 'An ExecutorService runs submitted tasks on a pool of reusable worker threads.',
    body: '`Executors.newFixedThreadPool(n)`, `newSingleThreadExecutor()` (tasks in order), `newCachedThreadPool()`. `execute(Runnable)`; `submit(Callable)` returns a `Future` whose `get()` waits for the result. `invokeAll` / `invokeAny` for collections of tasks. Always `shutdown()`; `awaitTermination` to wait.',
    code: `ExecutorService ex = Executors.newFixedThreadPool(5);
Future<Integer> f = ex.submit(() -> 3 + 5);   // Callable
System.out.println(f.get());                   // 8
ex.shutdown();` },
  { id: 'conc-coll', title: 'Concurrent collections & CyclicBarrier', anim: 'barrier',
    one: 'Thread-safe collections (BlockingQueue, ConcurrentHashMap, CopyOnWriteArrayList) and coordination tools.',
    body: '**BlockingQueue** (`ArrayBlockingQueue`, `LinkedBlockingQueue`): `put` waits when full, `take` waits when empty — producer–consumer in two lines. `Collections.synchronizedList(...)` wraps old collections (iterate inside `synchronized(list)`).\n\n**CyclicBarrier(n)**: n threads wait at `await()` until all arrive, then continue; reusable.' }
]},
{ id: 'ser', name: 'Serialization', deck: 'Course 10 · Serialization', concepts: [
  { id: 'serialization', title: 'Serialization & transient', anim: 'serial',
    one: 'Converting an object\'s state to bytes (ObjectOutputStream.writeObject) and back (ObjectInputStream.readObject).',
    body: 'Used to save objects to files or send them over a network. The class must implement `java.io.Serializable` (a marker interface). Strings and wrappers already do.\n\nSerialized: class info + values of non-static, non-transient fields, recursively for referenced objects (each object once, cycles allowed). Deserialize in the same order, and cast.',
    code: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("p.dat"))) {
    out.writeObject(person);
}
try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("p.dat"))) {
    Person p = (Person) in.readObject();   // ClassNotFoundException is checked
}`,
    pts: ['`transient` fields are skipped → default value after reading', '`static final long serialVersionUID` = version check', 'Custom: `private void writeObject(ObjectOutputStream)` / `readObject` — call `defaultWriteObject()` first', 'Externalizable: you write everything; needs a public no-arg constructor', 'Downsides: security holes, constructors skipped, fragile versions → JSON/XML often preferred'] },
  { id: 'ser-inherit', title: 'Serialization and inheritance', anim: 'serialInh',
    one: 'Serializable superclasses are restored from bytes; for a non-serializable superclass, its no-arg constructor runs instead.',
    body: 'If all superclasses are serializable, the object comes back exactly as it was (no constructors used). Otherwise, from the first non-serializable superclass upward, constructors run normally — so those fields are reinitialised, not restored.' }
]},
{ id: 'fp', name: 'Functional programming', deck: 'Course 9 · Functional programming', concepts: [
  { id: 'fp-basics', title: 'Functional programming principles', anim: 'pure',
    one: 'Treat computation as evaluating functions: pure functions, immutable data, functions as values.',
    body: 'Imperative code changes mutable variables step by step (close to the machine). FP focuses on functions that can be passed, returned and composed, and minimises state changes.\n\nA **pure function** has no side effects and always returns the same result for the same input (referential transparency: the call can be replaced by its value). `toLowerCase()` on a String is pure; `StringBuilder.append` is not.',
    pts: ['First-class functions: can be stored, passed, returned', 'Higher-order functions: take or return functions (e.g. `map`, `filter`)', 'In Java, functions are wrapped in objects — functional interfaces + lambdas'] },
  { id: 'func-ifaces', title: 'Built-in functional interfaces', anim: 'fi',
    one: 'Supplier, Consumer, Predicate, Function, UnaryOperator, BinaryOperator (+ Bi- versions).',
    body: 'A functional interface has exactly one abstract method (it may have default/static ones). `@FunctionalInterface` makes the compiler check it.',
    table: { head: ['Interface', 'Method', 'Shape'], rows: [['Supplier<T>', 'get()', '() → T'], ['Consumer<T>', 'accept(T)', 'T → void'], ['BiConsumer<T,U>', 'accept(T,U)', '(T,U) → void'], ['Predicate<T>', 'test(T)', 'T → boolean'], ['BiPredicate<T,U>', 'test(T,U)', '(T,U) → boolean'], ['Function<T,R>', 'apply(T)', 'T → R'], ['BiFunction<T,U,R>', 'apply(T,U)', '(T,U) → R'], ['UnaryOperator<T>', 'apply(T)', 'T → T'], ['BinaryOperator<T>', 'apply(T,T)', '(T,T) → T']] } },
  { id: 'optional', title: 'Optional', anim: 'optional',
    one: 'A container that may or may not hold a value — makes "no result" explicit and avoids NullPointerException.',
    body: 'Return `Optional<T>` from methods that might have nothing to return (e.g. average of an empty list). Streams return it from `findFirst`, `min`, `max`, `reduce` without identity.',
    table: { head: ['Method', 'If empty', 'If value'], rows: [['get()', 'NoSuchElementException', 'value'], ['isPresent()', 'false', 'true'], ['ifPresent(Consumer)', 'nothing', 'calls consumer'], ['orElse(T)', 'other', 'value'], ['orElseGet(Supplier)', 'supplier result', 'value'], ['orElseThrow(Supplier)', 'throws', 'value']] },
    code: `Optional.empty(); Optional.of(v); Optional.ofNullable(maybeNull);
average(list).map(d -> "avg=" + d).ifPresent(System.out::println);` },
  { id: 'streams', title: 'Streams: source, intermediate, terminal', anim: 'stream',
    one: 'A pipeline: a source, zero or more lazy intermediate operations, and one terminal operation that produces the result.',
    body: 'Sources: `list.stream()`, `Stream.of(1,2,3)`, `Arrays.stream`, infinite `Stream.generate(Math::random)`, `Stream.iterate(1, n -> n + 2)`.\n\nIntermediate (return Stream, lazy): `filter`, `map`, `flatMap`, `distinct`, `sorted`, `limit`, `skip`, `peek`. Terminal: `forEach`, `collect`, `reduce`, `count`, `min/max`, `findFirst/findAny`, `anyMatch/allMatch/noneMatch`.',
    code: `List<String> r = employees.stream()
    .filter(e -> e.getSalary() > 100)
    .map(Employee::getName)
    .sorted()
    .collect(Collectors.toList());
int sum = Stream.of(1, 2, 3).reduce(0, (a, b) -> a + b);   // 6
Map<Integer, List<String>> byLen = words.stream()
    .collect(Collectors.groupingBy(String::length));`,
    pts: ['A stream can be used only once', 'Streams use internal iteration → can run in parallel (`parallelStream()`)', 'Collectors: toList, toSet, toMap, joining, groupingBy, partitioningBy, counting, averagingInt…'] }
]},
{ id: 'ooad', name: 'OOAD & JDBC', deck: 'Courses 14–15 · OOAD, JDBC', concepts: [
  { id: 'ooad', title: 'Object-oriented analysis & design', anim: 'nouns',
    one: 'Analysis (understand the problem) → Design (plan the solution) → Implementation, iteratively, using UML.',
    body: 'Domain modelling identifies business objects, their attributes and relations — often from the **nouns** in the requirements plus implicit domain knowledge. Concepts are independent and have several attributes; attributes depend on a concept.\n\nThen the domain layer turns concepts into Java classes with suitable data structures (e.g. `Set<Review> reviews`).' },
  { id: 'layers', title: 'Layered architecture', anim: 'layers',
    one: 'Organise code in horizontal layers (UI, service, domain, data access); higher layers depend on lower ones.',
    body: 'Each layer has one concern. In Java layers are packages. The onion / clean / hexagonal architecture places the domain in the centre, independent of frameworks and databases.' },
  { id: 'jdbc', title: 'JDBC & DAO', anim: 'jdbc',
    one: 'JDBC is the standard API to run SQL from Java through a database-specific driver.',
    body: 'Steps: connect (`DriverManager.getConnection`), create a Statement / PreparedStatement, execute (`executeQuery` → ResultSet; `executeUpdate` → row count), read the ResultSet with `next()` / `getString("col")`, close.\n\nThe **DAO** (Data Access Object) pattern hides all this behind an interface with CRUD methods, so the rest of the app works with objects, not SQL.',
    code: `public interface AddressDAO {
    Set<Address> findAll();
    Set<Address> findByCity(String city);
    Address insert(Address a);
    void update(Address a);
    void delete(int id);
}
String sql = "SELECT p.name FROM persons p JOIN addresses a ON p.address = a.id WHERE a.city = ?";
try (PreparedStatement ps = connection.prepareStatement(sql)) {
    ps.setString(1, city);
    ResultSet rs = ps.executeQuery();
    while (rs.next()) names.add(rs.getString("name"));
}` },
  { id: 'prepared', title: 'PreparedStatement & SQL injection', anim: 'sqli',
    one: 'PreparedStatement precompiles SQL with ? parameters: faster when repeated and safe against SQL injection.' }
]},
{ id: 'dp', name: 'Design patterns', deck: 'Course 16 · Design patterns', concepts: [
  { id: 'patterns', title: 'What design patterns are',
    one: 'Named, reusable solutions to recurring design problems — mostly to lower coupling and raise cohesion.',
    body: 'Each pattern has a name, a problem, a solution (participating classes and their roles) and consequences.',
    table: { head: ['Family', 'Concern', 'Course examples'], rows: [['Creational', 'how objects are created', 'Factory Method, Builder, Prototype, Singleton'], ['Structural', 'how objects are composed', 'Adapter, Decorator, Composite, Facade, Proxy'], ['Behavioral', 'how objects interact', 'Strategy, Observer, Chain of Responsibility, Iterator, Command']] } },
  { id: 'factory', title: 'Factory Method', anim: 'factory',
    one: 'A method creates and returns objects, deciding the concrete class at run time; the client sees only the interface.',
    code: `public interface MyList {
    void add(int x); int get(int i);
    static MyList getList(ListType t) {
        return switch (t) {
            case ARRAY -> new MyArrayList();
            case LINKED -> new MyLinkedList();
            case SYNC -> new MySynchronizedList();
        };
    }
}` },
  { id: 'builder', title: 'Builder', anim: 'builder',
    one: 'Build a complex (often immutable) object step by step, with required parameters plus optional chained setters.',
    code: `Car c = new Car.CarBuilder("Ford", 2018, 125, Fuel.DIESEL, "abc")
        .sound(Sound.MP3)
        .navigation(Navigation.GPS)
        .build();` },
  { id: 'prototype', title: 'Prototype', anim: 'proto',
    one: 'Create new objects by cloning an existing, pre-configured object.' },
  { id: 'adapter', title: 'Adapter', anim: 'adapter',
    one: 'Convert the interface of an existing class into the interface a client expects.' },
  { id: 'decorator', title: 'Decorator', anim: 'decorator',
    one: 'Wrap an object in another object with the same interface to add behaviour dynamically, without subclassing.',
    code: `class LoggingDecorator implements MyList {
    private final MyList inner;
    LoggingDecorator(MyList inner) { this.inner = inner; }
    public void add(int x) { System.out.println("added " + x); inner.add(x); }
    public int get(int i) { return inner.get(i); }
}` },
  { id: 'strategy', title: 'Strategy', anim: 'strategy',
    one: 'Encapsulate interchangeable algorithms behind one interface and choose one at run time (e.g. Comparator).' },
  { id: 'observer', title: 'Observer', anim: 'observer',
    one: 'Subjects keep a list of observers and notify them on every change — the basis of event-driven programming.',
    code: `class Page {
    private final List<Follower> followers = new ArrayList<>();
    void subscribe(Follower f) { followers.add(f); }
    void addPost(String p) { followers.forEach(f -> f.update(p)); }
}` },
  { id: 'chain', title: 'Chain of Responsibility', anim: 'chain',
    one: 'Pass a request along a chain of handlers; each handles it and/or forwards it to the next.' }
]},
{ id: 'di', name: 'Dependency injection & testing', deck: 'Courses 17–18 · DI, JUnit, Mockito', concepts: [
  { id: 'di', title: 'IoC & dependency injection', anim: 'di',
    one: 'Don\'t create your dependencies — receive them from outside, typed as interfaces.',
    body: '**Inversion of Control** (Hollywood principle — "don\'t call us, we\'ll call you"): the framework calls your code (servlets, GUI callbacks). That is the difference between a framework and a library.\n\n**Dependency injection**: consumers depend on service interfaces; an injector (or Spring container) creates services and wires them in. Dependencies are resolved at run time, not hard-coded at compile time — great for testing with mocks.',
    pts: ['Constructor injection: mandatory deps, immutability — recommended', 'Setter injection: optional / changeable deps', 'Field injection (`@Autowired` on a field): avoid'],
    code: `@Service
public class EmailService implements MessageService { … }

@Component
public class MyDIApplication {
    private final MessageService service;
    public MyDIApplication(MessageService service) { this.service = service; }   // injected
}` },
  { id: 'spring', title: 'Spring beans & scopes', anim: 'scopes',
    one: 'Spring\'s application context creates and wires beans; @Component/@Service/@Repository/@Controller are found by component scanning.',
    body: 'Two beans of the same type → ambiguity error. Resolve with `@Primary`, `@Qualifier("SMSService")` or `@Profile("dev")`. Explicit configuration: `@Configuration` class with `@Bean` methods (full control, 3rd-party classes). `@SpringBootApplication` = @Configuration + @EnableAutoConfiguration + @ComponentScan.' },
  { id: 'junit', title: 'Unit testing with JUnit 5', anim: 'junit',
    one: 'Automated tests compare actual results with expected results derived from the requirements.',
    body: 'Follow **Arrange–Act–Assert**. Test normal values, **boundaries** (2 and 3 loans for a limit of 3) and invalid inputs (negative → exception). Tests must be independent, repeatable, deterministic.',
    code: `class LoanPolicyTest {
    private LoanPolicy policy;
    @BeforeEach void setUp() { policy = new LoanPolicy(); }

    @Test void memberAtLimitCannotBorrow() {
        assertFalse(policy.canBorrow(3));
    }
    @Test void negativeCountIsInvalid() {
        assertThrows(IllegalArgumentException.class, () -> policy.canBorrow(-1));
    }
    @ParameterizedTest
    @CsvSource({"0, true", "2, true", "3, false"})
    void eligibility(int count, boolean expected) {
        assertEquals(expected, policy.canBorrow(count));
    }
}`,
    trap: 'Copying the expected value from the implementation (e.g. `<= 3`) makes the test repeat the same bug.' },
  { id: 'mockito', title: 'Mocking with Mockito', anim: 'mock',
    one: 'A mock is a fake collaborator you control: stub its answers with when/thenReturn, check calls with verify.',
    body: 'Mocks isolate the unit under test from databases, networks, etc. This only works if the dependency is **injected** (constructor) instead of created inside the class. A mock does not prove that the real dependency works — that\'s what integration tests are for.',
    code: `LoanRepository repo = mock(LoanRepository.class);
LendingService service = new LendingService(repo, new LoanPolicy());
when(repo.countActiveLoans(7)).thenReturn(3);
assertFalse(service.borrow(7, 42));
verify(repo, never()).save(any(Loan.class));` }
]}
];
