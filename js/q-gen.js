J.addQ('gen', [
['generics', 'What are the main benefits of generics?', [
  ['Type errors are detected at compile time', 1, 'Type safety: wrong types don\'t compile.'],
  ['No casts are needed when reading from a collection', 1, 'The compiler knows get() returns String.'],
  ['They allow primitive type arguments like List<int>', 0, 'Wrong: only reference types (List<Integer>).'],
  ['Generic code runs faster because types are kept at run time', 0, 'Wrong: types are erased; no speed gain.']],
 'Generics = compile-time type safety without casts.'],
['generics', 'Before Java 5, `ArrayList files = new ArrayList(); files.add(new File("x")); String s = (String) files.get(0);` What happens?', [
  ['It compiles', 1, 'Raw collections accept any Object.'],
  ['It throws ClassCastException at run time', 1, 'The element is a File, not a String.'],
  ['It is a compile error', 0, 'The compiler had no type information.'],
  ['With ArrayList<String> the add would not compile', 1, 'That is exactly what generics fix.']],
 'Generics move this bug from run time to compile time.'],
['generics', 'Which declarations are valid?', [
  ['`Box<Integer> b = new Box<>();`', 1, 'Diamond operator (Java 7) infers Integer.'],
  ['`Box<Integer> b = new Box<Integer>();`', 1, 'Explicit type argument.'],
  ['`Box<int> b = new Box<>();`', 0, 'Primitives are not allowed.'],
  ['`Box<String, Integer> b;` for `class Box<T>`', 0, 'Box has one type parameter.']],
 'Type arguments must be reference types and match the parameter count.'],
['generics', 'Type parameter naming conventions:', [
  ['E – element', 1, 'Used by collections.'],
  ['K – key, V – value', 1, 'Used by maps.'],
  ['T – type', 1, 'General purpose.'],
  ['They must be single letters (compiler rule)', 0, 'Convention only; any identifier works.']],
 'E, K, V, T, N, S/U/V.'],
['generics', '`class Pair<T, U> { T first; U second; }` Which are true?', [
  ['A generic class can have several type parameters', 1, 'Correct.'],
  ['`Pair<String, Integer>` is a valid parameterized type', 1, 'Correct.'],
  ['T and U must be the same type', 0, 'No, they are independent.'],
  ['The generic class acts like a factory for ordinary classes', 1, 'Conceptually: Pair<String,Integer> behaves like a class with String/Integer fields.']],
 'Multiple type parameters are allowed.'],
['generic-methods', 'Where is the type parameter of a generic method declared?', [
  ['Before the return type: `public static <T> T getMiddle(T[] a)`', 1, 'Correct.'],
  ['After the method name: `getMiddle<T>(…)`', 0, 'Wrong.'],
  ['Only in the class header', 0, 'Generic methods have their own.'],
  ['A generic method can be in a non-generic class', 1, 'Correct.']],
 '<T> goes between modifiers and return type.'],
['generic-methods', 'Calling `ArrayAlg.getMiddle(names)` where names is String[]. Which are true?', [
  ['The compiler infers T = String', 1, 'Type inference from the argument.'],
  ['`ArrayAlg.<String>getMiddle(names)` is the explicit form', 1, 'Correct.'],
  ['You must always write the type explicitly', 0, 'Usually inferred.'],
  ['The result type is String', 1, 'Correct.']],
 'Type arguments of generic methods are usually inferred.'],
['generic-methods', 'In `public static <T extends Comparable<T>> T max(T[] a)`, which are true?', [
  ['It declares a bounded type parameter', 1, 'Correct.'],
  ['T can be the primitive type int', 0, 'Wrong: type arguments are reference types.'],
  ['The method can call `a[i].compareTo(a[j])`', 1, 'Guaranteed by the bound.'],
  ['`max(new Rectangle[3])` compiles if Rectangle is not Comparable', 0, 'Wrong: the bound rejects it.']],
 'Bounds give you methods to call on T.'],
['generic-methods', 'In a bound, `extends` means…', [
  ['extends a class OR implements an interface', 1, 'Correct.'],
  ['only extends a class', 0, 'Interfaces are allowed.'],
  ['only implements', 0, 'Classes are allowed.'],
  ['Multiple bounds use &: `<T extends Number & Comparable<T>>`', 1, 'Correct (class first).']],
 'Bounds always use extends, combined with &.'],
['wildcards', 'Which declarations compile?', [
  ['`List<Number> l = new ArrayList<Integer>();`', 0, 'Generics are invariant: ArrayList<Integer> is not a List<Number>.'],
  ['`List<? extends Number> l = new ArrayList<Integer>();`', 1, 'Integer is a subtype of Number.'],
  ['`List<? super Integer> l = new ArrayList<Number>();`', 1, 'Number is a supertype of Integer.'],
  ['`List<Object> l = new ArrayList<String>();`', 0, 'Invariance again.']],
 'List<Sub> is NOT a List<Super>; wildcards fix that.'],
['wildcards', 'Given `List<? extends Number> nums`, which are allowed?', [
  ['`Number n = nums.get(0);`', 1, 'Reading as Number is safe.'],
  ['`nums.add(5);`', 0, 'The list might be List<Double>.'],
  ['`nums.add(null);`', 1, 'null belongs to every type — the only thing you can add.'],
  ['`for (Number x : nums) {}`', 1, 'Reading.']],
 '? extends = read-only producer.'],
['wildcards', 'Given `List<? super Integer> list`, which are allowed?', [
  ['`list.add(42);`', 1, 'Any list of a supertype of Integer accepts an Integer.'],
  ['`Integer i = list.get(0);`', 0, 'The list may be List<Object>; you only get Object.'],
  ['`Object o = list.get(0);`', 1, 'Safe.'],
  ['`list.add("text");`', 0, 'A String is not an Integer.']],
 '? super = writable consumer.'],
['wildcards', 'PECS stands for…', [
  ['Producer Extends, Consumer Super', 1, 'Read from `? extends T`, write to `? super T`.'],
  ['Producer Super, Consumer Extends', 0, 'Reversed.'],
  ['Public Extends, Class Super', 0, 'Made up.'],
  ['Parameter Extends, Collection Super', 0, 'Made up.']],
 'PECS.'],
['wildcards', '`static <T> void copy(List<? super T> dst, List<? extends T> src)` — which are true?', [
  ['src is the producer (we read from it)', 1, 'Correct.'],
  ['dst is the consumer (we add to it)', 1, 'Correct.'],
  ['`copy(numbers, integers)` (List<Number>, List<Integer>) compiles', 1, 'T = Integer: Number super Integer, Integer extends Integer.'],
  ['`copy(integers, numbers)` compiles', 0, 'Can\'t put Numbers into a List<Integer>.']],
 'Data flows from extends to super.'],
['wildcards', 'Difference between `List<?>` and raw `List`:', [
  ['`List<?>` keeps type checking — you cannot add arbitrary objects', 1, 'Only null.'],
  ['Raw `List` turns off generic checks', 1, 'Anything can be added (unsafe).'],
  ['You can call `list.add("x")` on a List<?>', 0, 'Unknown element type.'],
  ['From List<?> you can read elements as Object', 1, 'Correct.']],
 'Unknown type (?) ≠ no type (raw).'],
['wildcards', 'Why does `printList(List<Object> list)` not accept a `List<Person>`, while `printList(List<?> list)` does?', [
  ['List<Person> is not a subtype of List<Object>', 1, 'Invariance.'],
  ['List<?> means "list of some unknown type"', 1, 'So it matches any list.'],
  ['Person does not extend Object', 0, 'It does; that\'s not the issue.'],
  ['It is a run-time error', 0, 'It is a compile-time error.']],
 'Use List<?> for "any list".'],
['wildcards', 'Where can a wildcard NOT be used?', [
  ['`new Node<?>(…)` (creating an instance)', 1, 'Not allowed.'],
  ['`class Q<?> {}` (class header)', 1, 'Not allowed.'],
  ['`class Sub extends Node<?> {}` (supertype)', 1, 'Not allowed.'],
  ['As a method parameter type `List<?> l`', 0, 'That is the main use.']],
 'Wildcards: parameters, fields, return types — not creation/headers/supertypes.'],
['wildcards', 'Arrays vs generics: `Employee[] a = new Employee[5]; Object[] b = a; b[0] = "x";`', [
  ['Compiles because arrays are covariant', 1, 'Employee[] is an Object[].'],
  ['Throws ArrayStoreException at run time', 1, 'The array knows it holds Employees.'],
  ['The equivalent with List<Employee>/List<Object> doesn\'t compile', 1, 'Generics are invariant → caught early.'],
  ['Runs fine', 0, 'It fails at run time.']],
 'Arrays: covariant + run-time check. Generics: invariant + compile-time check.'],
['erasure', 'Which are consequences of type erasure?', [
  ['`new T()` is not allowed', 1, 'T is just Object at run time.'],
  ['`x instanceof Pair<String>` is not allowed', 1, 'Only raw/wildcard types can be tested.'],
  ['`Pair<String>` and `Pair<Integer>` have the same Class at run time', 1, 'getClass() returns Pair for both.'],
  ['Generic types are fully available via reflection on objects', 0, 'Erased.']],
 'Erasure: generics exist only at compile time.'],
['erasure', 'After erasure, what does `class Box<T extends Comparable<T>> { T t; }` become?', [
  ['`class Box { Comparable t; }`', 1, 'T is replaced by its bound.'],
  ['`class Box { Object t; }`', 0, 'Only for an unbounded T.'],
  ['`class Box<Comparable> { … }`', 0, 'No type parameters remain.'],
  ['Casts are inserted where values are read', 1, 'Correct.']],
 'T → bound (or Object) + inserted casts.'],
['erasure', 'Why does Java use erasure?', [
  ['Compatibility with pre-generics bytecode and libraries', 1, 'Old and new code can interoperate.'],
  ['To make programs faster', 0, 'No.'],
  ['To allow primitives as type arguments', 0, 'No.'],
  ['The JVM does not need to know about generics', 1, 'Correct.']],
 'Erasure = backward compatibility.'],
['erasure', 'Which are illegal?', [
  ['`T[] arr = new T[10];`', 1, 'Can\'t create arrays of a type parameter.'],
  ['`private static T instance;` in `class Singleton<T>`', 1, 'Static members are shared by all T.'],
  ['`List<String>[] a = new List<String>[3];`', 1, 'Can\'t create arrays of parameterized types.'],
  ['`List<String> l = new ArrayList<>();`', 0, 'Legal.']],
 'No generic arrays, no T in statics.'],
['erasure', 'Two methods `void m(List<String> l)` and `void m(List<Integer> l)` in one class…', [
  ['do not compile: same erasure m(List)', 1, 'Name clash after erasure.'],
  ['are valid overloads', 0, 'Erasure makes them identical.'],
  ['are fine if return types differ', 0, 'Return type doesn\'t help.'],
  ['can be fixed by renaming one', 1, 'Correct.']],
 'Overloads must differ after erasure.'],
['erasure', 'What does this print?', [
  ['true', 1, 'Both are ArrayList at run time.'],
  ['false', 0, 'Erasure removes the type argument.'],
  ['Compile error', 0, 'Valid.'],
  ['ClassCastException', 0, 'No cast.']],
 'One runtime class per generic class.',
 `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass());`],
['generics', 'Which describe "type-safe"?', [
  ['Type errors are caught at compile time', 1, 'Correct.'],
  ['No ClassCastException from your own (non-raw) generic code', 1, 'The compiler-inserted casts can\'t fail.'],
  ['The program never throws any exception', 0, 'Other exceptions still exist.'],
  ['Collections can be restricted to one element type', 1, 'e.g. List<Order>.']],
 'Type-safe = checked at compilation.'],
['generics', 'Generic interface: `class Employee implements Comparable<Employee>` — which are true?', [
  ['compareTo takes an Employee parameter', 1, 'No cast needed.'],
  ['Comparing an Employee with a String doesn\'t compile', 1, 'Type safety.'],
  ['compareTo takes an Object parameter', 0, 'That is the raw version.'],
  ['Collections.sort(List<Employee>) works', 1, 'Correct.']],
 'Generic interfaces remove casts.'],
['generic-methods', 'What does this generic method return for `minmax(new String[]{"Mary","had","a","little","lamb"})`?', [
  ['A Pair with first = "Mary", second = "little"', 1, 'String order: uppercase before lowercase, so "Mary" is smallest; "little" is largest.'],
  ['A Pair with first = "a", second = "Mary"', 0, 'Uppercase letters sort before lowercase.'],
  ['null', 0, 'Only for null/empty arrays.'],
  ['It does not compile', 0, 'Valid.']],
 'compareTo on Strings is lexicographic (Unicode).',
 `public static <T extends Comparable<T>> Pair<T> minmax(T[] a) {
    if (a == null || a.length == 0) return null;
    T min = a[0], max = a[0];
    for (T x : a) {
        if (min.compareTo(x) > 0) min = x;
        if (max.compareTo(x) < 0) max = x;
    }
    return new Pair<>(min, max);
}`],
['wildcards', 'Covariance means…', [
  ['If Manager extends Employee then Pair<Manager> would extend Pair<Employee>', 1, 'Definition — Java generics are NOT covariant.'],
  ['Java arrays are covariant', 1, 'Correct.'],
  ['Java generics are covariant', 0, 'They are invariant.'],
  ['`? extends` gives a covariant-like read-only view', 1, 'Correct.']],
 'Arrays covariant, generics invariant, wildcards for flexibility.'],
['wildcards', 'Which method signature accepts List<Integer>, List<Double> and List<Number>, and lets you sum them?', [
  ['`double sum(List<? extends Number> l)`', 1, 'Reads elements as Number.'],
  ['`double sum(List<Number> l)`', 0, 'Rejects List<Integer>.'],
  ['`double sum(List<? super Number> l)`', 0, 'Rejects List<Integer>.'],
  ['`double sum(List<Object> l)`', 0, 'Rejects all three except a List<Object>.']],
 'Reading a family → ? extends.'],
['wildcards', 'Which method accepts List<Integer>, List<Number> and List<Object> and adds Integers to them?', [
  ['`void fill(List<? super Integer> l)`', 1, 'Consumer → super.'],
  ['`void fill(List<? extends Integer> l)`', 0, 'Can\'t add.'],
  ['`void fill(List<Integer> l)`', 0, 'Only exactly List<Integer>.'],
  ['`void fill(List<?> l)`', 0, 'Can\'t add.']],
 'Writing into a family → ? super.'],
['generics', 'A generic BST `BinaryTree<T extends Comparable<T>>` with a nested Node<T>. Why the bound?', [
  ['Insert must call compareTo to go left or right', 1, 'Correct.'],
  ['Without it, `value.compareTo(current.value)` would not compile', 1, 'T would be just Object.'],
  ['It makes the tree thread-safe', 0, 'No.'],
  ['It allows int values', 0, 'No — Integer is used.']],
 'Bounds unlock methods on T.'],
['erasure', 'Which runtime checks on generics are possible?', [
  ['`x instanceof List`', 1, 'Raw type.'],
  ['`x instanceof List<?>`', 1, 'Unbounded wildcard is reifiable.'],
  ['`x instanceof List<String>`', 0, 'Not checkable at run time.'],
  ['`(List<String>) x` checks the element type', 0, 'Only checks List (unchecked warning).']],
 'Only raw / ? types are reifiable.'],
['generics', 'Can a generic class have a static generic method with its own type parameter?', [
  ['Yes: `static <U> void fill(U u, List<Box<U>> boxes)`', 1, 'Its own U, independent of the class T.'],
  ['No, statics cannot be generic', 0, 'They can, with their own parameters.'],
  ['It can use the class\'s T', 0, 'No: T is per instance.'],
  ['The call type can be inferred: `Box.fillBoxes(red, crayonBoxes)`', 1, 'Correct.']],
 'Static generic methods declare their own type parameters.'],
['wildcards', 'Contravariance means…', [
  ['If Manager extends Employee then X<Employee> can be used where X<Manager> is expected', 1, 'Subtyping in the opposite direction — `? super`.'],
  ['Functions should be contravariant in arguments and covariant in results', 1, 'Correct: Function<? super U, ? extends T>.'],
  ['Same as covariance', 0, 'Opposite direction.'],
  ['Java arrays are contravariant', 0, 'They are covariant.']],
 'Tolerant on input (super), specific on output (extends).'],
['generics', 'Is `Box<Integer>` a subtype of `Box<Number>`?', [
  ['No', 1, 'Generic types are invariant, regardless of Integer extends Number.'],
  ['Yes', 0, 'That would allow putting a Double in a Box<Integer>.'],
  ['Box<Integer> is a subtype of Box<? extends Number>', 1, 'Correct.'],
  ['Box<Integer> is a subtype of Box<?>', 1, 'Correct.']],
 'Invariance + wildcards.'],
['generics', 'Which can be generic?', [
  ['Classes', 1, 'class Box<T>.'],
  ['Interfaces', 1, 'interface Comparable<T>.'],
  ['Methods and constructors', 1, '<T> before return type.'],
  ['Enum constants\' type parameters (`enum E<T>`)', 0, 'Enums cannot be generic.']],
 'Classes, interfaces, methods.'],
['erasure', 'What is wrong with `public Pair() { first = new T(); }`?', [
  ['T is unknown at run time (erased to Object)', 1, 'The JVM can\'t know what to create.'],
  ['It is a compile error', 1, 'Correct.'],
  ['It compiles but creates an Object', 0, 'It doesn\'t compile.'],
  ['Reflection (Class<T>.newInstance / getDeclaredConstructor) can be used instead', 1, 'Pass a Class<T> object.']],
 'No new T().'],
['generics', 'Which code needs NO cast?', [
  ['`String s = stringList.get(0);` with List<String>', 1, 'The compiler knows the type.'],
  ['`String s = (String) rawList.get(0);` — the cast is required', 0, 'Raw type → cast needed.'],
  ['`for (String s : stringList)`', 1, 'Typed iteration.'],
  ['`Integer i = box.get();` with Box<Integer>', 1, 'No cast.']],
 'Typed collections remove casts.']
]);
