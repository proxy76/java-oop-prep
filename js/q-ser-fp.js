J.addQ('ser', [
['serialization', 'What is serialization?', [
  ['Converting an object\'s state into a byte stream', 1, 'Correct.'],
  ['Deserialization rebuilds a copy of the object from the bytes', 1, 'Correct.'],
  ['Sorting objects in a list', 0, 'No.'],
  ['Used to save objects to files or send them over a network', 1, 'Correct.']],
 'Object ↔ bytes.'],
['serialization', 'Which fields are NOT saved by default serialization?', [
  ['transient fields', 1, 'Skipped; default value after reading.'],
  ['static fields', 1, 'They belong to the class.'],
  ['private fields', 0, 'Private instance fields are saved.'],
  ['final fields', 0, 'Final instance fields are saved.']],
 'Saved: non-static, non-transient fields.'],
['serialization', 'About Serializable:', [
  ['It is a marker interface with no methods', 1, 'Correct.'],
  ['Referenced objects must also be Serializable (or transient)', 1, 'Otherwise NotSerializableException.'],
  ['Each object is written once even if referenced several times', 1, 'Correct.'],
  ['Cyclic references cause infinite loops', 0, 'Cycles are handled.']],
 'Serializable tags a class.'],
['serialization', 'Which classes write and read objects?', [
  ['ObjectOutputStream.writeObject(obj)', 1, 'Writes.'],
  ['ObjectInputStream.readObject()', 1, 'Reads; returns Object → cast.'],
  ['FileWriter.writeObject', 0, 'No such method.'],
  ['They wrap byte streams like FileOutputStream / FileInputStream', 1, 'Decorator chain.']],
 'Object streams wrap byte streams.'],
['serialization', 'Which exceptions can readObject() throw?', [
  ['IOException', 1, 'Checked.'],
  ['ClassNotFoundException', 1, 'Checked: class not on the classpath.'],
  ['InvalidClassException (serialVersionUID mismatch)', 1, 'Subclass of IOException.'],
  ['None', 0, 'It throws checked exceptions.']],
 'readObject: IOException + ClassNotFoundException.'],
['serialization', 'What is printed?', [
  ['Ana 0', 1, 'pin is transient → not written; on reading, User\'s initializers don\'t run, so pin = 0.'],
  ['Ana 1234', 0, 'Initializers don\'t run on deserialization.'],
  ['null 0', 0, 'name is saved.'],
  ['NotSerializableException', 0, 'User is Serializable.']],
 'transient → default value.',
 `class User implements Serializable {
    String name = "Ana";
    transient int pin = 1234;
}
// write a User with ObjectOutputStream, read it back as u
System.out.println(u.name + " " + u.pin);`],
['serialization', 'Deserializing objects:', [
  ['Must be read in the same order they were written', 1, 'Correct.'],
  ['The result must be cast to its class', 1, 'readObject returns Object.'],
  ['The constructor of a Serializable class runs', 0, 'It does not.'],
  ['The class must be available to the reading program', 1, 'Else ClassNotFoundException.']],
 'Same order, cast, class available.'],
['serialization', 'What is serialVersionUID for?', [
  ['Checking that sender and receiver use compatible class versions', 1, 'Mismatch → InvalidClassException.'],
  ['Encrypting the stream', 0, 'No.'],
  ['It is declared as a static final long field', 1, 'e.g. private static final long serialVersionUID = 1L;'],
  ['Numbering objects inside the stream', 0, 'No.']],
 'Version id of the class.'],
['serialization', 'Custom serialization:', [
  ['Declare `private void writeObject(ObjectOutputStream o)` in the class', 1, 'Called automatically.'],
  ['Call `o.defaultWriteObject()` first to write normal fields', 1, 'Then write extras.'],
  ['Declare `private void readObject(ObjectInputStream i)` to restore extras', 1, 'Mirror order.'],
  ['These methods must be public', 0, 'They are private.']],
 'Private hooks writeObject/readObject.'],
['serialization', 'Person has a transient Address (not Serializable). How do you still save the city?', [
  ['In writeObject: defaultWriteObject(); then writeUTF(address.getCity())', 1, 'Correct.'],
  ['In readObject: defaultReadObject(); then create Address and setCity(readUTF())', 1, 'Correct.'],
  ['Remove transient', 0, 'Then NotSerializableException.'],
  ['Make Address static', 0, 'No.']],
 'transient + custom methods.'],
['serialization', 'About Externalizable:', [
  ['It extends Serializable', 1, 'Correct.'],
  ['You implement writeExternal and readExternal', 1, 'Full control.'],
  ['A public no-arg constructor is required', 1, 'Called on reading.'],
  ['It is a marker interface with no methods', 0, 'It has two methods.']],
 'Externalizable = you write everything.'],
['serialization', 'Disadvantages of Java serialization:', [
  ['Security vulnerabilities (tampered streams)', 1, 'Major problem.'],
  ['Constructors bypassed → invariants may not be checked', 1, 'Correct.'],
  ['Small class changes can make old data unreadable', 1, 'Fragile versions.'],
  ['It cannot serialize Strings', 0, 'String is Serializable.']],
 'Often replaced by JSON/XML.'],
['ser-inherit', '`class Dog extends Animal implements Serializable`, Animal NOT Serializable. On deserialization…', [
  ['Animal\'s no-arg constructor runs', 1, 'Correct.'],
  ['Animal\'s fields are restored from the stream', 0, 'They get the constructor\'s values.'],
  ['Dog\'s fields are restored from the stream', 1, 'Correct.'],
  ['If Animal has no accessible no-arg constructor, it fails', 1, 'InvalidClassException.']],
 'Non-serializable superclasses are re-constructed.'],
['ser-inherit', 'If all superclasses are Serializable…', [
  ['No constructors of these classes run', 1, 'Correct.'],
  ['The whole state is restored from the stream', 1, 'Correct.'],
  ['Object\'s no-arg constructor still runs', 1, 'Object is not Serializable, but it has no state.'],
  ['Field initializers run', 0, 'No.']],
 'Serializable classes are restored, not constructed.'],
['ser-inherit', 'A subclass of a Serializable class is…', [
  ['Automatically Serializable', 1, 'It inherits the marker interface.'],
  ['Not serializable unless it implements Serializable again', 0, 'Inherited.'],
  ['Its own new fields are serialized too', 1, 'If non-static and non-transient.'],
  ['Can opt fields out with transient', 1, 'Correct.']],
 'Serializable is inherited.'],
['serialization', 'Object A references B, B references A (cycle). Serializing A:', [
  ['Both are written once', 1, 'Back-references.'],
  ['After reading, the cycle is preserved', 1, 'Correct.'],
  ['StackOverflowError always', 0, 'No.'],
  ['B must be Serializable', 1, 'Correct.']],
 'Object graphs are handled.'],
['serialization', 'Which are Serializable out of the box?', [
  ['String', 1, 'Yes.'],
  ['Integer', 1, 'Yes.'],
  ['ArrayList', 1, 'Yes (if elements are).'],
  ['Thread', 0, 'No.']],
 'Many library classes are Serializable.'],
['serialization', 'What does ObjectOutputStream write for an object?', [
  ['Class information', 1, 'Name, version…'],
  ['Values of serializable fields', 1, 'Correct.'],
  ['The bytecode of methods', 0, 'No — the class must exist on the reader side.'],
  ['Referenced objects', 1, 'Recursively.']],
 'State, not code.'],
['serialization', 'A Serializable class has a field of a non-serializable type (not transient). writeObject…', [
  ['throws NotSerializableException', 1, 'At run time.'],
  ['skips the field', 0, 'Only transient fields are skipped.'],
  ['doesn\'t compile', 0, 'It compiles.'],
  ['Fix: make the field transient or its type Serializable', 1, 'Correct.']],
 'Every reachable object must be serializable.'],
['serialization', 'Why might you mark a field transient?', [
  ['It is derived/cached and can be recomputed', 1, 'Correct.'],
  ['It holds sensitive data like a password', 1, 'Correct.'],
  ['Its type is not Serializable', 1, 'Correct.'],
  ['To make it static', 0, 'Unrelated.']],
 'transient = don\'t persist.'],
['serialization', 'Is `flush()`/`close()` important after writeObject?', [
  ['Yes — data may still be buffered', 1, 'Close or flush before reading.'],
  ['try-with-resources closes it automatically', 1, 'Correct.'],
  ['No, writes are instantly on disk', 0, 'Not guaranteed.'],
  ['close() also flushes', 1, 'Correct.']],
 'Close your streams.'],
['serialization', 'Alternatives to Java serialization:', [
  ['JSON', 1, 'Human-readable, language-neutral.'],
  ['XML', 1, 'Same.'],
  ['Storing in a database via JDBC', 1, 'Also persistence.'],
  ['Using transient on all fields', 0, 'That saves nothing.']],
 'Text formats are safer and portable.'],
['serialization', 'Deserialization creates the object…', [
  ['Without calling the Serializable class\'s constructors', 1, 'Correct.'],
  ['So constructor validation is skipped', 1, 'A security/invariant risk.'],
  ['By calling the no-arg constructor of the class itself', 0, 'Only for non-serializable superclasses.'],
  ['As a new object, not the original', 1, 'A copy.']],
 'Deserialization bypasses constructors.'],
['serialization', 'A static field `count = 7` at writing time, the reading JVM has `count = 0`. After reading…', [
  ['count is 0 in the reading JVM', 1, 'Statics are not in the stream.'],
  ['count is 7', 0, 'No.'],
  ['Statics belong to the class, not the object', 1, 'Correct.'],
  ['An exception is thrown', 0, 'No.']],
 'Statics are never serialized.'],
['serialization', 'Which statements about the bytes AC ED 00 05… are true?', [
  ['They are the stream header of Java serialization', 1, 'Magic number + version.'],
  ['They can be edited with a hex editor (security risk)', 1, 'Tampering.'],
  ['They are JSON', 0, 'Binary format.'],
  ['They contain field values', 1, 'Later in the stream.']],
 'Binary, tamperable format.']
]);

J.addQ('fp', [
['fp-basics', 'Which describe a pure function?', [
  ['Same input always gives the same output', 1, 'Deterministic.'],
  ['No side effects', 1, 'Doesn\'t change outside state.'],
  ['It may modify a static counter', 0, 'Side effect.'],
  ['A call can be replaced by its result (referential transparency)', 1, 'Correct.']],
 'Pure = only inputs → output.'],
['fp-basics', 'Which are core FP ideas?', [
  ['Functions as first-class values (pass, return, store)', 1, 'Correct.'],
  ['Immutable data', 1, 'Correct.'],
  ['Minimising mutable state and assignments', 1, 'Correct.'],
  ['Using as many loops with mutable counters as possible', 0, 'That is imperative style.']],
 'Functions, immutability, no shared state.'],
['fp-basics', 'Is `StringBuilder.append` pure?', [
  ['No — it changes the builder (side effect)', 1, 'Calling it twice gives different results.'],
  ['Yes', 0, 'No.'],
  ['`"Hello".toLowerCase()` is referentially transparent', 1, 'String is immutable.'],
  ['Purity doesn\'t matter for testing', 0, 'Pure functions are easiest to test.']],
 'Mutating methods are impure.'],
['fp-basics', 'How does Java support functional programming?', [
  ['Functional interfaces + lambdas + method references', 1, 'Functions wrapped in objects.'],
  ['Streams with aggregate operations', 1, 'Pipelines.'],
  ['Functions are true first-class citizens like in Haskell', 0, 'They are objects implementing interfaces.'],
  ['Optional', 1, 'Functional handling of absent values.']],
 'Java FP = objects that look like functions.'],
['fp-basics', 'Higher-order functions are functions that…', [
  ['take other functions as parameters', 1, 'e.g. filter(Predicate).'],
  ['return functions', 1, 'e.g. Comparator.comparing returns a Comparator.'],
  ['run on many threads', 0, 'No.'],
  ['must be static', 0, 'No.']],
 'Functions about functions.'],
['func-ifaces', 'Match interfaces to abstract methods:', [
  ['Supplier<T> — T get()', 1, 'Correct.'],
  ['Consumer<T> — void accept(T t)', 1, 'Correct.'],
  ['Predicate<T> — boolean test(T t)', 1, 'Correct.'],
  ['Function<T,R> — R apply(T t)', 1, 'Correct.']],
 'get, accept, test, apply.'],
['func-ifaces', 'Which declarations compile?', [
  ['`Supplier<LocalDate> s = LocalDate::now;`', 1, '() → LocalDate.'],
  ['`Predicate<String> p = String::isEmpty;`', 1, 'String → boolean.'],
  ['`Function<String, Integer> f = String::length;`', 1, 'String → Integer.'],
  ['`Consumer<String> c = () -> System.out.println("x");`', 0, 'Consumer takes one argument.']],
 'Match the shape.'],
['func-ifaces', 'UnaryOperator and BinaryOperator:', [
  ['Functions whose arguments and result have the same type', 1, 'They extend Function/BiFunction.'],
  ['`UnaryOperator<String> u = String::toUpperCase;` compiles', 1, 'String → String.'],
  ['`BinaryOperator<Integer> b = (x, y) -> x + y;` compiles', 1, '(Integer, Integer) → Integer.'],
  ['BinaryOperator takes two arguments of different types', 0, 'Same type T.']],
 'Operators = same type in and out.'],
['func-ifaces', 'Which take TWO arguments?', [
  ['BiFunction<T,U,R>', 1, 'apply(T, U).'],
  ['BiConsumer<T,U>', 1, 'accept(T, U).'],
  ['BiPredicate<T,U>', 1, 'test(T, U).'],
  ['Supplier<T>', 0, 'Zero.']],
 'Bi- = two inputs.'],
['func-ifaces', '`BiConsumer<String, Integer> b = map::put;` is equivalent to…', [
  ['`(k, v) -> map.put(k, v)`', 1, 'Correct.'],
  ['`k -> map.put(k)`', 0, 'put needs two args.'],
  ['`() -> map.put()`', 0, 'No.'],
  ['A reference to an instance method of a particular object', 1, 'map is a specific object.']],
 'object::method.'],
['func-ifaces', 'Which interface fits "produce random numbers on demand"?', [
  ['Supplier<Double>', 1, '`Math::random`.'],
  ['Consumer<Double>', 0, 'Consumes.'],
  ['Predicate<Double>', 0, 'Tests.'],
  ['Used by `Stream.generate(...)`', 1, 'Correct.']],
 'Supplier = no input, gives output.'],
['func-ifaces', 'Which is used by `stream.filter(...)`?', [
  ['Predicate<T>', 1, 'Keeps elements where test is true.'],
  ['Function<T,R>', 0, 'map uses Function.'],
  ['Consumer<T>', 0, 'forEach uses Consumer.'],
  ['Supplier<T>', 0, 'generate uses Supplier.']],
 'filter→Predicate, map→Function, forEach→Consumer.'],
['func-ifaces', 'Which does `stream.forEach(...)` take?', [
  ['Consumer<T>', 1, 'Correct.'],
  ['Predicate<T>', 0, 'No.'],
  ['`System.out::println` fits', 1, 'One arg, void.'],
  ['Function<T,R>', 0, 'No.']],
 'forEach → Consumer.'],
['optional', 'About Optional:', [
  ['Makes "maybe no value" explicit and reduces NullPointerExceptions', 1, 'Motivation.'],
  ['get() on an empty Optional throws NoSuchElementException', 1, 'Correct.'],
  ['orElse(x) returns x if empty', 1, 'Correct.'],
  ['Optional.of(null) returns an empty Optional', 0, 'It throws NPE; use ofNullable.']],
 'Optional = value or nothing.'],
['optional', 'Which create an Optional?', [
  ['Optional.empty()', 1, 'Empty.'],
  ['Optional.of(value)', 1, 'value must not be null.'],
  ['Optional.ofNullable(value)', 1, 'Empty if null.'],
  ['new Optional<>(value)', 0, 'No public constructor.']],
 'Static factories.'],
['optional', 'What is printed?', [
  ['none false X', 1, 'orElse default; isPresent false; map transforms "x" to "X".'],
  ['null false X', 0, 'orElse gives "none".'],
  ['none true x', 0, 'Wrong.'],
  ['NoSuchElementException', 0, 'get is called on a present Optional.']],
 'orElse, isPresent, map.',
 `Optional<String> o = Optional.empty();
System.out.println(o.orElse("none") + " " + o.isPresent() + " "
    + Optional.of("x").map(String::toUpperCase).get());`],
['optional', 'orElse vs orElseGet:', [
  ['orElse(value) takes a ready value', 1, 'Evaluated always.'],
  ['orElseGet(Supplier) computes the default only when empty', 1, 'Lazy.'],
  ['orElseThrow(Supplier) throws the supplied exception when empty', 1, 'Correct.'],
  ['They throw when the Optional has a value', 0, 'They return the value.']],
 'Fallback variants.'],
['optional', 'Which stream operations return an Optional?', [
  ['findFirst()', 1, 'The stream could be empty.'],
  ['collect(Collectors.toList())', 0, 'Returns a List.'],
  ['max(comparator)', 1, 'Correct.'],
  ['reduce(BinaryOperator) without identity', 1, 'Correct.']],
 'Possibly-empty results → Optional.'],
['optional', '`ifPresent(Consumer)`…', [
  ['runs the consumer only if a value is present', 1, 'Correct.'],
  ['throws if empty', 0, 'Does nothing.'],
  ['returns the value', 0, 'Returns void.'],
  ['`opt.ifPresent(System.out::println)` prints only present values', 1, 'Correct.']],
 'Act only when present.'],
['optional', 'Chaining Optionals:', [
  ['`opt.map(n -> "" + n).filter(s -> s.length() == 2).ifPresent(...)`', 1, 'Like a mini-stream.'],
  ['map on an empty Optional returns an empty Optional', 1, 'No NPE.'],
  ['filter can turn a present Optional into an empty one', 1, 'Correct.'],
  ['You must check isPresent() before every map', 0, 'map handles empty for you.']],
 'Optional chains replace nested null checks.'],
['streams', 'Which are intermediate stream operations?', [
  ['filter', 1, 'Intermediate.'],
  ['map', 1, 'Intermediate.'],
  ['collect', 0, 'Terminal.'],
  ['sorted', 1, 'Intermediate.']],
 'Intermediate ops return a Stream.'],
['streams', 'Which are terminal stream operations?', [
  ['forEach', 1, 'Terminal.'],
  ['reduce', 1, 'Terminal reduction.'],
  ['count', 1, 'Terminal reduction.'],
  ['peek', 0, 'Intermediate (debugging).']],
 'Terminal ops end the pipeline.'],
['streams', 'Which statements about streams are true?', [
  ['Intermediate operations are lazy', 1, 'Nothing runs until a terminal op.'],
  ['A stream can be reused after a terminal operation', 0, 'IllegalStateException.'],
  ['Streams don\'t modify their source', 1, 'Correct.'],
  ['`Stream.iterate(1, n -> n + 1)` is infinite', 1, 'Use limit().']],
 'Lazy, single-use, non-mutating.'],
['streams', '`Stream.of(1,2,3,4).filter(x -> x % 2 == 0).map(x -> x * 10).reduce(0, Integer::sum)` returns…', [
  ['60', 1, 'Evens 2,4 → 20,40 → 60.'],
  ['100', 0, 'All ×10.'],
  ['20', 0, 'Only first.'],
  ['[20, 40]', 0, 'reduce returns one value.']],
 'filter → map → reduce.'],
['streams', 'What is printed?', [
  ['end', 1, 'No terminal operation → peek never runs.'],
  ['p1 p2 p3 end', 0, 'Lazy.'],
  ['p2 p3 end', 0, 'Lazy.'],
  ['Compile error', 0, 'Valid.']],
 'No terminal op, no work.',
 `Stream.of(1, 2, 3)
    .peek(x -> System.out.print("p" + x + " "))
    .filter(x -> x > 1);
System.out.print("end");`],
['streams', 'Ways to create a stream:', [
  ['list.stream()', 1, 'From a collection.'],
  ['Stream.of(1, 2, 3)', 1, 'From values.'],
  ['Stream.generate(Math::random)', 1, 'Infinite.'],
  ['new Stream()', 0, 'Stream is an interface.']],
 'Sources: collections, of, arrays, generate, iterate.'],
['streams', 'Which terminal operations may finish on an INFINITE stream?', [
  ['findFirst()', 1, 'Stops at the first element.'],
  ['anyMatch(p)', 1, 'Stops when a match is found.'],
  ['count()', 0, 'Never terminates.'],
  ['forEach', 0, 'Never terminates.']],
 'Short-circuiting ops can finish.'],
['streams', 'What does `distinct()` use to remove duplicates?', [
  ['equals()', 1, 'And hashCode.'],
  ['compareTo()', 0, 'That is sorted/TreeSet.'],
  ['==', 0, 'No.'],
  ['It is an intermediate operation', 1, 'Correct.']],
 'distinct → equals/hashCode.'],
['streams', 'flatMap…', [
  ['turns a stream of lists into one stream of elements', 1, 'Flattens.'],
  ['`Stream.of(List.of(), List.of("one","two")).flatMap(List::stream)` gives one, two', 1, 'Empty lists vanish.'],
  ['is terminal', 0, 'Intermediate.'],
  ['is the same as map', 0, 'map would give a stream of streams.']],
 'flatMap = map + flatten.'],
['streams', '`Stream.iterate(1, n -> n + 1).skip(3).limit(5)` produces…', [
  ['4 5 6 7 8', 1, 'Skip 1,2,3; take 5.'],
  ['1 2 3 4 5', 0, 'skip comes first.'],
  ['4 5 6', 0, 'limit is 5.'],
  ['Nothing until a terminal op is added', 1, 'Lazy.']],
 'skip then limit.'],
['streams', '`reduce(T identity, BinaryOperator<T> acc)` vs `reduce(BinaryOperator<T> acc)`:', [
  ['With identity it returns T', 1, 'e.g. 0 for sums.'],
  ['Without identity it returns Optional<T>', 1, 'Empty for empty streams.'],
  ['`Stream.of("a","b").reduce("", String::concat)` → "ab"', 1, 'Correct.'],
  ['Both always return Optional', 0, 'Only the version without identity.']],
 'Identity or Optional.'],
['streams', 'What is printed?', [
  ['[JANE, JOHN]', 1, 'filter j*, uppercase, sorted.'],
  ['[JOHN, JANE]', 0, 'sorted() orders alphabetically.'],
  ['[jane, john]', 0, 'map upper-cased them.'],
  ['[ANDREW, JANE, JOHN, MARY]', 0, 'filter removed two.']],
 'Pipeline order matters.',
 `System.out.println(Stream.of("mary", "john", "andrew", "jane")
    .filter(s -> s.startsWith("j"))
    .map(String::toUpperCase)
    .sorted()
    .collect(Collectors.toList()));`],
['streams', '`Stream.of("hello","be","world","be").collect(Collectors.groupingBy(String::length))` produces…', [
  ['{2=[be, be], 5=[hello, world]}', 1, 'Map<Integer, List<String>>; lists keep duplicates.'],
  ['{2=[be], 5=[hello, world]}', 0, 'That needs Collectors.toSet() as downstream.'],
  ['{be=2, hello=5, world=5}', 0, 'That is toMap.'],
  ['[2, 2, 5, 5]', 0, 'That is map(String::length).']],
 'groupingBy → Map<key, List>.'],
['streams', 'partitioningBy(s -> s.length() <= 2) on hello, be, world, bee gives…', [
  ['{false=[hello, world, bee], true=[be]}', 1, 'Two groups keyed by boolean.'],
  ['Always exactly two keys: true and false', 1, 'Correct.'],
  ['A List of two lists', 0, 'A Map<Boolean, List>.'],
  ['{true=[be, bee]}', 0, 'bee has 3 letters.']],
 'partitioningBy = groupingBy on a predicate.'],
['streams', 'Which Collectors exist?', [
  ['toList(), toSet()', 1, 'Correct.'],
  ['joining(", ")', 1, 'Concatenates strings.'],
  ['toMap(keyFn, valueFn)', 1, 'Correct (duplicate keys need a merge function).'],
  ['averagingInt, counting, groupingBy, partitioningBy', 1, 'Correct.']],
 'Collectors build results.'],
['streams', '`Stream.of("hello","be","world","be").collect(Collectors.toMap(s -> s, String::length))`…', [
  ['throws IllegalStateException: duplicate key "be"', 1, 'toMap needs a merge function for duplicates.'],
  ['returns {be=2, hello=5, world=5}', 0, 'Not without a merge function.'],
  ['Fix: `toMap(s -> s, String::length, (a, b) -> a)`', 1, 'Merge function.'],
  ['doesn\'t compile', 0, 'It compiles.']],
 'toMap and duplicate keys.'],
['streams', 'Which are reductions?', [
  ['count()', 1, 'Combines the whole stream into a long.'],
  ['min()/max()', 1, 'Correct.'],
  ['collect()', 1, 'Mutable reduction.'],
  ['findAny()', 0, 'Doesn\'t process the whole stream.']],
 'Reduction = whole stream → one result.'],
['streams', 'allMatch / anyMatch / noneMatch:', [
  ['Take a Predicate and return boolean', 1, 'Correct.'],
  ['`Stream.of(1,2,3).anyMatch(x -> x % 2 == 1)` → true', 1, '1 is odd.'],
  ['`Stream.of(1,2,3).allMatch(x -> x % 2 == 1)` → true', 0, '2 is even → false.'],
  ['They are terminal', 1, 'Correct.']],
 'Matching terminal ops.'],
['streams', 'Internal vs external iteration:', [
  ['A for loop is external iteration (you control it)', 1, 'Correct.'],
  ['Streams use internal iteration (the library controls it)', 1, 'Correct.'],
  ['Internal iteration makes parallel processing easier (parallelStream())', 1, 'Correct.'],
  ['Streams are always faster than loops', 0, 'Not necessarily.']],
 'Streams iterate for you.'],
['streams', 'Average salary per seniority:', [
  ['`groupingBy(e -> e.seniority, averagingDouble(e -> e.salary))`', 1, 'Correct.'],
  ['`groupingBy(e -> e.seniority, mapping(e -> e.salary, averagingDouble(s -> s)))`', 1, 'Also correct.'],
  ['`partitioningBy(e -> e.seniority)`', 0, 'Needs a Predicate.'],
  ['`toList()` alone', 0, 'No averaging.']],
 'Downstream collectors.'],
['streams', 'sorted() …', [
  ['uses natural order with no argument', 1, 'Comparable.'],
  ['accepts a Comparator', 1, 'sorted(comparator).'],
  ['is terminal', 0, 'Intermediate.'],
  ['must see all elements before emitting (stateful)', 1, 'Correct.']],
 'sorted is a stateful intermediate op.'],
['fp-basics', 'Why is FP style helpful for concurrency?', [
  ['Immutable data needs no locks', 1, 'Correct.'],
  ['Pure functions have no shared state to corrupt', 1, 'Correct.'],
  ['Streams can be parallelised easily', 1, 'parallelStream().'],
  ['It forbids threads', 0, 'No.']],
 'No shared mutable state → fewer races.'],
['func-ifaces', '`Predicate<Integer> odd = x -> x % 2 == 1;` Which are valid?', [
  ['`odd.test(3)` → true', 1, 'Correct.'],
  ['`odd.negate().test(3)` → false', 1, 'Default method.'],
  ['`odd.and(x -> x > 2).test(3)` → true', 1, 'Combined.'],
  ['`odd.apply(3)`', 0, 'Predicate has test, not apply.']],
 'Predicates combine with and/or/negate.'],
['func-ifaces', 'Function composition:', [
  ['`f.andThen(g)` applies f then g', 1, 'Correct.'],
  ['`f.compose(g)` applies g then f', 1, 'Correct.'],
  ['`Function.identity()` returns its input', 1, 'Correct.'],
  ['Functions cannot be combined', 0, 'They can.']],
 'Compose small functions.']
]);
