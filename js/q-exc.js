J.addQ('exc', [
['checked', 'Which are **checked** exceptions?', [
  ['IOException', 1, 'Checked: extends Exception, not RuntimeException.'],
  ['NumberFormatException', 0, 'Unchecked: extends IllegalArgumentException → RuntimeException.'],
  ['NullPointerException', 0, 'Unchecked: RuntimeException.'],
  ['InterruptedException', 1, 'Checked: that is why sleep/join/wait need try/catch.']],
 'Checked = Exception subclasses outside RuntimeException.'],
['checked', 'Which are **unchecked** exceptions?', [
  ['ArithmeticException', 1, 'RuntimeException (e.g. / by zero).'],
  ['SQLException', 0, 'Checked.'],
  ['ArrayIndexOutOfBoundsException', 1, 'RuntimeException.'],
  ['ClassNotFoundException', 0, 'Checked (e.g. from readObject).']],
 'Unchecked = RuntimeException family + Error.'],
['checked', 'About checked vs unchecked exceptions:', [
  ['Checked exceptions must be caught or declared with `throws`', 1, 'Correct: "catch or declare".'],
  ['Unchecked exceptions are RuntimeException, Error and their subclasses', 1, 'Correct.'],
  ['The compiler forces you to handle unchecked exceptions', 0, 'Wrong: that is exactly what "unchecked" means.'],
  ['Error and its subclasses are checked', 0, 'Wrong: Errors are unchecked.']],
 'Compiler checks only checked exceptions.'],
['checked', 'Which classes are direct subclasses of Throwable?', [
  ['Error', 1, 'Yes.'],
  ['Exception', 1, 'Yes.'],
  ['RuntimeException', 0, 'It extends Exception.'],
  ['IOException', 0, 'It extends Exception.']],
 'Throwable → Error, Exception.'],
['checked', 'Typical causes of each kind:', [
  ['Unchecked: programming bugs (null, bad index, bad cast)', 1, 'Correct.'],
  ['Checked: problems outside the program (missing file, network, DB)', 1, 'Correct.'],
  ['Error: serious JVM problems (OutOfMemoryError, StackOverflowError)', 1, 'Correct — don\'t catch them.'],
  ['Checked: division by zero', 0, 'ArithmeticException is unchecked.']],
 'Bugs → unchecked; environment → checked; JVM → Error.'],
['checked', 'Which situations make a method throw an exception?', [
  ['Calling a method that throws a checked exception', 1, 'e.g. new FileInputStream(name).'],
  ['Detecting an error and executing `throw`', 1, 'e.g. throw new IllegalArgumentException().'],
  ['A programming error like `a[-1] = 0`', 1, 'ArrayIndexOutOfBoundsException.'],
  ['An internal JVM error', 1, 'e.g. OutOfMemoryError.']],
 'Four sources of exceptions.'],
['propagation', 'An exception is thrown in c(), called by b(), called by main(). Only main has a matching catch. What happens?', [
  ['The rest of c() is skipped', 1, 'Correct: execution leaves c immediately.'],
  ['b() continues normally after the call to c()', 0, 'Wrong: b\'s frame is popped too.'],
  ['The exception propagates down the call stack to main, which handles it', 1, 'Correct.'],
  ['The program always terminates', 0, 'Wrong: main catches it and continues.']],
 'Uncaught exceptions climb down the stack until caught.'],
['propagation', 'What happens if no method catches an exception?', [
  ['The thread terminates', 1, 'Correct.'],
  ['The stack trace is printed', 1, 'Correct: list of active frames.'],
  ['The JVM retries the method', 0, 'Wrong.'],
  ['The exception is silently ignored', 0, 'Wrong.']],
 'Uncaught → thread dies with a stack trace.'],
['propagation', 'What does a **stack trace** show?', [
  ['The chain of method calls (frames) active when the exception was thrown', 1, 'Correct.'],
  ['The class and message of the exception', 1, 'Correct: e.g. java.lang.ArithmeticException: / by zero.'],
  ['Source line numbers of each frame', 1, 'Correct (if debug info is present).'],
  ['The values of all variables', 0, 'Wrong.']],
 'Stack trace = where it happened and how we got there.'],
['propagation', 'Each thread has…', [
  ['its own call stack', 1, 'Correct.'],
  ['one frame per active method call', 1, 'Correct: activation record.'],
  ['a shared stack with all other threads', 0, 'Wrong: stacks are per thread.'],
  ['its exceptions propagated along its own stack', 1, 'Correct.']],
 'Exceptions travel along the stack of the thread that threw them.'],
['try-catch', 'What is printed?', [
  ['F 1', 1, 'Correct: finally runs before the method returns, then main prints 1.'],
  ['1', 0, 'finally always runs.'],
  ['1 F', 0, 'finally runs before control returns to the caller.'],
  ['Compile error', 0, 'Legal.']],
 'finally runs even after return.',
 `static int f() {
    try { return 1; }
    finally { System.out.print("F "); }
}
System.out.println(f());`],
['try-catch', 'Which statements about `finally` are true?', [
  ['It runs when no exception occurs', 1, 'Correct.'],
  ['It runs when an exception is caught', 1, 'Correct.'],
  ['It runs even when the exception is not caught by that try', 1, 'Correct: before propagating.'],
  ['It is used to release resources', 1, 'Correct.']],
 'finally always runs (except System.exit / JVM crash).'],
['try-catch', 'Why does this not compile?', [
  ['The second catch is unreachable: FileNotFoundException is a subclass of IOException', 1, 'Correct: catch specific types first.'],
  ['You cannot have two catch blocks', 0, 'Many are allowed.'],
  ['FileNotFoundException is unchecked', 0, 'It is checked.'],
  ['catch blocks must be inside finally', 0, 'Nonsense.']],
 'Specific catch before general catch.',
 `try { read(); }
catch (IOException e) { … }
catch (FileNotFoundException e) { … }`],
['try-catch', 'About try-with-resources:', [
  ['Resources must implement AutoCloseable', 1, 'Correct.'],
  ['Resources are closed automatically, even if an exception occurs', 1, 'Correct.'],
  ['Resources are closed in the same order they were declared', 0, 'Wrong: reverse order.'],
  ['It may still have catch and finally blocks', 1, 'Correct.']],
 'try (resources) { } closes them for you.'],
['try-catch', 'What is printed?', [
  ['ACDE', 1, 'A, the division throws (B skipped), catch prints C, finally D, then E.'],
  ['ABCDE', 0, 'B is skipped.'],
  ['ACD', 0, 'Execution continues after the try statement.'],
  ['ABDE', 0, 'The exception is caught.']],
 'After a throw the rest of try is skipped.',
 `try {
    System.out.print("A");
    int x = 1 / 0;
    System.out.print("B");
} catch (ArithmeticException e) {
    System.out.print("C");
} finally {
    System.out.print("D");
}
System.out.print("E");`],
['try-catch', 'Which multi-catch is valid?', [
  ['`catch (ParseException | IOException e)`', 1, 'Valid: unrelated types.'],
  ['`catch (IOException | FileNotFoundException e)`', 0, 'Invalid: alternatives may not be subclasses of each other.'],
  ['`catch (ParseException e, IOException f)`', 0, 'Invalid syntax.'],
  ['`catch (NullPointerException | ArithmeticException e)`', 1, 'Valid.']],
 'Multi-catch: unrelated exception types joined with |.'],
['try-catch', 'Which are valid try structures?', [
  ['try { } catch (Exception e) { }', 1, 'Valid.'],
  ['try { } finally { }', 1, 'Valid: catch is optional if finally exists.'],
  ['try { }', 0, 'Invalid: needs catch or finally (or resources).'],
  ['try (var r = open()) { }', 1, 'Valid: try-with-resources alone.']],
 'try needs catch, finally, or resources.'],
['try-catch', 'What is printed?', [
  ['FCx', 1, 'f\'s finally prints F before the exception propagates; main catches it and prints Cx.'],
  ['CxF', 0, 'finally of f runs before the caller\'s catch.'],
  ['Cx', 0, 'finally always runs.'],
  ['F then a crash', 0, 'It is caught in main.']],
 'finally runs before propagation continues.',
 `static void f() {
    try { throw new RuntimeException("x"); }
    finally { System.out.print("F"); }
}
try { f(); } catch (RuntimeException e) { System.out.print("C" + e.getMessage()); }`],
['try-catch', 'When an exception is thrown inside a try block…', [
  ['The remaining statements of the try block are skipped', 1, 'Correct.'],
  ['The first catch whose type matches is executed', 1, 'Correct: order matters.'],
  ['All matching catch blocks are executed', 0, 'Only the first match.'],
  ['If none matches, finally runs and the exception propagates', 1, 'Correct.']],
 'First matching catch, then finally.'],
['checked', 'A method calls `new FileInputStream(name)` which declares `throws FileNotFoundException`. Which options compile?', [
  ['Wrap it in try/catch(FileNotFoundException)', 1, 'Catch.'],
  ['Declare `throws FileNotFoundException` on the method', 1, 'Declare.'],
  ['Declare `throws IOException` on the method', 1, 'A superclass also covers it.'],
  ['Do nothing', 0, 'Compile error: unreported checked exception.']],
 'Catch or declare (the exception or a superclass).'],
['custom-exc', 'How do you create your own **checked** exception?', [
  ['`class MyException extends Exception`', 1, 'Correct.'],
  ['`class MyException extends RuntimeException`', 0, 'That makes it unchecked.'],
  ['`class MyException extends IOException`', 1, 'Correct: still checked.'],
  ['`class MyException implements Throwable`', 0, 'Throwable is a class, not an interface.']],
 'Extend Exception (or a checked subclass).'],
['custom-exc', 'What is exception **chaining**?', [
  ['Wrapping a low-level exception as the cause of a higher-level one', 1, 'Correct: `new ServiceException("msg", e)`.'],
  ['It keeps the root cause for debugging', 1, 'Correct: visible as "Caused by:" in the stack trace.'],
  ['Catching the same exception twice', 0, 'No.'],
  ['Calling several methods that each throw', 0, 'No.']],
 'Chain = keep the cause.'],
['custom-exc', 'Which are good exception practices?', [
  ['Catch more specific exceptions before general ones', 1, 'So specific handling isn\'t hidden.'],
  ['Use exceptions for normal control flow such as exiting a loop', 0, 'Use conditions for expected situations.'],
  ['Include context in messages ("User ID cannot be null; input: …")', 1, 'Helps debugging.'],
  ['Catch an exception only if you can handle it; otherwise propagate', 1, 'Correct.']],
 'Specific, meaningful, handled where it makes sense.'],
['custom-exc', 'How can a constructor refuse to create an object with invalid arguments?', [
  ['Throw an exception, e.g. IllegalArgumentException', 1, 'The only way to stop object creation.'],
  ['Return null', 0, 'Constructors have no return value.'],
  ['Return false', 0, 'Same.'],
  ['Call System.gc()', 0, 'Irrelevant.']],
 'throw in the constructor.'],
['custom-exc', 'About assertions (`assert x > 0 : "msg";`):', [
  ['They are enabled by default', 0, 'Wrong: disabled by default; enable with -ea.'],
  ['A failed assertion throws AssertionError', 1, 'Correct.'],
  ['They should not validate user input of public methods', 1, 'Correct: they may be off.'],
  ['They should have no side effects', 1, 'Correct.']],
 'Assertions check internal assumptions during development.'],
['custom-exc', 'Where are assertions appropriate?', [
  ['Checking internal invariants (`assert time > 0`)', 1, 'Yes.'],
  ['Unreachable switch defaults (`default: assert false`)', 1, 'Yes: control-flow invariants.'],
  ['Pre/postconditions of private methods during testing', 1, 'Yes.'],
  ['Checking that a user typed a valid e-mail', 0, 'No: use real validation and exceptions.']],
 'Assertions = developer checks, not input validation.'],
['try-catch', 'What does `throw` vs `throws` mean?', [
  ['`throw` actually throws an exception object', 1, 'Correct: `throw new X()`.'],
  ['`throws` in a method header declares exceptions it may throw', 1, 'Correct.'],
  ['They are interchangeable', 0, 'No.'],
  ['`throws` creates an exception object', 0, 'No — it only declares.']],
 'throw = do it; throws = warn about it.'],
['try-catch', 'What is printed?', [
  ['23', 1, 'The cast fails with ClassCastException, caught by the multi-catch (2), then finally (3).'],
  ['123', 0, '1 is never reached.'],
  ['3', 0, 'The exception is caught.'],
  ['2', 0, 'finally also runs.']],
 'Bad casts throw ClassCastException at run time.',
 `try {
    Object o = "text";
    Integer i = (Integer) o;
    System.out.print("1");
} catch (ClassCastException | NullPointerException e) {
    System.out.print("2");
} finally {
    System.out.print("3");
}`],
['try-catch', 'What does this method return?', [
  ['2', 1, 'A return in finally overrides the try\'s return (bad practice).'],
  ['1', 0, 'Overridden by finally.'],
  ['12', 0, 'Only one value can be returned.'],
  ['Compile error', 0, 'It compiles (with a warning).']],
 'Never return from finally.',
 `static int g() {
    try { return 1; }
    finally { return 2; }
}`],
['checked', 'Which exceptions are subclasses of IllegalArgumentException?', [
  ['NumberFormatException', 1, 'Yes.'],
  ['IllegalStateException', 0, 'No: sibling under RuntimeException.'],
  ['NullPointerException', 0, 'No.'],
  ['ClassCastException', 0, 'No: a direct subclass of RuntimeException.']],
 'NumberFormatException extends IllegalArgumentException.'],
['checked', 'Which should you normally NOT catch?', [
  ['OutOfMemoryError', 1, 'Errors signal JVM problems the program can\'t fix.'],
  ['StackOverflowError', 1, 'Same: fix the infinite recursion instead.'],
  ['FileNotFoundException', 0, 'You usually should handle it (ask for another file, use defaults…).'],
  ['NullPointerException (instead fix the bug)', 1, 'Programming bugs should be fixed, not caught.']],
 'Catch what you can recover from.'],
['try-catch', 'What do the three handling strategies for an error look like?', [
  ['Correct it internally and continue (e.g. use default settings)', 1, 'Yes.'],
  ['Inform the user and let them retry ("enter another filename")', 1, 'Yes.'],
  ['On critical failure, shut down gracefully, releasing resources and saving state', 1, 'Yes.'],
  ['Swallow it with an empty catch block', 0, 'Hides the problem.']],
 'Recover, inform, or fail gracefully.'],
['try-catch', 'Which statement about `e.printStackTrace()` is true?', [
  ['It prints the exception and the frames to standard error', 1, 'Correct.'],
  ['It rethrows the exception', 0, 'No.'],
  ['It fixes the exception', 0, 'No.'],
  ['It is often used in simple catch blocks while learning', 1, 'Yes (production code usually logs).']],
 'printStackTrace = diagnostic output.'],
['propagation', 'A method declares `throws IOException` instead of catching. This is useful when…', [
  ['The method cannot handle the problem sensibly itself', 1, 'Let a higher level decide.'],
  ['A caller has more context to react (e.g. ask the user)', 1, 'Correct.'],
  ['You want the exception to disappear', 0, 'It propagates; it does not disappear.'],
  ['The exception is unchecked', 0, 'Unchecked ones need no declaration.']],
 'Propagate when you can\'t handle.'],
['try-catch', 'Which classes can be used in try-with-resources?', [
  ['FileInputStream', 1, 'Implements Closeable/AutoCloseable.'],
  ['Connection (JDBC)', 1, 'AutoCloseable.'],
  ['PreparedStatement', 1, 'AutoCloseable.'],
  ['String', 0, 'Not AutoCloseable.']],
 'Anything AutoCloseable.'],
['checked', 'What happens with this code? `public void m() { Thread.sleep(100); }`', [
  ['Compile error: unreported InterruptedException', 1, 'sleep throws a checked exception.'],
  ['It sleeps 100 ms', 0, 'It doesn\'t compile.'],
  ['Run-time InterruptedException always', 0, 'Not even compiled.'],
  ['Fixed by adding `throws InterruptedException` or a try/catch', 1, 'Correct.']],
 'sleep → catch or declare InterruptedException.'],
['propagation', 'Once a method throws an exception (not caught inside it)…', [
  ['It does not return a value to its caller', 1, 'Correct.'],
  ['Its local variables are discarded with its frame', 1, 'Correct.'],
  ['The caller receives null', 0, 'Wrong.'],
  ['finally blocks inside it still run', 1, 'Correct.']],
 'Throwing ends the method abnormally.'],
['custom-exc', '`class FileFormatException extends IOException { public FileFormatException(String m) { super(m); } }` — which are true?', [
  ['It is a checked exception', 1, 'IOException is checked.'],
  ['`super(m)` stores the message returned by getMessage()', 1, 'Correct.'],
  ['Methods throwing it must declare it (or a superclass)', 1, 'Correct.'],
  ['It is unchecked', 0, 'No.']],
 'Custom exceptions inherit checkedness from their parent.'],
['try-catch', 'Before Java 7, closing a stream in finally required…', [
  ['A nested try/catch because close() itself throws IOException', 1, 'Correct — verbose; try-with-resources fixes it.'],
  ['Nothing special', 0, 'close() throws a checked exception.'],
  ['Declaring the stream outside the try so finally can see it', 1, 'Correct.'],
  ['Calling System.exit', 0, 'No.']],
 'try-with-resources removes this boilerplate.'],
['checked', 'Which is the correct hierarchy?', [
  ['Object → Throwable → Exception → RuntimeException → NullPointerException', 1, 'Correct.'],
  ['Object → Exception → Throwable', 0, 'Reversed.'],
  ['Throwable → Error → IOException', 0, 'IOException is under Exception.'],
  ['Throwable → RuntimeException → Exception', 0, 'Reversed.']],
 'Throwable at the top.'],
['propagation', 'Exceptions vs return codes — advantages of exceptions:', [
  ['Error handling is separated from normal code', 1, 'Correct.'],
  ['Errors cannot be silently ignored (checked ones)', 1, 'Correct.'],
  ['Errors propagate automatically to a level that can handle them', 1, 'Correct.'],
  ['They make programs faster', 0, 'Not a performance feature.']],
 'Separate, enforce, propagate.'],
['try-catch', 'Can a catch block throw a new exception?', [
  ['Yes, e.g. to translate/chain it', 1, 'Common pattern.'],
  ['No', 0, 'It can.'],
  ['The finally block still runs', 1, 'Correct.'],
  ['The new exception propagates to the caller', 1, 'Correct (unless caught elsewhere).']],
 'catch can rethrow or wrap.'],
['custom-exc', 'Why document thrown exceptions with `@throws` in Javadoc?', [
  ['So callers know which failures to expect', 1, 'Correct.'],
  ['It is especially important for checked exceptions', 1, 'Correct.'],
  ['The compiler requires it', 0, 'No — `throws` is required for checked, Javadoc is not.'],
  ['It makes the method faster', 0, 'No.']],
 'Documentation for callers.'],
['checked', '`String s = null; s.length();` throws…', [
  ['NullPointerException', 1, 'Calling a method on null.'],
  ['IllegalArgumentException', 0, 'No.'],
  ['A checked exception', 0, 'NPE is unchecked.'],
  ['Nothing', 0, 'It throws.']],
 'Methods on null → NPE.'],
['checked', 'Is this method valid? `void m() throws RuntimeException { }`', [
  ['Yes — you may declare unchecked exceptions, though it is not required', 1, 'Correct.'],
  ['No — only checked exceptions can be declared', 0, 'Wrong.'],
  ['Callers must catch RuntimeException', 0, 'No: it is unchecked.'],
  ['It documents a possible failure', 1, 'Correct.']],
 'Declaring unchecked is optional.']
]);
