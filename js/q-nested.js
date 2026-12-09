J.addQ('nested', [
['nested-kinds', 'Which are kinds of nested classes in Java?', [
  ['Static nested (member) classes', 1, 'Declared with static inside a class body.'],
  ['Inner (non-static member) classes', 1, 'Tied to an outer object.'],
  ['Local classes', 1, 'Declared inside a method or block.'],
  ['Anonymous classes', 1, 'Declared and instantiated in one expression.']],
 'Four kinds: static nested, inner, local, anonymous.'],
['inner', 'About inner (non-static member) classes:', [
  ['An inner object holds a hidden reference to the outer object that created it', 1, 'Correct: `Outer.this`.'],
  ['An inner object can be created in a static method of Outer with just `new Inner()`', 0, 'Wrong: it needs an enclosing Outer instance, and static methods have none.'],
  ['From outside it is created with `outerObj.new Inner()`', 1, 'Correct.'],
  ['It can read the outer object\'s private fields', 1, 'Correct.']],
 'Inner object = linked to one outer object.'],
['inner', 'Inside an inner class method, how do you refer explicitly to the outer object?', [
  ['`Outer.this`', 1, 'Correct: e.g. `BankAccount.this.balance`.'],
  ['`super`', 0, 'super refers to the inner class\'s own superclass.'],
  ['`outer`', 0, 'Not a keyword; the hidden field has no usable name.'],
  ['`this`', 0, 'this is the inner object itself.']],
 'OuterClassName.this.'],
['inner', 'How is the hidden outer reference set?', [
  ['The compiler adds a constructor parameter and passes `this` when the inner object is created', 1, 'Correct: `new InterestAdder(this, rate)` behind the scenes.'],
  ['The JVM finds the outer object at run time by searching the heap', 0, 'Wrong.'],
  ['The programmer must always pass it manually', 0, 'Wrong: it\'s automatic.'],
  ['Static nested classes get it too', 0, 'Wrong: they have no outer reference.']],
 'Compiler-generated constructor parameter.'],
['nested-kinds', 'Why make a linked list\'s `Node` a private static nested class?', [
  ['To hide implementation details from users of the list', 1, 'Correct.'],
  ['Because Node needs access to a particular list object', 0, 'Wrong: being static means it does NOT need one.'],
  ['To avoid name clashes with other Node classes', 1, 'Correct: the outer class acts as a namespace (LinkedList.Node).'],
  ['To save memory: no hidden outer reference per node', 1, 'Correct.']],
 'Static nested = helper class without outer object.'],
['nested-kinds', 'How do you create a public static nested class `Geo.Point` from another class?', [
  ['`new Geo.Point()`', 1, 'Correct: no Geo object needed.'],
  ['`geo.new Point()`', 0, 'That syntax is for inner (non-static) classes.'],
  ['`new Point()` without import or qualification', 0, 'The simple name is not visible outside Geo without an import.'],
  ['`Geo.new Point()`', 0, 'Invalid syntax.']],
 'Static nested: new Outer.Nested().'],
['anonymous', 'About anonymous classes:', [
  ['Syntax: `new SuperType(args) { body }`', 1, 'Correct.'],
  ['They can declare their own constructor', 0, 'Wrong: no name, so no constructor (an initializer block can be used).'],
  ['SuperType can be an interface or a class', 1, 'Correct: implements the interface or extends the class.'],
  ['An anonymous class can implement two interfaces at once', 0, 'Wrong: exactly one supertype.']],
 'Anonymous = one-off class + object in one expression.'],
['anonymous', '`new Thread("worker") { public void run() { … } }` — what does this create?', [
  ['An object of an anonymous subclass of Thread', 1, 'Correct.'],
  ['The argument "worker" is passed to Thread\'s constructor', 1, 'Correct: args go to the superclass constructor.'],
  ['A new interface', 0, 'Wrong.'],
  ['The thread starts automatically', 0, 'Wrong: you still need to call start().']],
 'Anonymous class extending a class.'],
['anonymous', 'When is an anonymous class a better choice than a lambda?', [
  ['When the interface has more than one abstract method', 1, 'Correct: lambdas only work for functional interfaces.'],
  ['When you need to extend a class (not an interface)', 1, 'Correct.'],
  ['When you need fields/state inside the implementation', 1, 'Correct.'],
  ['Never — lambdas can do everything', 0, 'Wrong.']],
 'Lambdas only for functional interfaces.'],
['nested-kinds', 'A local or anonymous class uses a local variable `rate` of the enclosing method. Which are true?', [
  ['`rate` must be final or effectively final', 1, 'Correct.'],
  ['`rate` may be reassigned later in the method', 0, 'Wrong: then it is not effectively final → compile error.'],
  ['The class captures a copy of the value', 1, 'Correct: the method may finish before the class uses it.'],
  ['Lambdas follow the same rule', 1, 'Correct.']],
 'Captured locals must be effectively final.'],
['nested-kinds', 'Why must captured local variables be effectively final?', [
  ['The local class keeps a copy; the original variable disappears when the method returns', 1, 'Correct: a changing value would make the copy inconsistent.'],
  ['Because local classes are static', 0, 'Wrong.'],
  ['Because they live on the heap', 0, 'Locals live on the stack — that is the point.'],
  ['To make the code thread-safe', 0, 'Not the reason.']],
 'Copies only make sense if the value never changes.'],
['nested-kinds', 'Which access modifiers can a local class have?', [
  ['None — local classes cannot be public/private/protected', 1, 'Correct: their scope is already the enclosing block.'],
  ['private', 0, 'Not allowed.'],
  ['public', 0, 'Not allowed.'],
  ['They are visible only in the block where declared', 1, 'Correct.']],
 'Local class scope = its block.'],
['inner', 'Why is an Iterator usually implemented as an inner class of the collection?', [
  ['It needs access to the collection\'s private structure (nodes, array)', 1, 'Correct.'],
  ['Several iterators can exist for one collection', 1, 'Correct: each inner object has its own cursor.'],
  ['The implementation stays hidden from clients', 1, 'Correct: clients see only the Iterator interface.'],
  ['Inner classes are faster than other classes', 0, 'Wrong.']],
 'Inner class = privileged access to the outer object.'],
['lambdas', 'Which are valid lambdas for `Comparator<String>`?', [
  ['(a, b) -> a.length() - b.length()', 1, 'Valid: two parameters, int result.'],
  ['(String a, String b) -> { return a.compareTo(b); }', 1, 'Valid: explicit types and block body.'],
  ['a -> a.length()', 0, 'Invalid: compare needs two parameters.'],
  ['String::compareTo', 1, 'Valid: method reference to an instance method of an arbitrary object.']],
 'The lambda\'s shape must match the single abstract method.'],
['lambdas', 'Match method references to lambdas:', [
  ['`System.out::println` ≡ `x -> System.out.println(x)`', 1, 'Instance method of a particular object.'],
  ['`String::length` ≡ `s -> s.length()`', 1, 'Instance method of an arbitrary object.'],
  ['`ArrayList::new` ≡ `() -> new ArrayList<>()`', 1, 'Constructor reference.'],
  ['`Math::max` ≡ `(a, b) -> Math.max(a, b)`', 1, 'Static method reference.']],
 'Four kinds of method references.'],
['lambdas', 'Which lambda syntaxes are valid?', [
  ['`x -> x * 2`', 1, 'One parameter, no parentheses needed.'],
  ['`(x, y) -> x + y`', 1, 'Two parameters need parentheses.'],
  ['`() -> System.out.println("hi")`', 1, 'No parameters: empty parentheses.'],
  ['`x, y -> x + y`', 0, 'Invalid: several parameters must be in parentheses.']],
 'Parentheses required for 0 or 2+ parameters.'],
['lambdas', 'In a lambda with a block body that returns a value, you must…', [
  ['Use `return`', 1, 'Correct: `(a, b) -> { return a + b; }`.'],
  ['End statements with `;`', 1, 'Correct inside a block.'],
  ['Declare the parameter types', 0, 'Optional — they are usually inferred.'],
  ['Name the lambda', 0, 'Lambdas are anonymous.']],
 'Expression body returns implicitly; block body needs return.'],
['lambdas', 'Inside a lambda, `this` refers to…', [
  ['The enclosing object (where the lambda is written)', 1, 'Correct: lambdas don\'t create a new scope for this.'],
  ['The lambda object itself', 0, 'That is how anonymous classes behave, not lambdas.'],
  ['null', 0, 'Wrong.'],
  ['The functional interface', 0, 'Wrong.']],
 'Lambda this = enclosing instance; anonymous class this = itself.'],
['lambdas', '`Arrays.sort(roster, Product::compareByPrice)` where compareByPrice is `static int compareByPrice(Product a, Product b)`. Which is true?', [
  ['It is a reference to a static method', 1, 'Correct.'],
  ['It is equivalent to `(a, b) -> Product.compareByPrice(a, b)`', 1, 'Correct.'],
  ['compareByPrice must be named `compare`', 0, 'Wrong: only the shape must match Comparator.compare.'],
  ['It needs a Product object to call', 0, 'Wrong: static.']],
 'Method refs only need matching parameter/return shapes.'],
['lambdas', 'Why are lambdas preferred over anonymous classes for functional interfaces?', [
  ['Much less code (no interface/method name, no types)', 1, 'Correct.'],
  ['They express just the behaviour', 1, 'Correct.'],
  ['They can implement interfaces with many abstract methods', 0, 'Wrong: only one.'],
  ['They can have fields', 0, 'Wrong: lambdas have no state of their own.']],
 'Lambda = concise anonymous function.'],
['anonymous', 'What is printed?', [
  ['Hi from anon', 1, 'Correct: the anonymous class overrides greet().'],
  ['Hi from base', 0, 'Wrong: the override wins.'],
  ['Compile error', 0, 'Valid code.'],
  ['nothing', 0, 'greet() is called.']],
 'Anonymous subclasses can override methods.',
 `class Base { void greet() { System.out.println("Hi from base"); } }
Base b = new Base() { void greet() { System.out.println("Hi from anon"); } };
b.greet();`],
['inner', 'What is printed?', [
  ['20', 1, 'Correct: the inner object reads the outer object\'s private x through Outer.this.'],
  ['10', 0, 'Wrong.'],
  ['0', 0, 'Wrong.'],
  ['Compile error: x is private', 0, 'Inner classes can access outer private members.']],
 'Inner classes see private outer members.',
 `class Outer {
    private int x = 10;
    class Inner { int get() { return x * 2; } }
}
Outer o = new Outer();
Outer.Inner i = o.new Inner();
System.out.println(i.get());`],
['nested-kinds', 'Which statement about a static nested class is true?', [
  ['It can access private static members of the outer class', 1, 'Correct.'],
  ['It can access instance fields of the outer class directly', 0, 'Wrong: it has no outer object; it needs an explicit reference.'],
  ['It can have its own static and instance members', 1, 'Correct.'],
  ['It can be private', 1, 'Correct: e.g. private static class Node.']],
 'Static nested = top-level class living in another class\'s namespace.'],
['nested-kinds', 'A static factory returns `new DocumentImpl()` where DocumentImpl is a private static nested class extending Document. What is gained?', [
  ['Clients never see the implementation class', 1, 'Correct.'],
  ['The implementation can be replaced without affecting clients', 1, 'Correct.'],
  ['Clients can subclass DocumentImpl', 0, 'Wrong: it is private.'],
  ['Clients work with the Document type', 1, 'Correct.']],
 'Hiding implementation with private nested classes.'],
['lambdas', 'Which interfaces can be the target of a lambda?', [
  ['Runnable', 1, 'One abstract method: run().'],
  ['Comparator<T>', 1, 'One abstract method: compare() (equals is from Object, not counted).'],
  ['Predicate<T>', 1, 'One abstract method: test().'],
  ['List<E>', 0, 'Many abstract methods.']],
 'Functional interfaces only.'],
['lambdas', '`interface CheckProduct { boolean test(Product p); }` Which compile?', [
  ['`CheckProduct c = p -> p.getPrice() > 55;`', 1, 'Correct.'],
  ['`CheckProduct c = (Product p) -> p.getPrice() > 55;`', 1, 'Correct with explicit type.'],
  ['`CheckProduct c = p -> { p.getPrice() > 55; };`', 0, 'Error: a block body needs `return`.'],
  ['`CheckProduct c = () -> true;`', 0, 'Error: test takes one parameter.']],
 'Match the parameter count and return type.'],
['nested-kinds', 'Which kinds of nested class have NO access to an enclosing instance?', [
  ['Static nested classes', 1, 'Correct.'],
  ['Local/anonymous classes declared inside a static method', 1, 'Correct: there is no this in a static context.'],
  ['Inner member classes', 0, 'They always have one.'],
  ['Anonymous classes in an instance method', 0, 'They do capture this.']],
 'No this → no outer instance.'],
['inner', 'From outside, `BankAccount.InterestAdder adder = mySavings.new InterestAdder(10);` Which must be true?', [
  ['InterestAdder is a non-static inner class of BankAccount', 1, 'Correct: the `outer.new` syntax is only for inner classes.'],
  ['InterestAdder is visible from this code (not private)', 1, 'Correct.'],
  ['mySavings is a BankAccount object', 1, 'Correct: it becomes the outer object.'],
  ['InterestAdder is static', 0, 'Wrong.']],
 'outerObject.new Inner(args).'],
['anonymous', 'Which are typical uses of anonymous classes?', [
  ['Event listeners / callbacks (e.g. ActionListener)', 1, 'Correct.'],
  ['One-off Comparators (before lambdas)', 1, 'Correct.'],
  ['Defining a reusable public API class', 0, 'Wrong: they have no name and can\'t be reused.'],
  ['Quick subclasses of Thread', 1, 'Correct.']],
 'One-off implementations.'],
['lambdas', 'What is printed?', [
  ['[3, 2, 1]', 1, 'Correct: the comparator (a, b) -> b - a sorts descending.'],
  ['[1, 2, 3]', 0, 'That would be ascending.'],
  ['[2, 3, 1]', 0, 'Wrong.'],
  ['Compile error', 0, 'Valid code.']],
 'A Comparator lambda defines the order.',
 `List<Integer> l = new ArrayList<>(List.of(2, 3, 1));
l.sort((a, b) -> b - a);
System.out.println(l);`],
['lambdas', 'Which method reference kind is `this::process`?', [
  ['Reference to an instance method of a particular object', 1, 'Correct: the object is this.'],
  ['Static method reference', 0, 'Wrong.'],
  ['Constructor reference', 0, 'Wrong.'],
  ['Arbitrary-object reference', 0, 'That is ClassName::method.']],
 'object::method.'],
['nested-kinds', 'Which are reasons to use inner classes?', [
  ['Access to the creating object\'s private state', 1, 'Correct.'],
  ['Hiding the class from others in the package', 1, 'Correct (private inner).'],
  ['Defining callbacks on the fly (anonymous)', 1, 'Correct.'],
  ['To make a class serializable', 0, 'Unrelated.']],
 'Access, hiding, callbacks.'],
['inner', 'Can an inner (non-static) class declare static members?', [
  ['Static constants (static final primitives/Strings) yes; since Java 16 other static members too', 1, 'Correct.'],
  ['Never under any version', 0, 'Constants were always allowed.'],
  ['Inner instances share outer instance fields of different outer objects', 0, 'Wrong: each inner is tied to one outer object.'],
  ['Each inner object belongs to exactly one outer object', 1, 'Correct.']],
 'Each inner object ↔ one outer object.'],
['lambdas', '`Runnable r = () -> System.out.println(Thread.currentThread().getName()); r.run();` in main prints…', [
  ['main', 1, 'Correct: run() just executes in the current thread.'],
  ['Thread-0', 0, 'No thread was started.'],
  ['nothing', 0, 'run() executes the body.'],
  ['Compile error', 0, 'Valid.']],
 'A Runnable is just code; a Thread runs it in a new thread.'],
['anonymous', 'Inside an anonymous class, `this` refers to…', [
  ['The anonymous class instance', 1, 'Correct (unlike lambdas).'],
  ['The enclosing object', 0, 'That needs Outer.this.'],
  ['The interface', 0, 'Wrong.'],
  ['Nothing — this is forbidden', 0, 'Wrong.']],
 'Anonymous class this = itself.']
]);
