/* practice-extra.js — clearer explanations + a concept diagram (k) for every practice item */
{
const P = J.P;
/* code output → concept */
const OK = { o1: 'b-immutable', o2: 'b-equality', o3: 'wrappers', o4: 'inheritance', o5: 'b-binding', o6: 'b-overload', o7: 'static-final', o8: 'try-catch', o9: 'propagation', o10: 'try-catch', o11: 'inner', o12: 'enums', o13: 'erasure', o14: 'lists', o15: 'hashing', o16: 'hashing', o17: 'sets', o18: 'maps', o19: 'queues', o20: 'iterator', o21: 'streams', o22: 'streams', o23: 'streams', o24: 'optional', o25: 'streams', o26: 'threads', o27: 'threads', o28: 'serialization', o29: 'default-methods', o30: 'checked' };
P.output.forEach(q => q.k = OK[q.id]);

/* true / false: concept + full explanation (same order as practice-data.js) */
const TF = [
['interfaces', 'False. An interface is only a contract — it has no state to initialise and can never be instantiated with new, so constructors make no sense there.'],
['b-abs-iface', 'True. Java allows exactly one superclass (extends) but any number of interfaces (implements), e.g. class Duck extends Animal implements Flyable, Swimmable.'],
['access', 'True. protected = same package + subclasses. A subclass in another package can use the member through inheritance (on its own objects).'],
['polymorphism', 'False. Private methods are not inherited, so a subclass method with the same name is a brand-new method, not an override (no dynamic binding).'],
['inheritance', 'False. Constructors are never inherited. Each subclass writes its own constructors and chains to the superclass with super(...).'],
['checked', 'True. RuntimeException and all its subclasses (NullPointerException, ArithmeticException…) are unchecked — the compiler does not force you to handle them.'],
['checked', 'False. IOException extends Exception (not RuntimeException), so it is checked: you must catch it or declare it with throws.'],
['try-catch', 'True. finally runs after the return value is computed but before the method actually returns to its caller.'],
['erasure', 'False. Because of type erasure the object is just an ArrayList at run time; the <String> exists only for the compiler.'],
['wildcards', 'False. Generics are invariant: List<Integer> is not a List<Number>, otherwise you could add a Double to a list of Integers. Use List<? extends Number>.'],
['wildcards', 'True. Arrays are covariant: an Integer[] can be assigned to Object[]. Storing a wrong type is then caught only at run time (ArrayStoreException).'],
['hashing', 'False. A correct HashSet never keeps two equal elements. It only happens when hashCode is not overridden consistently with equals, so equal objects land in different buckets.'],
['sets', 'False. TreeSet is a red-black tree: it places elements with compareTo (or a Comparator) and never calls hashCode.'],
['maps', 'False. Map is a separate hierarchy (key → value pairs). List, Set and Queue extend Collection; Map does not.'],
['lists', 'True. ArrayList.get(i) indexes an array directly (O(1)); LinkedList.get(i) must walk the nodes one by one (O(n)).'],
['iterator', 'False. remove() deletes the element returned by the last next(), and may be called only once per next(); a second call throws IllegalStateException.'],
['threads', 'False. run() just executes the code in the current thread. Only start() creates a new thread, which then calls run().'],
['threads', 'False. The JVM keeps running until all user (non-daemon) threads have finished, even after main returns.'],
['wait-notify', 'True. wait() releases the monitor of the object it is called on (so others can change the condition) and re-acquires it before returning.'],
['wait-notify', 'False. sleep() pauses the thread but keeps every lock it holds — other threads needing those locks stay blocked.'],
['wait-notify', 'False. notify() wakes only one waiting thread (chosen by the JVM); notifyAll() wakes all of them.'],
['sync', 'True. static synchronized methods use the class lock, synchronized instance methods use the object lock. They are different locks, so they don\'t block each other.'],
['deadlock', 'False. volatile only guarantees visibility. count++ is still read-add-write, so updates can be lost; use synchronized or AtomicInteger.'],
['locks', 'True. Unlike synchronized, an explicit Lock is not released automatically; unlock() in finally guarantees release even when an exception is thrown.'],
['locks', 'True. lock.newCondition() creates a Condition bound to that lock; a lock may have several (e.g. notFull and notEmpty).'],
['serialization', 'False. Static fields belong to the class, not to the object\'s state, so they are never written to the stream.'],
['serialization', 'True. transient fields are skipped when writing; after reading they hold their default value (null, 0, false) unless a custom readObject sets them.'],
['ser-inherit', 'False. Serializable classes are restored without running their constructors. Only the no-arg constructor of the first non-serializable superclass runs.'],
['streams', 'True. Intermediate operations are lazy: they only describe the pipeline. Nothing is processed until a terminal operation (collect, forEach, count…) is called.'],
['streams', 'False. A stream can be consumed only once. Using it again throws IllegalStateException; create a new stream from the source instead.'],
['func-ifaces', 'True. Predicate<T> has the single abstract method boolean test(T t). That is why stream.filter accepts a Predicate.'],
['optional', 'False. Optional.of(null) throws NullPointerException. Use Optional.ofNullable(value) when the value may be null.'],
['lambdas', 'False. A lambda can only implement a functional interface — one with exactly one abstract method — so the compiler knows which method it is.'],
['anonymous', 'False. An anonymous class has no name, so it cannot declare a constructor (it can use an instance initializer block instead).'],
['nested-kinds', 'False. A static nested class has no enclosing instance, so it can only reach outer instance fields through an explicit object reference.'],
['enums', 'True. Each enum constant is a single object created once, so reference comparison with == is safe and idiomatic.'],
['enums', 'False. valueOf throws IllegalArgumentException when no constant has that name — it never returns null.'],
['decorator', 'True. A decorator implements the same interface as the object it wraps, so clients can use either one interchangeably.'],
['adapter', 'False. Adding behaviour while keeping the interface is Decorator. Adapter converts one interface into a different one that the client expects.'],
['di', 'True. Mandatory dependencies are passed in the constructor, so the object is always complete and the fields can be final (immutable).'],
['spring', 'True. Without @Scope, a Spring bean is a singleton: the application context creates one instance and shares it.'],
['junit', 'False. @BeforeEach runs before every test; @BeforeAll runs once before all tests of the class.'],
['prepared', 'True. Parameters are sent separately from the SQL text, so user input is never interpreted as SQL code.'],
['jdbc', 'False. executeQuery is for SELECT and returns a ResultSet. INSERT/UPDATE/DELETE use executeUpdate, which returns the number of affected rows.'],
['b-cohesion', 'False. The goal is the opposite: HIGH cohesion (focused classes) and LOW coupling (few dependencies between classes).']];
P.tf.forEach((x, i) => { if (TF[i]) { x.k = TF[i][0]; x.e = TF[i][1]; } });

/* fill in the blank */
const FL = [
['interfaces', 'A class uses `implements` for interfaces (and `extends` for a superclass). Comparable<Employee> is an interface.'],
['inheritance', 'A class inherits from another class with `extends`; Java allows only one superclass.'],
['inheritance', '`super(n, s)` calls the superclass constructor and must be the first statement, so Employee\'s part is initialised before Manager\'s.'],
['default-methods', 'An interface method with a body must be marked `default` (or be static/private); then implementing classes inherit it.'],
['checked', '`throws` in the method header declares a checked exception the method may pass to its caller. (`throw` without s actually throws.)'],
['custom-exc', '`throw` raises an exception object. Here the method refuses a negative amount by throwing IllegalArgumentException.'],
['generic-methods', 'Bounds always use `extends`, even when the bound is an interface like Comparable<T>.'],
['wildcards', 'The method adds Integers, so the list is a consumer: `? super Integer` (PECS — Consumer Super).'],
['sync', '`synchronized` makes the thread acquire the object\'s lock, so only one thread at a time can run the method.'],
['wait-notify', '`wait()` releases the lock and suspends the thread until another thread calls notify/notifyAll; the while loop re-checks the condition.'],
['locks', 'The lock must be released even if an exception occurs, so unlock() goes in `finally`.'],
['serialization', '`transient` excludes the field from serialization; after reading it has its default value.'],
['serialization', 'Serializable is a (marker) interface, so the class `implements` it.'],
['threads', '`start()` creates a new thread that runs the task. Calling run() would execute it in the current thread.'],
['streams', '`filter` keeps the elements for which the Predicate returns true; count then counts them.'],
['lambdas', '`::` is the method reference operator: System.out::println means x -> System.out.println(x).'],
['optional', '`ofNullable` creates an empty Optional for null; Optional.of(null) would throw NullPointerException.'],
['inner', 'An inner object is created through an outer object: `outer.new Inner()`; outer becomes Inner\'s enclosing instance.'],
['hashing', '`hashCode` must be overridden together with equals and use the same fields, so equal objects get equal hash codes.'],
['jdbc', '`executeQuery` runs a SELECT and returns a ResultSet; executeUpdate is for INSERT/UPDATE/DELETE.'],
['mockito', '`thenReturn` completes Mockito stubbing: whenever count(7) is called, the mock answers 3.'],
['iterator', '`hasNext` checks whether another element exists before next() is called; otherwise next() would throw NoSuchElementException.']];
P.fill.forEach((x, i) => { if (FL[i]) { x.k = FL[i][0]; x.e = FL[i][1]; } });

/* match: concept + why for each pair */
const MW = [
['b-lambda', ['Supplier produces a value from nothing: get().', 'Consumer takes a value and returns nothing: accept(t).', 'Predicate tests a value: test(t) returns boolean.', 'Function transforms T into R: apply(t).', 'BinaryOperator combines two T values into one T.', 'Runnable is the classic functional interface for threads: run().']],
['b-patterns', ['Factory Method hides `new` behind a method that picks the class.', 'Builder collects parts step by step, then build() creates the object.', 'Prototype copies an existing object instead of constructing from scratch.', 'Adapter translates between incompatible interfaces.', 'Decorator wraps an object with the same interface and adds behaviour.', 'Observer keeps a list of subscribers and notifies all of them.', 'Strategy puts each algorithm in its own class so it can be swapped.', 'Chain of Responsibility forwards a request from handler to handler.']],
['b-collections', ['ArrayList is array-backed: O(1) get(i).', 'LinkedList/ArrayDeque are O(1) at both ends.', 'HashSet: O(1) operations, no order.', 'TreeSet keeps elements sorted (red-black tree).', 'LinkedHashSet remembers insertion order.', 'TreeMap keeps keys sorted.', 'PriorityQueue always removes the smallest element first.']],
['lifecycle', ['NEW: the Thread object exists but start() wasn\'t called.', 'RUNNABLE: running or ready to be scheduled.', 'BLOCKED: waiting to get a monitor lock (synchronized).', 'WAITING: wait() or join() without a timeout.', 'TIMED_WAITING: sleep or a timed wait/join.', 'TERMINATED: run() has finished.']],
['nested-kinds', ['Static nested classes need no outer object.', 'Inner classes need an outer object: outer.new Inner().', 'Local classes exist only inside their method/block.', 'Anonymous classes are declared and created in one expression.', 'A lambda implements a functional interface (Runnable here).']],
['b-checked', ['IOException is checked — catch or declare.', 'NullPointerException is a RuntimeException — unchecked.', 'InterruptedException is checked — that is why sleep needs try/catch.', 'IllegalArgumentException is a RuntimeException — unchecked.', 'Errors signal JVM problems — don\'t catch them.', 'SQLException is checked — every JDBC call must handle it.']],
['junit', ['@BeforeEach builds a fresh fixture before every test.', '@BeforeAll runs once for the whole class.', 'assertThrows checks that a lambda throws the given exception.', '@CsvSource feeds rows of values to a @ParameterizedTest.', 'when/thenReturn tells a mock what to answer.', 'verify checks that a call happened on a mock.']],
['access', ['private: visible only in the declaring class.', 'No modifier: package-private.', 'protected: package + subclasses in any package.', 'public: visible everywhere.']]];
P.match.forEach((m, i) => { if (MW[i]) { m.k = MW[i][0]; m.why = MW[i][1]; } });

const OD = ['inheritance', 'try-catch', 'lifecycle', 'jdbc', 'locks', 'streams', 'ooad', 'junit'];
P.order.forEach((o, i) => o.k = OD[i]);

const CK = [null, 'sets', 'locks', 'wait-notify', null, null, 'sets'];
P.coding.forEach((c, i) => c.kc = CK[i]);

/* theory prompts → concept with the best diagram */
const TK = { 'Concurrency in Java — basic concepts': 'b-threads', 'LinkedList in Java — when to use, methods': 'lists', '"protected" modifier in Java': 'access', 'Anonymous classes in Java — syntax, examples': 'anonymous', 'Default methods in interfaces — definition, examples': 'default-methods', 'Checked vs unchecked exceptions': 'b-checked', 'Difference between abstract classes and interfaces': 'b-abs-iface', 'Generics in Java — motivation, syntax': 'generics', 'List interface — usage, methods': 'lists', 'Serialization in Java': 'serialization', 'Event-driven programming paradigm': 'observer', 'Optional class — motivation, methods': 'optional', 'Iterator interface — usage, methods': 'iterator', 'Set interface — usage, methods': 'sets', 'Coupling and cohesion': 'b-cohesion', 'Comparable<T> interface — motives, methods': 'comparable', 'Exception mechanism in Java': 'propagation', 'Map interface — usage, implementing classes': 'maps', 'Hashtable data structure — structure, usage, advantages': 'hashing', 'Functional programming — basic concepts': 'b-pure', 'Implicit object locks in Java': 'monitor', '"final" modifier in Java': 'static-final', 'Types of nested classes — syntax, examples': 'nested-kinds', 'Type erasure': 'erasure', 'Thread life cycle': 'lifecycle', 'Creating threads: Thread vs Runnable; user vs daemon threads': 'threads', 'wait / notify and the producer–consumer problem': 'wait-notify', 'Explicit locks and executors': 'locks', 'transient, and serialization with inheritance': 'ser-inherit', 'Streams — creation, intermediate operations, terminal operations': 'streams', 'Main functional interfaces': 'func-ifaces', 'Lambda expressions and method references': 'lambdas', 'Enumerations — motivation and basics': 'enums', 'Polymorphism, overriding vs overloading': 'b-overload', 'Relationships between classes': 'relations', 'equals and hashCode': 'b-equality', 'Design patterns — motivation and categories': 'b-patterns', 'Builder pattern': 'builder', 'Observer pattern': 'observer', 'Adapter and Decorator patterns': 'decorator', 'Factory Method and Strategy patterns': 'factory', 'Dependency injection and Inversion of Control': 'b-di', 'Immutable classes and records': 'b-immutable', 'Unit testing with JUnit and Mockito': 'mockito', 'JDBC, PreparedStatement and DAO': 'jdbc' };
P.theory.forEach(t => t.kc = TK[t.q]);
}
