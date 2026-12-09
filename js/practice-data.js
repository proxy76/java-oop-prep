/* practice-data.js — theory cards, code-output, true/false, match, order, fill, coding problems */
J.P = {};

/* ---------- Theory short answers (the real test format: max 10 lines) ---------- */
J.P.theory = [
{ t: 'conc', src: 'Test 6', q: 'Concurrency in Java — basic concepts',
  a: 'Concurrency = several threads of execution making progress at the same time inside one program (on one core by time slicing, or in parallel on several cores). A thread is an independent sequential path of execution; threads of a process share the heap, unlike processes. In Java each thread is controlled by a Thread object, created by extending Thread or passing a Runnable, and started with start(). The JVM runs until all user (non-daemon) threads finish. Life cycle: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED. Shared data needs synchronization to avoid race conditions: synchronized methods/blocks (implicit object/class locks), wait/notify, volatile, atomic variables, explicit Locks with Conditions, executors (thread pools) and concurrent collections. Risks: deadlock, starvation, livelock.',
  k: ['thread vs process', 'concurrent vs parallel', 'Thread / Runnable + start()', 'shared memory → race condition', 'synchronized / locks / wait-notify', 'deadlock'] },
{ t: 'coll', src: 'Test 6', q: 'LinkedList in Java — when to use, methods',
  a: 'LinkedList<E> implements List<E>, Deque<E> and Queue<E> with a doubly linked list: each node stores the element and links to the previous and next node. Adding/removing at the beginning or end (and through an iterator) is O(1), but get(i) must walk the nodes, O(n). Use it for frequent insertions/removals at the ends or while iterating, and as a queue, deque or stack; use ArrayList when you need fast random access. Methods: from List — add(e), add(i, e), get(i), set(i, e), remove(i / o), indexOf, size, contains, listIterator(); its own/Deque — addFirst, addLast, getFirst, getLast, removeFirst, removeLast, offer, poll, peek, push, pop. Example: `LinkedList<String> l = new LinkedList<>(); l.addFirst("a"); l.removeLast();`',
  k: ['doubly linked nodes', 'O(1) at ends, O(n) get(i)', 'implements List + Deque/Queue', 'when to use vs ArrayList', 'addFirst/Last, getFirst/Last, removeFirst/Last'] },
{ t: 'oop', src: 'Test 6', q: '"protected" modifier in Java',
  a: 'protected is an access modifier for fields, methods and constructors (not for top-level classes). A protected member is visible in its own class, in all classes of the same package, and in subclasses even if they are in a different package (there, through inheritance — on the subclass object). It is wider than package-private (no modifier) and narrower than public: private < default < protected < public. It is used for members meant to be reused or overridden by subclasses but hidden from the rest of the world, e.g. a `protected Connection connection` in a base DAO class, or `protected void doGet()` in a servlet. When overriding, a protected method can be made public, but never private/package.',
  k: ['class + package + subclasses', 'subclass in other package via inheritance', 'order private < default < protected < public', 'example', 'override can widen'] },
{ t: 'nested', src: 'Test 6', q: 'Anonymous classes in Java — syntax, examples',
  a: 'An anonymous class is a nested class without a name, declared and instantiated in a single expression: `new SuperType(constructor args) { fields and methods }`. SuperType is either an interface (the class implements it) or a class (the class extends it; the args go to the super constructor). It is used when only one object of a small class is needed — callbacks, listeners, comparators, threads. It cannot have a constructor, cannot implement more than one interface, and can access members of the enclosing object and effectively final local variables. Example: `Comparator<Product> c = new Comparator<>() { public int compare(Product a, Product b) { return a.getPrice() - b.getPrice(); } };` or `new Thread() { public void run() { … } }.start();`. For functional interfaces a lambda is shorter.',
  k: ['new SuperType(args) { body }', 'interface or class', 'one-off object / callbacks', 'no constructor', 'effectively final locals', 'example', 'lambda alternative'] },
{ t: 'iface', src: 'Test 6', q: 'Default methods in interfaces — definition, examples',
  a: 'Since Java 8 an interface can contain default methods: methods with a body, marked with the `default` keyword. Every implementing class inherits them and may override them. Motivation: add new functionality to an existing interface without breaking all classes that already implement it (e.g. `forEach` in Iterable, `sort` in List). If a class inherits the same default method from two interfaces (diamond problem), it must override it, optionally calling `A.super.method()`. A class method always wins over a default method. Example: `interface MyInterface { void method(); default void defMethod() { System.out.println("Default"); } }` — `new MyClass().defMethod()` works without MyClass implementing it. Interfaces can also have static methods, called only as `MyInterface.staticMethod()`.',
  k: ['default keyword + body', 'inherited, can be overridden', 'motivation: backward compatibility', 'diamond → must override, A.super.m()', 'example'] },
{ t: 'exc', src: 'Test 1', q: 'Checked vs unchecked exceptions',
  a: 'Checked exceptions are subclasses of Exception that are not RuntimeException (IOException, FileNotFoundException, SQLException, InterruptedException). The compiler checks them: a method must either catch them or declare them with `throws`. They signal external problems a correct program should expect and handle. Unchecked exceptions are RuntimeException and its subclasses (NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException, ClassCastException, IllegalArgumentException) plus Error (OutOfMemoryError, StackOverflowError). They are not checked at compile time and usually mean programming bugs (fix the code) or fatal JVM problems (do not catch Errors).',
  k: ['catch or declare', 'compile-time check', 'Exception vs RuntimeException/Error', 'examples of each', 'external vs bugs'] },
{ t: 'iface', src: 'Test 1', q: 'Difference between abstract classes and interfaces',
  a: 'An abstract class cannot be instantiated and can contain abstract and concrete methods, instance fields (state), constructors and any access modifiers; a class can extend only one. An interface is a contract: its methods are public abstract by default (plus default, static and private methods since Java 8/9), it has only public static final constants, no constructors and no instance state; a class can implement many interfaces and interfaces can extend many interfaces. Use an abstract class for a common base with shared code of closely related classes ("is-a"), and an interface for a capability that unrelated classes can have ("can do"), e.g. Comparable, Serializable.',
  k: ['state & constructors', 'single extends vs many implements', 'default/static methods', 'is-a vs can-do', 'examples'] },
{ t: 'gen', src: 'Tests 1 & 4', q: 'Generics in Java — motivation, syntax',
  a: 'Generics let classes, interfaces and methods take types as parameters. Motivation: type safety checked at compile time and no casts — before Java 5 collections held Object, needed casts and wrong types caused ClassCastException at run time. Syntax: generic class `class Box<T> { T t; T get() {…} }`, used as `Box<Integer> b = new Box<>();`; generic method `public static <T> T getMiddle(T[] a)` (type inferred); bounded types `<T extends Comparable<T>>`; wildcards `List<?>`, `List<? extends Number>` (read), `List<? super Integer>` (write) — PECS. Implemented by type erasure: T becomes Object/its bound, so no primitives as type arguments, no `new T()`, no `new T[]`, no instanceof with type parameters.',
  k: ['compile-time type safety', 'no casts / ClassCastException', 'class Box<T>, <T> method', 'bounds & wildcards', 'type erasure'] },
{ t: 'coll', src: 'Test 1', q: 'List interface — usage, methods',
  a: 'List<E> is an ordered collection (sequence) that allows duplicates; each element has an integer index, so elements can be accessed, inserted and removed by position. Ordered does not mean sorted. Main implementations: ArrayList (dynamic array, fast get) and LinkedList (doubly linked, fast at the ends). Methods inherited from Collection: add, remove, contains, size, isEmpty, iterator, addAll, removeAll, clear; positional methods: get(i), set(i, e), add(i, e), remove(i), indexOf(o), lastIndexOf(o), subList(from, to), listIterator(), sort(comparator). Example: `List<String> l = new ArrayList<>(); l.add("a"); l.get(0);`',
  k: ['ordered + duplicates + index', 'ArrayList / LinkedList', 'get/set/add(i,e)/remove(i)/indexOf', 'example'] },
{ t: 'ser', src: 'Test 1', q: 'Serialization in Java',
  a: 'Serialization converts an object\'s state into a byte stream (ObjectOutputStream.writeObject) so it can be saved to a file or sent over the network; deserialization rebuilds a copy (ObjectInputStream.readObject, then cast). The class must implement the marker interface Serializable. Written: class information and all non-static, non-transient fields, recursively for referenced objects (each once, cycles allowed). transient fields get default values after reading. Constructors of serializable classes are not called; the no-arg constructor of the first non-serializable superclass is. serialVersionUID checks class versions. Customisation: private writeObject/readObject or Externalizable. Disadvantages: security risks, fragile versions — JSON/XML are alternatives.',
  k: ['object ↔ bytes', 'Serializable marker', 'writeObject / readObject', 'transient & static not saved', 'constructors & inheritance', 'serialVersionUID'] },
{ t: 'dp', src: 'Test 2', q: 'Event-driven programming paradigm',
  a: 'In event-driven programming the flow of the program is determined by events — user actions (clicks, key presses), sensor outputs, messages, timers — rather than by a fixed sequence of instructions. The program registers event handlers (listeners/callbacks) and an event loop waits for events and dispatches each one to the handlers registered for it. It is typical for GUIs and servers. It is an application of Inversion of Control (the framework calls your code) and of the Observer pattern: sources keep lists of listeners and notify them. In Java: `button.addActionListener(e -> repository.add(book));` — the lambda/anonymous class runs when the button is clicked.',
  k: ['events determine flow', 'handlers / listeners / callbacks', 'event loop + dispatch', 'GUI example', 'Observer / IoC'] },
{ t: 'fp', src: 'Test 2', q: 'Optional class — motivation, methods',
  a: 'Optional<T> is a container that holds either one non-null value or nothing. Motivation: make "there may be no result" explicit in a method\'s return type and avoid NullPointerExceptions from careless use of null. Creation: Optional.of(v) (v not null), Optional.ofNullable(v), Optional.empty(). Methods: isPresent() / isEmpty(), get() (throws NoSuchElementException if empty), ifPresent(Consumer), orElse(default), orElseGet(Supplier), orElseThrow(Supplier), and map / filter / flatMap for chaining. Stream operations findFirst, findAny, min, max and reduce without identity return Optional. Example: `average(list).ifPresent(System.out::println);`',
  k: ['value or empty', 'avoid null / NPE', 'of / ofNullable / empty', 'get, isPresent, ifPresent, orElse…', 'returned by streams'] },
{ t: 'coll', src: 'Test 2', q: 'Iterator interface — usage, methods',
  a: 'Iterator<E> lets you traverse a collection element by element without knowing its internal structure (array, linked nodes, hash table, tree). Every Collection provides one through iterator(); the for-each loop uses it implicitly. Methods: boolean hasNext() — true if more elements exist; E next() — returns the next element (NoSuchElementException at the end); void remove() — removes from the collection the last element returned by next(), at most once per next(); it is the only safe way to remove during iteration (otherwise ConcurrentModificationException). ListIterator adds hasPrevious, previous, add, set. Typical loop: `Iterator<Item> it = c.iterator(); while (it.hasNext()) { Item x = it.next(); if (bad(x)) it.remove(); }`. Iterators are usually implemented as inner classes of the collection.',
  k: ['traverse without exposing structure', 'hasNext / next / remove', 'safe removal', 'for-each uses it', 'example loop'] },
{ t: 'coll', src: 'Test 2', q: 'Set interface — usage, methods',
  a: 'Set<E> is a Collection that contains no duplicate elements (mathematical set). Adding an element that is already present is ignored and add returns false. Implementations: HashSet (hash table, O(1), no order — needs equals and hashCode), LinkedHashSet (hash table + linked list, insertion order), TreeSet (red-black tree, sorted, O(log n) — elements must be Comparable or a Comparator is given; uses compareTo to detect duplicates). Methods (from Collection): add, remove, contains, size, isEmpty, iterator, addAll (union), retainAll (intersection), removeAll (difference), clear. Example: removing duplicates from a list: `Set<String> s = new HashSet<>(list);`',
  k: ['no duplicates', 'HashSet / LinkedHashSet / TreeSet', 'equals+hashCode vs compareTo', 'methods incl. set operations', 'example'] },
{ t: 'oop', src: 'Tests 2 & 3', q: 'Coupling and cohesion',
  a: 'They are the two main quality measures of an object-oriented design. Coupling is the degree to which a class depends on (knows about) other classes; with high coupling a change in one class forces changes in many others. Aim for low (loose) coupling: depend on small interfaces/abstractions, use dependency injection, hide implementation details. Cohesion is how strongly the responsibilities inside a class belong together; a highly cohesive class has one clear job and a single reason to change (Single Responsibility Principle), e.g. String. Aim for high cohesion and low coupling: the system is more modular, easier to understand, test, reuse and maintain. Most design patterns exist to achieve this.',
  k: ['coupling = dependency between classes', 'cohesion = focus inside a class', 'low coupling, high cohesion', 'SRP / interfaces / DI', 'benefits'] },
{ t: 'iface', src: 'Test 3', q: 'Comparable<T> interface — motives, methods',
  a: 'Comparable<T> (java.lang) imposes a natural ordering on objects of a class, so that generic algorithms can sort/compare objects of very different classes (Employee, BankAccount…) with one implementation: Arrays.sort, Collections.sort, TreeSet, TreeMap. It has one method, `int compareTo(T o)`, which returns a negative number if this < o, zero if equal, positive if this > o. The order must be reflexive, antisymmetric and transitive and should be consistent with equals. Example: `class Employee implements Comparable<Employee> { public int compareTo(Employee o) { return Integer.compare(salary, o.salary); } }`. For other orders use a Comparator.',
  k: ['natural ordering', 'generic sorting / TreeSet', 'int compareTo(T o): <0, 0, >0', 'consistency rules', 'example', 'vs Comparator'] },
{ t: 'exc', src: 'Test 3', q: 'Exception mechanism in Java',
  a: 'An exception is an object (subclass of Throwable) describing an abnormal situation. A method throws it with `throw`; execution of that method stops and the exception propagates down the thread\'s call stack, popping frames, until a matching catch is found; if none, the thread terminates and the stack trace is printed. Code that may fail is placed in `try`, handlers in one or more `catch` blocks (specific before general, or multi-catch), and cleanup in `finally`, which always runs. try-with-resources closes AutoCloseable resources automatically. Checked exceptions must be caught or declared with `throws`; unchecked ones (RuntimeException, Error) need not. You can create custom exceptions and chain causes.',
  k: ['throw / throws', 'propagation on call stack', 'try / catch / finally', 'checked vs unchecked', 'try-with-resources, custom'] },
{ t: 'coll', src: 'Test 3', q: 'Map interface — usage, implementing classes',
  a: 'Map<K,V> stores associations between unique keys and values (key → value), allowing fast lookup by key; it is not a subtype of Collection. Methods: put(k, v) (replaces and returns the old value), get(k) (null if missing), getOrDefault, remove(k), containsKey, containsValue, size, isEmpty, putAll, clear, and the views keySet(), values(), entrySet(). Implementations: HashMap (hash table, O(1), no order), LinkedHashMap (insertion order), TreeMap (red-black tree, keys sorted — SortedMap), Hashtable (legacy, synchronized), ConcurrentHashMap (thread-safe). Keys need correct equals/hashCode (or compareTo for TreeMap). Example: counting word frequencies.',
  k: ['key → value, unique keys', 'not a Collection', 'put/get/remove/containsKey/keySet/entrySet', 'HashMap / LinkedHashMap / TreeMap', 'example'] },
{ t: 'coll', src: 'Test 3', q: 'Hashtable data structure — structure, usage, advantages',
  a: 'A hash table stores elements (or key–value pairs) in an array of buckets. A hash function — in Java the object\'s hashCode() — computes an integer that is mapped to a bucket index. Elements whose hashes collide are kept in the same bucket (a list or small tree), and equals() distinguishes them. Insertion, lookup and removal are O(1) on average, which makes hash tables ideal for sets, maps, caches and associative arrays (HashSet, HashMap; java.util.Hashtable is the legacy synchronized version). Requirement: equal objects must have equal hash codes, so equals and hashCode must be overridden together using the same fields. A bad hash function (e.g. constant) degrades to O(n).',
  k: ['array of buckets', 'hashCode → index', 'collisions + equals', 'O(1) average', 'equals/hashCode contract'] },
{ t: 'fp', src: 'Test 4', q: 'Functional programming — basic concepts',
  a: 'Functional programming treats computation as the evaluation of functions and avoids mutable state. Key concepts: pure functions (no side effects, same output for the same input — referential transparency), immutable data, first-class functions (stored in variables, passed as parameters, returned), higher-order functions (take/return functions, e.g. map, filter), composition of small functions, and declarative instead of imperative loops. In Java functions are wrapped in objects: functional interfaces (Supplier, Consumer, Predicate, Function, UnaryOperator, BinaryOperator) implemented by lambdas and method references, and used in streams pipelines (source → intermediate → terminal) and Optional. Benefits: easier testing, reasoning and parallelism.',
  k: ['pure functions', 'immutability / no side effects', 'first-class & higher-order functions', 'Java: functional interfaces + lambdas', 'streams'] },
{ t: 'conc', src: 'Test 4', q: 'Implicit object locks in Java',
  a: 'Every Java object has an implicit (intrinsic, monitor) lock. A thread acquires it when it enters a synchronized instance method of that object or a `synchronized(obj)` block; static synchronized methods use the lock of the Class object (class lock), independent from object locks. While a thread holds an object\'s lock, other threads trying to enter any synchronized code on the same object are BLOCKED until it is released — automatically, when the method/block ends, even by exception. This gives mutual exclusion for critical sections. Locks are reentrant. With the lock held a thread can call wait() (releases the lock and waits), notify() and notifyAll() on that object.',
  k: ['one monitor per object', 'synchronized method/block', 'class lock for static', 'mutual exclusion, BLOCKED', 'auto release, reentrant', 'wait/notify'] },
{ t: 'oop', src: 'Test 4', q: '"final" modifier in Java',
  a: 'final means "cannot be changed" and applies to classes, methods and variables. A final class cannot be extended (String, Integer). A final method cannot be overridden in subclasses. A final variable (field, local variable or parameter) can be assigned only once; a final field must be initialised by the end of the constructor. For references, final fixes the reference, not the object: a final List can still be modified. Constants are written `public static final double PI = 3.14;`. final is used for immutable classes (private final fields, final class), safety and thread-safety, and local variables used by lambdas/inner classes must be final or effectively final.',
  k: ['final class → no subclass', 'final method → no override', 'final variable → assigned once', 'reference vs object', 'constants & immutability'] },
{ t: 'nested', src: 'Test 4', q: 'Types of nested classes — syntax, examples',
  a: 'Java has four kinds. Static nested (member) class: `class Outer { static class Nested {} }` — no link to an outer object, created with `new Outer.Nested()`; used to hide helpers like LinkedList.Node. Inner (non-static member) class: `class Outer { class Inner {} }` — each object has a hidden reference Outer.this and can access the outer object\'s private members; created with `outer.new Inner()`; e.g. an Iterator. Local class: declared inside a method — `void m() { class Local {} }` — visible only in that block, can use effectively final locals. Anonymous class: `new Runnable() { public void run() {…} }` — no name, declared and instantiated in one expression. Lambdas replace anonymous classes for functional interfaces.',
  k: ['static nested', 'inner + Outer.this', 'local', 'anonymous', 'creation syntax + examples'] },
{ t: 'gen', src: 'Final review', q: 'Type erasure',
  a: 'Generics are implemented by type erasure: the compiler uses type parameters to check types, then erases them from the bytecode. Each type variable is replaced by its bound (Object if unbounded, e.g. `<T extends Comparable>` → Comparable), and casts are inserted where values are read. At run time only the raw type exists: `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()`. Purpose: compatibility with pre-Java 5 code. Consequences: no primitive type arguments, no `new T()`, no `new T[n]`, `instanceof List<String>` is illegal, type variables cannot be used in static fields/methods, and methods with the same erasure cannot be overloaded.',
  k: ['checked at compile time, removed', 'T → Object/bound + casts', 'same runtime class', 'restrictions list'] },
{ t: 'conc', src: 'Final review', q: 'Thread life cycle',
  a: 'A thread is NEW after `new Thread(r)`. start() makes it RUNNABLE (running or ready to be scheduled; calling run() directly does not start a thread). It becomes BLOCKED when it waits to acquire a monitor lock (synchronized), WAITING when it calls wait() or join() without timeout (until notify/notifyAll or the other thread ends), TIMED_WAITING with sleep(ms), wait(ms), join(ms). From these it returns to RUNNABLE. When run() ends (normally or by an uncaught exception) it is TERMINATED and cannot be restarted (start() again → IllegalThreadStateException). Threads are stopped cooperatively with a flag or interrupt().',
  k: ['NEW → start → RUNNABLE', 'BLOCKED (lock)', 'WAITING (wait/join)', 'TIMED_WAITING (sleep)', 'TERMINATED', 'no restart'] },
{ t: 'conc', src: 'Final review', q: 'Creating threads: Thread vs Runnable; user vs daemon threads',
  a: 'Two ways: (1) extend Thread and override run(); (2) implement Runnable (a functional interface, often a lambda) and pass it to `new Thread(r)`. In both cases call start(), which creates the new thread and calls run() in it. Runnable is preferred: it separates the task from the execution mechanism and leaves the class free to extend another class; it is also what executors accept. The JVM creates the main user thread for main(); child threads inherit user/daemon status. User threads keep the application alive even after main ends; daemon threads (setDaemon(true) before start) only serve user threads and are killed when the last user thread finishes (e.g. garbage collector).',
  k: ['extends Thread / implements Runnable', 'start() vs run()', 'why Runnable is preferred', 'user vs daemon', 'JVM exit rule'] },
{ t: 'conc', src: 'Final review', q: 'wait / notify and the producer–consumer problem',
  a: 'Producers add items to a bounded shared buffer and consumers remove them; producers must wait when it is full and consumers when it is empty. With implicit locks, the buffer\'s methods are synchronized; inside, a thread checks the condition in a while loop and calls wait(), which releases the object\'s lock and suspends the thread until another thread calls notify() (wakes one) or notifyAll() (wakes all) on the same object. The woken thread must re-acquire the lock and re-check the condition. wait/notify must be called while holding the lock, otherwise IllegalMonitorStateException. Alternatives: Lock + Conditions (notFull/notEmpty) or a BlockingQueue (put/take).',
  k: ['bounded buffer', 'synchronized + while(cond) wait()', 'wait releases lock', 'notify vs notifyAll', 'must hold lock', 'alternatives'] },
{ t: 'conc', src: 'Final review', q: 'Explicit locks and executors',
  a: 'Explicit locks (java.util.concurrent.locks) replace implicit monitors with objects: `Lock lock = new ReentrantLock();` — lock() / unlock() (always in finally), tryLock() (with/without timeout), lockInterruptibly(), optional fairness. A lock can create several Condition objects (`lock.newCondition()`) with await(), signal(), signalAll() — e.g. notFull and notEmpty in producer–consumer. Executors separate tasks from threads: an ExecutorService (Executors.newFixedThreadPool(n), newSingleThreadExecutor, newCachedThreadPool) runs Runnable/Callable tasks on a pool of reusable worker threads; submit returns a Future (get() waits for the result); invokeAll/invokeAny run task collections; shutdown() stops accepting tasks.',
  k: ['ReentrantLock lock/unlock in finally', 'tryLock / fairness', 'Condition await/signal', 'ExecutorService + thread pools', 'Callable / Future', 'shutdown'] },
{ t: 'ser', src: 'Final review', q: 'transient, and serialization with inheritance',
  a: 'Fields marked transient are not written during serialization; after deserialization they have default values (null, 0, false) — field initialisers and constructors of serializable classes do not run. Use it for derived data, caches, passwords or fields whose type is not Serializable (or restore them in a custom readObject). Static fields are not serialized either. With inheritance: if all superclasses are Serializable, the whole state is restored from the stream without calling constructors. If a superclass is not Serializable, its no-arg constructor (and the constructors above it) runs during deserialization, so its fields are re-initialised, not restored; if it has no accessible no-arg constructor, deserialization fails.',
  k: ['transient skipped → default', 'no constructor for serializable classes', 'static not serialized', 'non-serializable superclass → no-arg ctor runs', 'must exist'] },
{ t: 'fp', src: 'Final review', q: 'Streams — creation, intermediate operations, terminal operations',
  a: 'A stream is a sequence of elements processed by a pipeline: a source, zero or more intermediate operations and exactly one terminal operation. Sources: collection.stream() / parallelStream(), Stream.of(…), Arrays.stream(arr), Stream.empty(), infinite Stream.generate(supplier) and Stream.iterate(seed, f). Intermediate operations return a new stream and are lazy: filter, map, flatMap, distinct, sorted, limit, skip, peek. Terminal operations trigger processing and produce a result or side effect: forEach, collect (Collectors.toList, toSet, toMap, groupingBy, partitioningBy, joining…), reduce, count, min, max, findFirst, findAny, anyMatch/allMatch/noneMatch. A stream can be consumed only once and does not modify its source.',
  k: ['source → intermediate → terminal', 'creation methods', 'lazy intermediate ops', 'terminal ops & collectors', 'used once'] },
{ t: 'fp', src: 'Final review', q: 'Main functional interfaces',
  a: 'A functional interface has exactly one abstract method, so it can be implemented by a lambda or method reference (@FunctionalInterface checks it). java.util.function provides: Supplier<T> — T get(), produces values (LocalDate::now); Consumer<T> — void accept(T), acts on a value (System.out::println); BiConsumer<T,U>; Predicate<T> — boolean test(T), conditions (String::isEmpty), with and/or/negate; BiPredicate; Function<T,R> — R apply(T), transformations (String::length); BiFunction<T,U,R>; UnaryOperator<T> (T→T) and BinaryOperator<T> ((T,T)→T), specialisations of Function/BiFunction. Older ones: Runnable, Callable, Comparator. They are used by streams and Optional.',
  k: ['one abstract method', 'Supplier/Consumer/Predicate/Function', 'Unary/BinaryOperator', 'method names', 'examples'] },
{ t: 'nested', src: 'Final review', q: 'Lambda expressions and method references',
  a: 'A lambda expression is a compact anonymous function used to implement a functional interface: `(parameters) -> expression` or `(parameters) -> { statements; }`; parameter types are usually inferred and parentheses can be omitted for one parameter: `p -> p.getPrice() > 55`. It can use effectively final local variables. A method reference is an even shorter lambda that only calls an existing method: static `Product::compareByPrice`, instance of a particular object `System.out::println`, instance of an arbitrary object of a type `String::length`, constructor `ArrayList::new`. Example: `Arrays.sort(roster, Product::compareByPrice);` instead of an anonymous Comparator class.',
  k: ['implements functional interface', 'syntax variants', 'effectively final captures', '4 kinds of method references', 'example'] },
{ t: 'enum', src: 'Final review', q: 'Enumerations — motivation and basics',
  a: 'An enum defines a type with a fixed set of named constants: `enum Processor { I3, I5, I7 }`. Motivation: replace magic numbers and int/String constants, which are not type-safe (any int is accepted and checked only at run time) and print as numbers. Enum constants are objects created once, compared with ==, usable in switch, and the compiler accepts only valid values. Enums can have fields, methods and private constructors (`RON(4.56)`), and inherit from java.lang.Enum: values(), valueOf(String) (IllegalArgumentException if unknown), name(), ordinal(), compareTo (by ordinal). They cannot be instantiated with new or extend other classes.',
  k: ['fixed set of constants', 'type safety vs magic numbers', '== and switch', 'fields/constructor', 'values/valueOf/ordinal'] },
{ t: 'oop', src: 'Final review', q: 'Polymorphism, overriding vs overloading',
  a: 'Polymorphism means a reference of a supertype can point to objects of different subtypes, and a method call runs the version of the actual object (dynamic binding, decided at run time): `Employee e = new Manager(); e.raise();` runs Manager.raise(). This lets you add new subclasses without modifying existing code (Open–Closed principle). Overriding = redefining an inherited instance method with the same signature; return type same or a subtype; access cannot be narrowed; may throw only the same/fewer/narrower checked exceptions; marked with @Override. Overloading = methods with the same name but different parameter lists, chosen by the compiler at compile time based on declared types. Static, private and final methods are not overridden.',
  k: ['supertype reference, subtype object', 'dynamic binding at run time', 'overriding rules', 'overloading at compile time', 'OCP'] },
{ t: 'oop', src: 'Final review', q: 'Relationships between classes',
  a: 'Dependency ("uses-a"): class A uses B as a parameter, local variable or return type — weakest link, dashed arrow in UML. Association ("knows-a"): A has a reference to B (a field) and can call its methods; uni- or bidirectional, with multiplicities (1, *, 0..1) implemented with fields, arrays or collections. Aggregation ("has-a", hollow diamond): whole–part relation where parts can exist independently and move to another whole (Student in Group). Composition (filled diamond): stronger aggregation where parts live and die with the whole (Head in Body, LineItem in Order). Generalization ("is-a", hollow triangle): inheritance (Manager extends Employee). In code association/aggregation/composition often look the same.',
  k: ['dependency', 'association + multiplicity', 'aggregation', 'composition', 'generalization', 'examples'] },
{ t: 'coll', src: 'Final review', q: 'equals and hashCode',
  a: 'equals(Object) decides logical equality; the default from Object compares references. hashCode() returns an int used by hash-based collections (HashSet, HashMap) to choose a bucket. Contract: if a.equals(b) then a.hashCode() == b.hashCode(); equal hash codes do not imply equality. equals must be reflexive, symmetric, transitive, consistent, and x.equals(null) is false; objects of different classes are not equal. Both must be overridden together and based on the same fields, preferably ones that do not change while the object is in a collection. If only equals is overridden, a HashSet will keep "duplicates" because equal objects fall in different buckets. Example: `return Objects.hash(orderId);`.',
  k: ['equals = content equality', 'hashCode → bucket', 'contract', 'override both, same fields', 'consequence for HashSet'] },
{ t: 'dp', src: 'Final review', q: 'Design patterns — motivation and categories',
  a: 'A design pattern is a named, reusable description of a solution to a recurring design problem in a given context: the participating classes and objects, their roles, collaborations and responsibilities, plus consequences. Patterns give a shared vocabulary and lead to designs with low coupling and high cohesion. GoF categories: creational — how objects are created (Factory Method, Abstract Factory, Builder, Prototype, Singleton); structural — how classes/objects are composed into larger structures (Adapter, Decorator, Composite, Facade, Proxy); behavioral — how objects interact and distribute responsibilities (Strategy, Observer, Chain of Responsibility, Iterator, Command, State, Template Method). Dependency injection is a related pattern.',
  k: ['definition (problem/solution/context)', 'motivation: reuse, vocabulary, coupling/cohesion', 'creational', 'structural', 'behavioral', 'examples'] },
{ t: 'dp', src: 'Final review', q: 'Builder pattern',
  a: 'Builder is a creational pattern that separates the construction of a complex object from its representation. It is used when an object has many attributes, some required and some optional, to avoid telescoping constructors and to build objects step by step (e.g. a multi-page form), often producing an immutable object. Implementation: a (static nested) Builder class receives the required fields in its constructor, offers chained methods for optional fields that set a value and `return this`, and a build() method that calls a private constructor of the product copying the builder\'s values. Example: `Car c = new Car.CarBuilder("Ford", 2018, 125, Fuel.DIESEL, "abc").sound(Sound.MP3).navigation(Navigation.GPS).build();`. A Director can call the steps in order.',
  k: ['creational', 'many optional params / telescoping', 'step by step, immutable result', 'nested builder, return this, build()', 'example'] },
{ t: 'dp', src: 'Final review', q: 'Observer pattern',
  a: 'Observer is a behavioral pattern that decouples event producers from event consumers. A Subject keeps a list of Observers (registered through subscribe/attach, removed with unsubscribe) and, when its state changes, notifies all of them by calling a method of the Observer interface (update). The subject knows only the Observer interface, not concrete classes, so new observers can be added without changing it. Example: a social network Page (subject) with Followers; addPost(p) calls `f.update(p)` for each follower. It is the basis of event-driven programming and listeners in GUIs (addActionListener).',
  k: ['behavioral', 'subject + list of observers', 'register / notify', 'loose coupling', 'example'] },
{ t: 'dp', src: 'Final review', q: 'Adapter and Decorator patterns',
  a: 'Both are structural patterns that wrap another object, but for different purposes. Adapter converts the interface of an existing class (adaptee) into the interface a client expects: the adapter implements the target interface and delegates to the wrapped object, translating calls and results (e.g. PersonalData → PersonalInformation returning JSON). Decorator adds responsibilities to an object dynamically without subclassing: the decorator implements the same interface as the wrapped component, delegates to it and adds behaviour before/after (e.g. LoggingDecorator around MyList printing each added element). Decorators can be stacked; Java I/O streams (BufferedReader around FileReader) are decorators.',
  k: ['both structural wrappers', 'adapter: different interface → expected interface', 'decorator: same interface + extra behaviour', 'stacking', 'examples'] },
{ t: 'dp', src: 'Final review', q: 'Factory Method and Strategy patterns',
  a: 'Factory Method (creational) moves object creation into a method that decides at run time which concrete class to instantiate and returns it through a common interface/superclass, decoupling clients from concrete classes. The static variant offers meaningful names, can return subclasses and reuse instances: List.of, LocalDate.of, Integer.valueOf, or `MyList.getList(ListType)` returning MyArrayList / MyLinkedList / MySynchronizedList. Strategy (behavioral) puts a family of interchangeable algorithms behind one interface so the algorithm can be chosen or replaced at run time without changing the context class; e.g. passing different Comparators to Collections.sort, or lambdas as strategies.',
  k: ['factory: run-time choice of class', 'client sees interface', 'static factory examples', 'strategy: interchangeable algorithms', 'Comparator example'] },
{ t: 'di', src: 'Final review', q: 'Dependency injection and Inversion of Control',
  a: 'Inversion of Control is the principle that the framework calls your code instead of your code calling a library ("don\'t call us, we\'ll call you") — e.g. servlet doGet, GUI callbacks. Dependency injection is a pattern that removes hard-coded dependencies: a consumer class declares what it needs as interfaces (MessageService) and receives concrete implementations from outside, from an injector or a container (Spring application context with @Component/@Service beans), instead of creating them with new. Dependencies are resolved at run time, coupling decreases, and implementations can be swapped (EmailService, SMSService, a mock in tests). Kinds: constructor injection (recommended, mandatory/immutable), setter injection (optional), field injection (avoid). Related to the Dependency Inversion Principle.',
  k: ['IoC: framework calls you', 'DI: dependencies from outside', 'interfaces + injector/container', 'swap / mocks / low coupling', 'constructor vs setter vs field'] },
{ t: 'oop', src: 'Final review', q: 'Immutable classes and records',
  a: 'An immutable object cannot change after construction (String, wrapper classes, LocalDate). Recipe: declare the class final, all fields private final, set them only in the constructor, provide no setters or other mutating methods, and make defensive copies of mutable fields both when receiving them and when returning them. Advantages: automatically thread-safe, no need for defensive copying by users, always in a valid state, freely shareable and reusable; "modification" methods return new objects. Records (Java 14+) are concise immutable data classes: `record Planet(String name, double size) {}` generates private final fields, a canonical constructor, accessors, equals, hashCode and toString; a compact constructor can validate the values.',
  k: ['definition + examples', 'final class, private final fields, no setters', 'defensive copies', 'advantages', 'records'] },
{ t: 'di', src: 'Final review', q: 'Unit testing with JUnit and Mockito',
  a: 'A unit test automatically checks one unit of behaviour by comparing the actual result with an expected result derived from the requirements. Tests follow Arrange–Act–Assert, cover normal, boundary and invalid inputs, and must be independent and repeatable. JUnit 5: @Test methods, assertions (assertEquals, assertTrue/False, assertThrows), fixtures (@BeforeEach, @AfterEach, @BeforeAll, @AfterAll — each test gets a new instance), @ParameterizedTest with @ValueSource / @CsvSource / @MethodSource. Mockito replaces collaborators (e.g. a repository using the database) with mocks: mock(), stubbing with when(...).thenReturn(...), interaction checks with verify(mock).save(...) / verify(mock, never()). This requires dependency injection.',
  k: ['expected vs actual, AAA', 'boundaries & invalid input', 'JUnit annotations + assertions', 'parameterized tests', 'Mockito mock/when/verify', 'needs DI'] },
{ t: 'ooad', src: 'Final review', q: 'JDBC, PreparedStatement and DAO',
  a: 'JDBC is the Java API for relational databases; a DBMS-specific driver implements it, so the DBMS can be changed by changing the driver. Steps: open a Connection (DriverManager.getConnection("jdbc:mariadb://host:3306/db", user, pass)), create a Statement or PreparedStatement, execute (executeQuery for SELECT → ResultSet; executeUpdate for INSERT/UPDATE/DELETE → affected rows), iterate the ResultSet with next() and getXxx("column"), and close resources (try-with-resources). PreparedStatement is precompiled with ? parameters: faster for repeated execution and safe against SQL injection. The DAO pattern hides JDBC behind an interface with CRUD methods that work with domain objects.',
  k: ['API + driver', 'Connection → Statement → ResultSet', 'executeQuery vs executeUpdate', 'PreparedStatement benefits', 'DAO'] }
];

/* ---------- What's the output? (verified by running them) ---------- */
J.P.output = [
{ id: 'o1', t: 'oop', c: `String s = "java";
s.toUpperCase();
System.out.println(s);`, o: ['java', 'JAVA', 'Java', 'Compile error'], a: [0], e: 'Strings are immutable: toUpperCase() returns a NEW string, which is ignored here. s still refers to "java".' },
{ id: 'o2', t: 'oop', c: `String a = new String("hi");
String b = "hi";
System.out.println((a == b) + " " + a.equals(b));`, o: ['false true', 'true true', 'false false', 'true false'], a: [0], e: '`new String` creates a separate object, so == (same reference?) is false, while equals compares the characters → true.' },
{ id: 'o3', t: 'oop', c: `Integer x = 127, y = 127, p = 128, q = 128;
System.out.println((x == y) + " " + (p == q));`, o: ['true false', 'true true', 'false false', 'false true'], a: [0], e: 'Autoboxing uses Integer.valueOf, which caches −128…127: x and y are the same cached object; 128 creates two different objects. Compare wrappers with equals!' },
{ id: 'o4', t: 'oop', cls: `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { super(); System.out.print("C"); } }`, c: `new C();`, o: ['ABC', 'CBA', 'C', 'BC'], a: [0], e: 'Every constructor first calls its superclass constructor (implicitly or with super()). So A\'s body runs first, then B, then C.' },
{ id: 'o5', t: 'oop', cls: `class E { int salary = 10; int get() { return salary; } }
class M extends E { int salary = 100; int get() { return salary; } }`, c: `E e = new M();
System.out.println(e.salary + " " + e.get());`, o: ['10 100', '100 100', '10 10', '100 10'], a: [0], e: 'Fields are NOT polymorphic: e.salary uses the declared type E (10, the field is shadowed). Methods are: get() is overridden, so M.get() returns M\'s salary (100).' },
{ id: 'o6', t: 'oop', cls: `class Animal { String sound() { return "..."; } }
class Dog extends Animal { String sound() { return "Woof"; } }`, mem: `static void talk(Animal a) { System.out.println("animal " + a.sound()); }
static void talk(Dog d)    { System.out.println("dog " + d.sound()); }`, c: `Animal a = new Dog();
talk(a);`, o: ['animal Woof', 'dog Woof', 'animal ...', 'dog ...'], a: [0], e: 'Overloading is chosen at compile time from the declared type (Animal) → talk(Animal). Overriding is chosen at run time → Dog.sound() returns "Woof".' },
{ id: 'o7', t: 'oop', cls: `class C { static int n; int id; C() { n++; id = n; } }`, c: `C a = new C(), b = new C(), c = new C();
System.out.println(C.n + " " + a.id + " " + c.id);`, o: ['3 1 3', '1 1 1', '3 3 3', '3 1 1'], a: [0], e: 'The static field n is shared by all objects and ends at 3. Each object stores its own id: 1, 2, 3.' },
{ id: 'o8', t: 'exc', c: `try {
    System.out.print("A");
    int x = 1 / 0;
    System.out.print("B");
} catch (ArithmeticException e) {
    System.out.print("C");
} finally {
    System.out.print("D");
}
System.out.print("E");`, o: ['ACDE', 'ABCDE', 'ACD', 'ABDE'], a: [0], e: 'A prints, the division throws, B is skipped, the catch prints C, finally prints D, and execution continues with E.' },
{ id: 'o9', t: 'exc', mem: `static void f() {
    try { throw new RuntimeException("x"); }
    finally { System.out.print("F"); }
}`, c: `try { f(); }
catch (RuntimeException e) { System.out.print("C" + e.getMessage()); }`, o: ['FCx', 'CxF', 'Cx', 'F then crash'], a: [0], e: 'f() has no catch, but its finally runs before the exception propagates to the caller, which catches it: F, then Cx.' },
{ id: 'o10', t: 'exc', mem: `@SuppressWarnings("finally")
static int g() {
    try { return 1; }
    finally { return 2; }
}`, c: `System.out.println(g());`, o: ['2', '1', '12', 'Compile error'], a: [0], e: 'finally runs after the try\'s return value is computed but before the method returns; a return inside finally replaces it. (Never do this in real code.)' },
{ id: 'o11', t: 'nested', cls: `class Outer {
    private int x = 10;
    class Inner { int get() { return x * 2; } }
}`, c: `Outer o = new Outer();
Outer.Inner i = o.new Inner();
System.out.println(i.get());`, o: ['20', '10', '0', 'Compile error: x is private'], a: [0], e: 'An inner class can read the private fields of its outer object through the hidden Outer.this reference.' },
{ id: 'o12', t: 'enum', cls: `enum Size { S, M, L }`, c: `System.out.println(Size.L.ordinal() + " " + Size.valueOf("M") + " " + Size.values().length);`, o: ['2 M 3', '3 M 3', '2 1 3', 'L M 3'], a: [0], e: 'ordinal() starts at 0 (L → 2); valueOf returns the constant, printed by its name; values() has 3 elements.' },
{ id: 'o13', t: 'gen', c: `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass());`, o: ['true', 'false', 'Compile error', 'ClassCastException'], a: [0], e: 'Type erasure: at run time both are just ArrayList.' },
{ id: 'o14', t: 'coll', c: `List<Integer> l = new ArrayList<>(List.of(10, 20, 30));
l.remove(1);
l.remove(Integer.valueOf(10));
System.out.println(l);`, o: ['[30]', '[20]', '[10, 30]', '[]'], a: [0], e: 'remove(1) removes by INDEX (20). remove(Integer.valueOf(10)) removes the OBJECT 10. Left: [30].' },
{ id: 'o15', t: 'coll', cls: `class P { String n; P(String n) { this.n = n; } }`, c: `Set<P> s = new HashSet<>();
s.add(new P("a"));
s.add(new P("a"));
System.out.println(s.size());`, o: ['2', '1', '0', 'Compile error'], a: [0], e: 'P does not override equals/hashCode, so the two objects are different (Object identity) → both are kept.' },
{ id: 'o16', t: 'coll', cls: `record P(String n) { }`, c: `Set<P> s = new HashSet<>();
s.add(new P("a"));
s.add(new P("a"));
System.out.println(s.size());`, o: ['1', '2', '0', 'Compile error'], a: [0], e: 'Records generate equals and hashCode from their components, so the second "a" is a duplicate.' },
{ id: 'o17', t: 'coll', c: `Set<String> s = new TreeSet<>(Comparator.comparing(String::length));
s.addAll(List.of("bb", "a", "cc", "ddd"));
System.out.println(s);`, o: ['[a, bb, ddd]', '[a, bb, cc, ddd]', '[bb, a, cc, ddd]', '[ddd, bb, a]'], a: [0], e: 'The TreeSet uses the Comparator to detect duplicates: "cc" has the same length as "bb" (compare == 0) so it is NOT added. Sorted by length.' },
{ id: 'o18', t: 'coll', c: `Map<String, Integer> m = new HashMap<>();
System.out.print(m.put("a", 1) + " ");
System.out.print(m.put("a", 2) + " ");
System.out.println(m.get("a") + " " + m.get("b"));`, o: ['null 1 2 null', 'null null 2 null', '1 2 2 0', 'null 1 2 Exception'], a: [0], e: 'put returns the previous value (null the first time, then 1). get of a missing key returns null.' },
{ id: 'o19', t: 'coll', c: `Deque<Integer> d = new ArrayDeque<>();
d.push(1); d.push(2); d.offerLast(3);
System.out.println(d.pop() + " " + d.pollLast() + " " + d);`, o: ['2 3 [1]', '1 3 [2]', '3 1 [2]', '2 1 [3]'], a: [0], e: 'push adds at the front: [2, 1], offerLast → [2, 1, 3]. pop removes the front (2), pollLast removes 3, leaving [1].' },
{ id: 'o20', t: 'coll', c: `List<String> staff = new LinkedList<>(List.of("Dick", "Harry", "Romeo", "Tom"));
ListIterator<String> it = staff.listIterator();
it.next(); it.next();
it.add("Juliet"); it.add("Nina");
it.next();
it.remove();
System.out.println(staff);`, o: ['[Dick, Harry, Juliet, Nina, Tom]', '[Dick, Harry, Romeo, Juliet, Nina, Tom]', '[Dick, Juliet, Nina, Romeo, Tom]', 'IllegalStateException'], a: [0], e: 'add inserts before the cursor; next() then returns Romeo and remove() deletes the element last returned by next() — Romeo.' },
{ id: 'o21', t: 'fp', c: `System.out.println(Stream.of("mary", "john", "andrew", "jane")
    .filter(s -> s.startsWith("j"))
    .map(String::toUpperCase)
    .sorted()
    .collect(Collectors.toList()));`, o: ['[JANE, JOHN]', '[JOHN, JANE]', '[jane, john]', '[ANDREW, JANE, JOHN, MARY]'], a: [0], e: 'filter keeps john, jane; map upper-cases; sorted → alphabetical.' },
{ id: 'o22', t: 'fp', c: `Stream.of(1, 2, 3)
    .peek(x -> System.out.print("p" + x + " "))
    .filter(x -> x > 1);
System.out.print("end");`, o: ['end', 'p1 p2 p3 end', 'p2 p3 end', 'Compile error'], a: [0], e: 'There is no terminal operation, and intermediate operations are lazy → peek never runs.' },
{ id: 'o23', t: 'fp', c: `System.out.println(Stream.of(1, 2, 3, 4).reduce(0, (a, b) -> a + b) + " "
    + Stream.<Integer>empty().reduce((a, b) -> a + b));`, o: ['10 Optional.empty', '10 0', '10 null', '10 NoSuchElementException'], a: [0], e: 'With an identity, reduce returns a value (10). Without identity it returns an Optional — empty for an empty stream.' },
{ id: 'o24', t: 'fp', c: `Optional<String> o = Optional.empty();
System.out.println(o.orElse("none") + " " + o.isPresent() + " "
    + Optional.of("x").map(String::toUpperCase).get());`, o: ['none false X', 'null false X', 'none true x', 'NoSuchElementException'], a: [0], e: 'orElse gives the default for an empty Optional; map transforms a present value.' },
{ id: 'o25', t: 'fp', c: `System.out.println(Stream.of("hello", "be", "world", "bee")
    .collect(Collectors.partitioningBy(s -> s.length() <= 2)));`, o: ['{false=[hello, world, bee], true=[be]}', '{true=[be], false=[hello, world, bee]}', '{be=true, hello=false, …}', '[[be], [hello, world, bee]]'], a: [0], e: 'partitioningBy always creates a Map<Boolean, List<T>> with keys false and true (false printed first).' },
{ id: 'o26', t: 'conc', c: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
t.setName("worker");
t.run();`, o: ['main', 'worker', 'Thread-0', 'nothing'], a: [0], e: 'Calling run() directly does NOT start a new thread — the lambda runs in the current thread, main. Use start().' },
{ id: 'o27', t: 'conc', c: `StringBuilder sb = new StringBuilder();
Thread t = new Thread(() -> sb.append("T"));
t.start();
t.join();
sb.append("M");
System.out.println(sb);`, o: ['TM', 'MT', 'TM or MT (random)', 'M'], a: [0], e: 'join() makes main wait until t has finished, so "T" is always appended before "M".' },
{ id: 'o28', t: 'ser', cls: `class User implements Serializable {
    String name = "Ana";
    transient int pin = 1234;
}`, c: `ByteArrayOutputStream bos = new ByteArrayOutputStream();
ObjectOutputStream out = new ObjectOutputStream(bos);
out.writeObject(new User());
out.close();
ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bos.toByteArray()));
User u = (User) in.readObject();
System.out.println(u.name + " " + u.pin);`, o: ['Ana 0', 'Ana 1234', 'null 0', 'NotSerializableException'], a: [0], e: 'transient fields are not written. On reading, User\'s constructor and field initialisers do NOT run (it is Serializable), so pin keeps the default 0.' },
{ id: 'o29', t: 'iface', cls: `interface Greeter { default String hi() { return "I"; } }
class Base { public String hi() { return "B"; } }
class Kid extends Base implements Greeter { }`, c: `System.out.println(new Kid().hi());`, o: ['B', 'I', 'Compile error: conflict', 'BI'], a: [0], e: '"Class wins": a method inherited from a superclass takes priority over an interface default method.' },
{ id: 'o30', t: 'exc', c: `try {
    Object o = "text";
    Integer i = (Integer) o;
    System.out.print("1");
} catch (ClassCastException | NullPointerException e) {
    System.out.print("2");
} finally {
    System.out.print("3");
}`, o: ['23', '123', '3', '2'], a: [0], e: 'The cast fails at run time with ClassCastException (unchecked), caught by the multi-catch; finally runs after.' }
];

/* ---------- True / false ---------- */
J.P.tf = [
['An interface can contain a constructor.', false, 'Interfaces have no constructors; they cannot be instantiated.'],
['A class can extend one class and implement several interfaces.', true, 'Single class inheritance, multiple interface implementation.'],
['`protected` members are visible to subclasses in other packages.', true, 'That is what protected adds over package access.'],
['A private method can be overridden in a subclass.', false, 'Private methods are not inherited; a method with the same name in the subclass is a new method.'],
['Constructors are inherited.', false, 'They are chained with super(...), not inherited.'],
['Every RuntimeException is unchecked.', true, 'RuntimeException and its subclasses are unchecked.'],
['IOException is an unchecked exception.', false, 'It is checked — catch or declare.'],
['A finally block runs even if the try block executes return.', true, 'finally runs before the method actually returns.'],
['Generic type information is available at run time through reflection on `List<String>` objects.', false, 'Type erasure removes it — the object is just an ArrayList.'],
['`List<Integer>` is a subtype of `List<Number>`.', false, 'Generics are invariant; use `List<? extends Number>`.'],
['Arrays in Java are covariant (`Integer[]` is an `Object[]`).', true, 'Which is why storing a String in it gives ArrayStoreException at run time.'],
['A HashSet can contain two elements that are equal according to equals().', false, 'Only if hashCode is broken (not overridden consistently).'],
['TreeSet uses hashCode() to place its elements.', false, 'It uses compareTo / a Comparator (red-black tree).'],
['A Map is a Collection.', false, 'Map is a separate hierarchy.'],
['ArrayList.get(i) is faster than LinkedList.get(i) for large lists.', true, 'O(1) vs O(n).'],
['Iterator.remove() may be called twice after a single next().', false, 'Only once per next() — otherwise IllegalStateException.'],
['Calling run() on a Thread object starts a new thread.', false, 'Only start() creates the new thread.'],
['The JVM terminates when the main method ends, even if other user threads are running.', false, 'It waits for all user (non-daemon) threads.'],
['`wait()` releases the lock of the object it is called on.', true, 'And reacquires it before returning.'],
['`Thread.sleep()` releases the locks held by the thread.', false, 'sleep keeps all locks — a common cause of contention.'],
['`notify()` wakes up all threads waiting on the object.', false, 'notify wakes one; notifyAll wakes all.'],
['A static synchronized method and a synchronized instance method of the same class can run at the same time in two threads.', true, 'They use different locks (class lock vs object lock).'],
['`volatile` makes `count++` thread-safe.', false, 'volatile gives visibility, not atomicity — use AtomicInteger or synchronized.'],
['With explicit locks, unlock() should be placed in a finally block.', true, 'So the lock is released even if an exception is thrown.'],
['A Condition is created from a Lock with `lock.newCondition()`.', true, 'Each lock can have several conditions.'],
['Static fields are serialized together with the object.', false, 'They belong to the class.'],
['A transient field has its default value after deserialization.', true, 'null, 0 or false (unless custom readObject sets it).'],
['The constructor of a Serializable class runs during deserialization.', false, 'Only the no-arg constructor of the first non-serializable superclass runs.'],
['Intermediate stream operations are executed only when a terminal operation is called.', true, 'They are lazy.'],
['A stream can be reused after collect().', false, 'IllegalStateException: stream has already been operated upon or closed.'],
['`Predicate<T>` has the method `boolean test(T t)`.', true, 'Used by filter.'],
['`Optional.of(null)` creates an empty Optional.', false, 'It throws NullPointerException; use ofNullable.'],
['A lambda can implement any interface.', false, 'Only functional interfaces (exactly one abstract method).'],
['Anonymous classes can declare constructors.', false, 'They have no name, so no constructor.'],
['A static nested class can access instance fields of the outer class directly.', false, 'It has no outer instance; it needs an object reference.'],
['Enum constants can be compared with ==.', true, 'Each constant is a single instance.'],
['`valueOf("X")` on an enum without constant X returns null.', false, 'It throws IllegalArgumentException.'],
['Decorator and the decorated object implement the same interface.', true, 'That is what allows wrapping transparently.'],
['Adapter adds new behaviour to an object while keeping its interface.', false, 'That is Decorator; Adapter changes the interface.'],
['Constructor injection is recommended for mandatory dependencies.', true, 'Also allows final fields (immutability).'],
['Spring beans are singletons by default.', true, 'One instance per application context.'],
['@BeforeAll runs before every test method.', false, '@BeforeEach does; @BeforeAll runs once per class.'],
['PreparedStatement protects against SQL injection.', true, 'Parameters are sent separately from the SQL text.'],
['executeQuery() is used for INSERT statements.', false, 'Use executeUpdate() — it returns the number of affected rows.'],
['High coupling and low cohesion are the goals of good design.', false, 'The opposite: low coupling, high cohesion.']
].map(([s, v, e], i) => ({ id: 'tf' + (i + 1), s, v, e }));

/* ---------- Matching ---------- */
J.P.match = [
{ title: 'Functional interface → abstract method', pairs: [['Supplier<T>', 'T get()'], ['Consumer<T>', 'void accept(T t)'], ['Predicate<T>', 'boolean test(T t)'], ['Function<T,R>', 'R apply(T t)'], ['BinaryOperator<T>', 'T apply(T a, T b)'], ['Runnable', 'void run()']] },
{ title: 'Design pattern → idea', pairs: [['Factory Method', 'a method chooses which subclass to instantiate'], ['Builder', 'build a complex object step by step, then build()'], ['Prototype', 'create objects by cloning a template'], ['Adapter', 'convert one interface into the one the client expects'], ['Decorator', 'wrap to add behaviour, same interface'], ['Observer', 'notify all subscribers when state changes'], ['Strategy', 'swap an algorithm at run time'], ['Chain of Responsibility', 'pass a request along handlers']] },
{ title: 'Need → collection class', pairs: [['fast index access, duplicates allowed', 'ArrayList'], ['frequent add/remove at both ends', 'LinkedList / ArrayDeque'], ['unique elements, no order needed', 'HashSet'], ['unique elements, always sorted', 'TreeSet'], ['unique elements, insertion order', 'LinkedHashSet'], ['key → value, sorted by key', 'TreeMap'], ['smallest element first', 'PriorityQueue']] },
{ title: 'Thread state → cause', pairs: [['NEW', 'created, start() not called yet'], ['RUNNABLE', 'running or ready to run'], ['BLOCKED', 'waiting to acquire a monitor lock'], ['WAITING', 'wait() or join() without timeout'], ['TIMED_WAITING', 'sleep(500)'], ['TERMINATED', 'run() has finished']] },
{ title: 'Nested class kind → creation', pairs: [['static nested', 'new Outer.Nested()'], ['inner (member)', 'outer.new Inner()'], ['local', 'new Local() inside the declaring method'], ['anonymous', 'new Runnable() { … }'], ['lambda', '() -> System.out.println("hi")']] },
{ title: 'Exception → checked or unchecked', pairs: [['IOException', 'checked'], ['NullPointerException', 'unchecked'], ['InterruptedException', 'checked (must catch around sleep)'], ['IllegalArgumentException', 'unchecked (bad argument)'], ['OutOfMemoryError', 'Error — don\'t catch'], ['SQLException', 'checked (database)']] },
{ title: 'JUnit / Mockito → purpose', pairs: [['@BeforeEach', 'fresh fixture before every test'], ['@BeforeAll', 'once before all tests'], ['assertThrows', 'expect an exception'], ['@CsvSource', 'rows of arguments for a parameterized test'], ['when(...).thenReturn(...)', 'stub a mock\'s answer'], ['verify(mock).save(x)', 'check an interaction happened']] },
{ title: 'Access modifier → widest visibility', pairs: [['private', 'same class only'], ['(no modifier)', 'same package'], ['protected', 'same package + subclasses anywhere'], ['public', 'everywhere']] }
];

/* ---------- Put in order ---------- */
J.P.order = [
{ title: '`new Manager()` (Manager extends Employee extends Person): order in which constructor BODIES finish', items: ['Object()', 'Person() body', 'Employee() body', 'Manager() body'], e: 'Each constructor calls super() first, so bodies run from the top of the hierarchy down.' },
{ title: 'Line 2 of the try block throws an IOException that is caught. Order of execution:', items: ['try: line 1', 'try: line 2 (throws)', 'catch (IOException e)', 'finally', 'code after try statement'], e: 'Line 3 of the try is skipped; finally always runs before continuing.' },
{ title: 'A typical thread life', items: ['NEW: new Thread(r)', 'RUNNABLE: start()', 'TIMED_WAITING: sleep(100)', 'RUNNABLE again', 'TERMINATED: run() ends'], e: 'A terminated thread cannot be started again.' },
{ title: 'JDBC: steps to query a database', items: ['DriverManager.getConnection(url, user, pass)', 'connection.prepareStatement(sql)', 'ps.setString(1, value)', 'ps.executeQuery()', 'while (rs.next()) read columns', 'close ResultSet, statement, connection'], e: 'Use try-with-resources to close automatically.' },
{ title: 'Producer `put()` with explicit locks', items: ['lock.lock()', 'while (full) notFull.await()', 'queue.add(item)', 'notEmpty.signal()', 'lock.unlock() in finally'], e: 'await releases the lock while waiting; unlock in finally guarantees release.' },
{ title: 'Build a stream pipeline', items: ['source: list.stream()', 'filter(e -> e.getSalary() > 100)', 'map(Employee::getName)', 'sorted()', 'collect(Collectors.toList())'], e: 'Source → intermediate (lazy) → one terminal operation.' },
{ title: 'Object-oriented development (course methodology)', items: ['Analysis: understand the domain and requirements', 'Domain modelling: nouns → concepts and attributes', 'Design: classes, relations, patterns, layers', 'Implementation in Java', 'Iterate'], e: 'Analysis → design → implementation, iteratively.' },
{ title: 'JUnit 5 lifecycle for a class with one test', items: ['@BeforeAll', 'new test-class instance', '@BeforeEach', '@Test method', '@AfterEach', '@AfterAll'], e: 'Each test runs on a fresh instance between BeforeEach and AfterEach.' }
];

/* ---------- Fill in the blank ---------- */
J.P.fill = [
{ c: 'public class Employee ___ Comparable<Employee> { … }', a: ['implements'], e: 'Classes implement interfaces.' },
{ c: 'public class Manager ___ Employee { … }', a: ['extends'], e: 'Classes extend classes.' },
{ c: 'public Manager(String n, int s) { ___(n, s); bonus = 0; }', a: ['super'], e: 'Call the superclass constructor first.' },
{ c: 'public interface Shape { ___ double perimeter() { return 0; } }', a: ['default'], e: 'A method with a body in an interface must be default (or static/private).' },
{ c: 'public void read(String f) ___ IOException { … }', a: ['throws'], e: '`throws` declares; `throw` throws.' },
{ c: 'if (amount < 0) ___ new IllegalArgumentException("negative");', a: ['throw'], e: '`throw` an exception object.' },
{ c: 'public static <T ___ Comparable<T>> T max(List<T> list)', a: ['extends'], e: 'Bounds always use extends (even for interfaces).' },
{ c: 'static void addInts(List<? ___ Integer> list) { list.add(1); }', a: ['super'], e: 'Consumer → super (PECS).' },
{ c: 'public ___ void deposit(int sum) { amount += sum; }   // only one thread at a time', a: ['synchronized'], e: 'Locks the object\'s monitor.' },
{ c: 'while (queue.isEmpty()) ___;   // inside a synchronized method', a: ['wait()', 'this.wait()'], e: 'wait() releases the lock and waits for notify.' },
{ c: 'lock.lock(); try { … } ___ { lock.unlock(); }', a: ['finally'], e: 'Always release the lock.' },
{ c: 'private ___ String password;   // not serialized', a: ['transient'], e: 'transient fields are skipped.' },
{ c: 'class Person ___ Serializable { … }', a: ['implements'], e: 'Serializable is a (marker) interface.' },
{ c: 'Thread t = new Thread(task); t.___();   // begin execution in a new thread', a: ['start'], e: 'start(), not run().' },
{ c: 'list.stream().___(s -> s.length() > 3).count();', a: ['filter'], e: 'filter takes a Predicate.' },
{ c: 'names.forEach(System.out___println);', a: ['::'], e: 'Method reference operator.' },
{ c: 'Optional<String> o = Optional.___(maybeNull);   // may be null', a: ['ofNullable'], e: 'of(null) would throw NPE.' },
{ c: 'Outer.Inner in = outer.___ Inner();', a: ['new'], e: 'outerObject.new Inner() creates an inner object.' },
{ c: '@Override public int ___() { return Objects.hash(id); }', a: ['hashCode'], e: 'Override hashCode together with equals.' },
{ c: 'ResultSet rs = ps.___();   // SELECT', a: ['executeQuery'], e: 'executeUpdate is for INSERT/UPDATE/DELETE.' },
{ c: 'when(repo.count(7)).___(3);', a: ['thenReturn'], e: 'Mockito stubbing.' },
{ c: 'Iterator<String> it = set.iterator(); while (it.___()) System.out.println(it.next());', a: ['hasNext'], e: 'Check before next().' }
];

/* ---------- Coding problems (Part 2 style) ---------- */
J.P.coding = [
{ title: 'Column averages of an m × n matrix', src: 'Test 6 / Tests 3–4', p: 'Write a method that, given an m x n integer matrix, returns an array containing the averages on each column.',
  s: `public static double[] columnAverages(int[][] matrix) {
    int rows = matrix.length;
    int cols = rows > 0 ? matrix[0].length : 0;
    double[] avg = new double[cols];
    for (int c = 0; c < cols; c++) {
        double sum = 0;                 // double → no integer division
        for (int r = 0; r < rows; r++) {
            sum += matrix[r][c];
        }
        avg[c] = sum / rows;
    }
    return avg;
}`, k: ['outer loop over columns, inner over rows', 'double sum (avoid integer division)', 'handle empty matrix', 'return double[] of length n'] },
{ title: 'Order: LinkedList → HashSet → TreeSet', src: 'Test 6 / Tests 3–4', p: 'An order is characterized by orderId, list of products, total sum and timestamp. In main add 3 orders to a LinkedList, then add them to a HashSet (duplicate orders should be removed automatically) then add them to a TreeSet. Implement class Order (with all required methods so no exceptions are thrown) and main.',
  s: `import java.util.*;

public class Order implements Comparable<Order> {
    private final String orderId;
    private final List<String> products;
    private final double totalSum;
    private final long timestamp;

    public Order(String orderId, List<String> products, double totalSum, long timestamp) {
        this.orderId = orderId;
        this.products = new ArrayList<>(products);   // defensive copy
        this.totalSum = totalSum;
        this.timestamp = timestamp;
    }

    @Override
    public boolean equals(Object o) {                // needed by HashSet
        if (this == o) return true;
        if (!(o instanceof Order)) return false;
        return orderId.equals(((Order) o).orderId);
    }

    @Override
    public int hashCode() {                          // same field as equals
        return Objects.hash(orderId);
    }

    @Override
    public int compareTo(Order other) {              // needed by TreeSet
        return orderId.compareTo(other.orderId);     // consistent with equals
    }

    @Override
    public String toString() {
        return "Order{" + orderId + ", " + products + ", " + totalSum + ", " + timestamp + "}";
    }

    public static void main(String[] args) {
        List<Order> list = new LinkedList<>();
        list.add(new Order("O2", List.of("pen"), 5.0, System.currentTimeMillis()));
        list.add(new Order("O1", List.of("book", "bag"), 70.5, System.currentTimeMillis()));
        list.add(new Order("O2", List.of("pen"), 5.0, System.currentTimeMillis())); // duplicate

        Set<Order> set = new HashSet<>(list);     // duplicate O2 removed
        Set<Order> sorted = new TreeSet<>(set);   // sorted by orderId

        System.out.println(list.size() + " " + set.size()); // 3 2
        System.out.println(sorted);
    }
}`, k: ['equals + hashCode on the same field(s) → HashSet removes duplicates', 'implements Comparable<Order> → TreeSet works (no ClassCastException)', 'compareTo consistent with equals', 'toString for printing', 'main: LinkedList → new HashSet<>(list) → new TreeSet<>(set)'] },
{ title: 'Store with explicit locks (producer–consumer)', src: 'Test 6 / Test 3', p: 'A producer thread continuously adds orders to the store (limited to only 5 orders) and a consumer thread continuously removes orders from the store. Implement only the store class, taking into consideration the synchronization between producer and consumer threads. Use explicit locks and conditions.',
  s: `import java.util.*;
import java.util.concurrent.locks.*;

public class Store {
    private static final int CAPACITY = 5;
    private final Queue<Order> orders = new LinkedList<>();
    private final Lock lock = new ReentrantLock();
    private final Condition notFull = lock.newCondition();
    private final Condition notEmpty = lock.newCondition();

    public void addOrder(Order order) throws InterruptedException {
        lock.lock();
        try {
            while (orders.size() == CAPACITY) {
                notFull.await();          // releases the lock while waiting
            }
            orders.add(order);
            notEmpty.signal();            // wake a waiting consumer
        } finally {
            lock.unlock();
        }
    }

    public Order removeOrder() throws InterruptedException {
        lock.lock();
        try {
            while (orders.isEmpty()) {
                notEmpty.await();
            }
            Order o = orders.poll();
            notFull.signal();             // wake a waiting producer
            return o;
        } finally {
            lock.unlock();
        }
    }
}`, k: ['ReentrantLock + two Conditions (notFull, notEmpty)', 'lock() … try … finally unlock()', 'while (not condition) await() — not if', 'signal the opposite condition after changing the queue', 'capacity 5 constant'] },
{ title: 'Same store with synchronized / wait / notifyAll', src: 'Test 2 (Runway)', p: 'Implement the bounded store/runway (capacity 5) using implicit locks (synchronized, wait, notifyAll).',
  s: `import java.util.*;

public class Runway {
    private final Queue<Flight> runway = new LinkedList<>();
    private final int capacity = 5;

    public synchronized void addFlight(Flight f) throws InterruptedException {
        while (runway.size() == capacity) {
            wait();
        }
        runway.add(f);
        notifyAll();
    }

    public synchronized Flight removeFlight() throws InterruptedException {
        while (runway.isEmpty()) {
            wait();
        }
        Flight f = runway.poll();
        notifyAll();
        return f;
    }
}`, k: ['synchronized methods (object lock)', 'while + wait()', 'notifyAll() after each change', 'InterruptedException declared'] },
{ title: 'Set matrix zeros', src: 'Test 1', p: 'Given an m x n integer matrix (m, n > 0), if an element is 0, set its entire row and column to 0s.',
  s: `public static void setZeros(int[][] m) {
    boolean[] rows = new boolean[m.length];
    boolean[] cols = new boolean[m[0].length];
    for (int i = 0; i < m.length; i++)
        for (int j = 0; j < m[0].length; j++)
            if (m[i][j] == 0) { rows[i] = true; cols[j] = true; }
    for (int i = 0; i < m.length; i++)
        for (int j = 0; j < m[0].length; j++)
            if (rows[i] || cols[j]) m[i][j] = 0;
}`, k: ['first pass: only remember zero rows/columns', 'second pass: write zeros', 'don\'t write zeros during the first pass (would spread)'] },
{ title: 'Column with the largest sum', src: 'Test 2', p: 'Write a method that returns the index of the column with the largest sum in an m x n matrix.',
  s: `public static int columnWithLargestSum(int[][] m) {
    int best = 0;
    long bestSum = Long.MIN_VALUE;
    for (int c = 0; c < m[0].length; c++) {
        long sum = 0;
        for (int[] row : m) sum += row[c];
        if (sum > bestSum) { bestSum = sum; best = c; }
    }
    return best;
}`, k: ['iterate columns', 'start from MIN_VALUE (sums can be negative)', 'return index, not sum'] },
{ title: 'Generic binary search tree with nested Node', src: 'Test 1', p: 'Implement a generic binary search tree BinaryTree<T> using Node<T> as a nested class. Implement class Node, and in class BinaryTree implement the method that adds a new node with value T.',
  s: `public class BinaryTree<T extends Comparable<T>> {
    private Node<T> root;

    private static class Node<T> {
        T value;
        Node<T> left, right;
        Node(T value) { this.value = value; }
    }

    public void add(T value) {
        root = add(root, value);
    }

    private Node<T> add(Node<T> current, T value) {
        if (current == null) return new Node<>(value);
        int cmp = value.compareTo(current.value);
        if (cmp < 0) current.left = add(current.left, value);
        else if (cmp > 0) current.right = add(current.right, value);
        // cmp == 0: duplicate, ignore
        return current;
    }
}`, k: ['bound T extends Comparable<T>', 'private static nested Node<T>', 'recursive insert returning the subtree root', 'left if smaller, right if larger, ignore equal'] }
];
