/* anims.js — animated diagrams. Stage is 640 px wide; each step = [caption, fn(ctx)] */
{
const A = J.A, { on, off, show, hide, mv, set } = J;
const H = 'h';

/* ================= OOP BASICS ================= */
A.classObj = { h: 260, init(s) {
  const c = s.n(20, 30, 170, 190, '<b class="ttl">class Student</b><hr>name : String<br>grade : int<hr>study()<br>getGrade()', 'l b');
  s.t(20, 228, 170, '<small>blueprint (in code)</small>');
  s.t(420, 4, 200, '<small><b>Heap</b> — real objects live here</small>');
  const data = [['"Ana"', 9], ['"Ben"', 7], ['"Cleo"', 10]];
  const o = data.map((d, i) => s.n(420, 28 + i * 72, 190, 58, `<b>:Student</b><br>name=${d[0]} grade=${d[1]}`, 'm h'));
  const a = o.map((_, i) => s.ar(192, 120, 416, 57 + i * 72, 'd b h'));
  const r = ['s1', 's2', 's3'].map((v, i) => s.n(250, 36 + i * 72, 70, 40, v, 'm h'));
  const ra = [s.ar(322, 56, 416, 57, 'h'), s.ar(322, 128, 416, 129, 'h'), s.ar(322, 200, 416, 60, 'r h')];
  return { o, a, r, ra };
}, steps: [
  ['A **class** is a blueprint: it declares fields (state) and methods (behaviour) but stores no data itself.'],
  ['`new Student("Ana", 9)` builds an **object** on the heap with its own field values.', c => { show(c.o[0]); show(c.a[0]); }],
  ['Every `new` creates another, independent object from the same blueprint.', c => { show(c.o[1]); show(c.a[1]); show(c.o[2]); show(c.a[2]); }],
  ['Variables do not contain objects — they hold **references** (arrows) to them.', c => { c.a.forEach(hide); show(c.r[0]); show(c.r[1]); show(c.ra[0]); show(c.ra[1]); }],
  ['`Student s3 = s1;` copies the reference, not the object: s1 and s3 now point to the **same** object (and the third object has no reference — garbage collector will free it).', c => { show(c.r[2]); show(c.ra[2]); on(c.o[2], 'x'); on(c.o[0], 'hl'); }]
] };

A.immut = { h: 250, init(s) {
  const p = s.n(20, 40, 250, 96, '<b>final class Planet</b><hr>private final String name;<br>private final double size;<br>// no setters', 'l m');
  const bad = s.n(300, 40, 300, 44, '<b>p.setSize(2)</b> → no such method ✗', 'r h');
  const p2 = s.n(380, 130, 220, 70, '<b>new Planet</b><br>name="Earth" size=2.0', 'm g h');
  const a = s.ar(272, 110, 376, 160, 'g h');
  const call = s.t(262, 168, 120, '<small><code>p.withSize(2)</code></small>', 'h');
  const cp = s.n(30, 170, 220, 54, 'getDiscovered() returns a <b>copy</b> of the date', 'y h');
  return { p, bad, p2, a, call, cp };
}, steps: [
  ['Immutable object: class is `final`, fields are `private final`, set once in the constructor, no setters.'],
  ['There is no way to change it after construction — `p.setSize(2)` does not even exist.', c => { show(c.bad); on(c.bad, 'shake'); }],
  ['"Changing" means creating a **new** object; the original stays untouched (like `String.toUpperCase()`).', c => { show(c.p2); show(c.a); show(c.call); }],
  ['Mutable fields (Date, arrays, lists) are copied in and copied out — **defensive copies** — so nobody outside can modify the inside. Bonus: immutables are automatically thread-safe.', c => show(c.cp)]
] };

A.relations = { h: 330, init(s) {
  const rows = [
    ['OrderManager', 'Item', 'Dependency — "uses-a" (dashed arrow): a parameter / local variable', 'd'],
    ['Person', 'Account', 'Association — "knows-a": a field of the other type', ''],
    ['Group', 'Student', 'Aggregation — "has-a" (hollow ◇): parts can move to another whole', 'agg'],
    ['Body', 'Head', 'Composition — strong has-a (filled ◆): parts die with the whole', 'comp'],
    ['Manager', 'Employee', 'Generalization — "is-a" (hollow ▷): inheritance', 'inh']];
  const out = rows.map((r, i) => {
    const y = 10 + i * 64;
    const a = s.n(10, y, 130, 40, r[0], 'h'), b = s.n(330, y, 120, 40, r[1], 'h');
    let line, sh = null;
    if (r[3] === 'agg' || r[3] === 'comp') { line = s.ar(158, y + 20, 328, y + 20, 'h', false); sh = s.shape(`M141 ${y + 20}l9 -7l9 7l-9 7z`, (r[3] === 'comp' ? 'fill ' : '') + 'h'); }
    else if (r[3] === 'inh') { line = s.ar(141, y + 20, 316, y + 20, 'h', false); sh = s.shape(`M316 ${y + 12}l13 8l-13 8z`, 'h'); }
    else line = s.ar(141, y + 20, 328, y + 20, (r[3] ? 'd ' : '') + 'h');
    const t = s.t(462, y + 2, 172, '<small>' + r[2] + '</small>', 'h');
    return [a, b, line, sh, t];
  });
  return { out };
}, steps: [
  ['Classes collaborate through 5 kinds of relationships. UML draws each with a different line.'],
  ['**Dependency**: OrderManager just *uses* an Item inside a method — the weakest link.', c => c.out[0].forEach(show)],
  ['**Association**: Person keeps a reference to Account (a field). Can be uni- or bidirectional, with multiplicities (1, *).', c => c.out[1].forEach(show)],
  ['**Aggregation** (hollow diamond on the whole): a Student can be moved from one Group to another.', c => c.out[2].forEach(show)],
  ['**Composition** (filled diamond): a Head cannot be moved to another Body — the part lives and dies with the whole.', c => c.out[3].forEach(show)],
  ['**Generalization / inheritance** (hollow triangle points to the superclass): Manager *is an* Employee.', c => c.out[4].forEach(show)]
] };

A.ctorChain = { h: 280, init(s) {
  s.t(20, 6, 260, '<small><b>Call stack</b> (top = running)</small>');
  const fr = ['Manager(name, sal, bonus)', 'Employee(name, sal)', 'Person(name)', 'Object()'].map((t, i) => s.n(20, 210 - i * 52, 250, 42, t, 'm h'));
  const lab = ['', 'super(name, sal)', 'super(name)', 'implicit super()'].map((t, i) => s.t(280, 222 - i * 52, 140, '<small>' + t + '</small>', 'h'));
  s.t(400, 6, 220, '<small><b>The new Manager object</b></small>');
  const parts = [['Object part', ''], ['Person: name', '"Ana"'], ['Employee: salary', '100'], ['Manager: bonus', '0.5']].map((p, i) => s.n(420, 200 - i * 48, 200, 40, p[0] + ' = <b>?</b>', 'h'));
  return { fr, lab, parts };
}, steps: [
  ['`new Manager("Ana", 100, 0.5)` — constructors are **not inherited**, but each one **chains** to its superclass constructor first.'],
  ['Manager\'s constructor starts and immediately calls `super(name, sal)` (must be the first statement).', c => { show(c.fr[0]); }],
  ['Employee\'s constructor calls `super(name)`…', c => { show(c.fr[1]); show(c.lab[1]); }],
  ['…Person\'s constructor calls `super()` implicitly…', c => { show(c.fr[2]); show(c.lab[2]); }],
  ['…all the way up to `Object()`, the root of every class.', c => { show(c.fr[3]); show(c.lab[3]); show(c.parts[0]); set(c.parts[0], 'Object part ✓'); on(c.parts[0], 'g'); }],
  ['Bodies then run **top-down**: Person sets `name` first…', c => { hide(c.fr[3]); hide(c.lab[3]); show(c.parts[1]); set(c.parts[1], 'Person: name = <b>"Ana"</b>'); on(c.parts[1], 'g'); }],
  ['…then Employee sets `salary`, then Manager sets `bonus`. The object is complete only when the stack unwinds.', c => { hide(c.fr[2]); hide(c.fr[1]); hide(c.lab[2]); hide(c.lab[1]); show(c.parts[2]); show(c.parts[3]); set(c.parts[2], 'Employee: salary = <b>100</b>'); set(c.parts[3], 'Manager: bonus = <b>0.5</b>'); on([c.parts[2], c.parts[3]], 'g'); }]
] };

A.dispatch = { h: 270, init(s) {
  s.n(20, 20, 250, 34, 'Employee e = new Manager();', 'm');
  const ref = s.n(20, 110, 120, 50, '<b>e</b><small>declared: Employee</small>', 'b');
  const obj = s.n(20, 200, 160, 50, '<b>:Manager</b><small>real object (heap)</small>');
  s.ar(80, 162, 80, 196, 'b');
  const E = s.n(380, 20, 220, 92, '<b>Employee</b><hr><span id="er">raise()</span><br>toString()', 'l');
  const M = s.n(380, 150, 220, 108, '<b>Manager</b> extends Employee<hr><span>raise() <small>@Override</small></span><br>bonus()', 'l');
  s.path('M490 148L490 116', ''); s.shape('M482 118l8 -12l8 12z');
  const ck = s.ar(142, 130, 376, 60, 'b d h');
  const rt = s.ar(182, 225, 376, 205, 'g thick h');
  const bad = s.n(200, 62, 160, 40, 'e.bonus() ✗ compile error', 'r h');
  return { ref, obj, E, M, ck, rt, bad };
}, steps: [
  ['The **reference type** (Employee) and the **object type** (Manager) can differ — allowed because a Manager *is an* Employee (Liskov substitution).'],
  ['**Compile time**: `e.raise()` — the compiler only looks at the reference type. Employee has `raise()`, so it compiles.', c => { show(c.ck); on(c.E, 'hl'); }],
  ['**Run time**: the JVM looks at the real object. It is a Manager, so **Manager\'s overriding `raise()` runs** — dynamic binding / polymorphism.', c => { off(c.E, 'hl'); show(c.rt); on(c.M, 'g'); }],
  ['But `e.bonus()` does **not compile**: Employee has no `bonus()`, even if the object does. You would need a cast `((Manager) e).bonus()`.', c => { show(c.bad); on(c.bad, 'shake'); }],
  ['Remember: **overriding** (same signature in subclass) is chosen at *run time*; **overloading** (same name, different parameters) is chosen at *compile time*.']
] };

A.access = { h: 290, init(s) {
  const cols = ['Same class', 'Same package', 'Subclass (other package)', 'Any class (world)'];
  cols.forEach((c, i) => s.n(170 + i * 115, 10, 108, 46, '<small><b>' + c + '</b></small>', 'z'));
  const mods = ['private', '(default)', 'protected', 'public'], allow = [[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 1, 1, 1]];
  const rows = mods.map((m, r) => {
    const lab = s.n(20, 66 + r * 54, 130, 44, m, 'm h');
    const cells = allow[r].map((ok, i) => s.n(170 + i * 115, 66 + r * 54, 108, 44, ok ? '✓ visible' : '✗ hidden', 'h ' + (ok ? 'g' : 'r')));
    return [lab, ...cells];
  });
  return { rows };
}, steps: [
  ['Access modifiers decide **who can see** a member. From most closed to most open:'],
  ['`private` — only inside the same class. Use it for fields (encapsulation).', c => c.rows[0].forEach(show)],
  ['*no modifier* (package-private) — any class in the **same package**.', c => c.rows[1].forEach(show)],
  ['`protected` — same package **plus subclasses in other packages** (through inheritance).', c => c.rows[2].forEach(show)],
  ['`public` — everyone. Overriding may **widen** access (protected → public) but never narrow it.', c => c.rows[3].forEach(show)]
] };

A.staticA = { h: 250, init(s) {
  s.n(10, 10, 300, 230, 'Class area (one per class)', 'z');
  const cnt = s.n(30, 50, 260, 60, '<b>static int count = 0</b><small>ONE copy, shared</small>', 'b');
  s.n(30, 130, 260, 44, 'static Counter.getCount()', 'm');
  const objs = [0, 1, 2].map(i => s.n(380, 20 + i * 76, 220, 56, `<b>:Counter</b> id = ${i + 1}<small>own copy of instance field</small>`, 'h'));
  const ar = [0, 1, 2].map(i => s.ar(378, 48 + i * 76, 292, 80, 'd b h'));
  return { cnt, objs, ar };
}, steps: [
  ['`static` members belong to the **class**, not to an object. There is exactly one copy.'],
  ['`new Counter()` → constructor does `count++; id = count;`', c => { show(c.objs[0]); show(c.ar[0]); set(c.cnt, '<b>static int count = 1</b><small>ONE copy, shared</small>'); }],
  ['A second object sees and increments the **same** `count`…', c => { show(c.objs[1]); show(c.ar[1]); set(c.cnt, '<b>static int count = 2</b><small>ONE copy, shared</small>'); }],
  ['…and a third. Each object has its own `id` (instance field) but they all share `count`. Static methods have no `this`, so they cannot touch instance fields directly.', c => { show(c.objs[2]); show(c.ar[2]); set(c.cnt, '<b>static int count = 3</b><small>ONE copy, shared</small>'); on(c.cnt, 'pulse'); }]
] };

A.coupling = { h: 270, init(s) {
  s.t(20, 4, 280, '<b>Tight coupling, low cohesion</b>');
  const L = [[30, 40], [180, 40], [30, 170], [180, 170]].map(([x, y], i) => s.n(x, y, 100, 60, 'Module ' + 'ABCD'[i] + '<small>does a bit of everything</small>'));
  const la = [[130, 70, 178, 70], [80, 102, 80, 168], [130, 190, 178, 190], [230, 102, 230, 168], [130, 100, 178, 170], [178, 100, 130, 170]].map(p => s.ar(...p, 'r', false));
  s.t(350, 4, 280, '<b>Loose coupling, high cohesion</b>', 'h').id = 'rt';
  const R = [['Billing', 'only money'], ['Users', 'only accounts'], ['Mailer', 'only e-mails']].map(([n, d], i) => s.n(350 + (i % 2) * 150, 40 + Math.floor(i / 2) * 130, 120, 60, `<b>${n}</b><small>${d}</small>`, 'g h'));
  const I = s.n(420, 120, 120, 34, '«interface»', 'd h');
  const ra = [s.ar(410, 102, 450, 118, 'g h'), s.ar(560, 102, 510, 118, 'g h'), s.ar(470, 168, 470, 156, 'g h')];
  return { L, la, R, I, ra, rt: s.el.querySelector('#rt') };
}, steps: [
  ['**Coupling** = how much a class depends on other classes. **Cohesion** = how focused a class is on one job.'],
  ['Change Module A here and B, C, D may break: everything knows everything (high coupling), and each module mixes jobs (low cohesion).', c => { on(c.L[0], 'r', 'shake'); setTimeout(() => c.L.slice(1).forEach(m => on(m, 'y')), 500); }],
  ['Goal: **high cohesion** (one reason to change per class — SRP) and **low coupling** (talk through small interfaces).', c => { show(c.rt); c.R.forEach(show); show(c.I); c.ra.forEach(show); }],
  ['Now a change inside Billing stays inside Billing. Easier to test, reuse and modify.', c => on(c.R[0], 'hl')]
] };

A.boxing = { h: 240, init(s) {
  s.t(20, 4, 200, '<small><b>Stack</b> (primitives & refs)</small>'); s.t(380, 4, 220, '<small><b>Heap</b> (objects)</small>');
  const x = s.n(20, 30, 150, 40, 'int x = 5', 'm');
  const y = s.n(20, 90, 150, 40, 'Integer y', 'm h');
  const yo = s.n(380, 90, 160, 40, ':Integer value=5', 'm h');
  const ya = s.ar(172, 110, 376, 110, 'b h');
  const z = s.n(20, 150, 150, 40, 'int z = y  → 5', 'm h');
  const ab = s.n(200, 180, 420, 50, '<code>Integer a=127,b=127; a==b</code> → true (cached)<br><code>Integer c=128,d=128; c==d</code> → <b>false</b> — use <code>equals</code>', 'y h');
  return { y, yo, ya, z, ab };
}, steps: [
  ['Primitives (`int`, `double`, `boolean`…) are plain values. Each has a **wrapper class** (`Integer`, `Double`, `Boolean`…) that is a real, immutable object.'],
  ['**Autoboxing**: `Integer y = x;` — Java wraps the int in an Integer object automatically.', c => { show(c.y); show(c.yo); show(c.ya); }],
  ['**Unboxing**: `int z = y;` — the value is taken out again. (If `y` were `null` → NullPointerException!)', c => show(c.z)],
  ['Wrappers are objects, so `==` compares **references**. Small values (−128…127) are cached, larger ones are not. Always compare wrappers with `equals()`. Needed for generics: `List<Integer>`, never `List<int>`.', c => show(c.ab)]
] };

A.sealed = { h: 240, init(s) {
  const sh = s.n(240, 10, 170, 50, '<b>sealed</b> class Shape<small>permits Circle, Rectangle</small>', 'b');
  const ci = s.n(80, 110, 150, 46, '<b>final</b> Circle', 'h');
  const re = s.n(420, 110, 170, 46, '<b>non-sealed</b> Rectangle', 'h');
  const a1 = s.ar(155, 108, 280, 62, 'h'), a2 = s.ar(505, 108, 370, 62, 'h');
  const sq = s.n(440, 190, 130, 40, 'Square ✓', 'g h'), a3 = s.ar(505, 188, 505, 158, 'h');
  const tr = s.n(60, 190, 230, 40, 'Triangle extends Shape ✗', 'r h'), a4 = s.ar(175, 188, 300, 62, 'r d h');
  return { ci, re, a1, a2, sq, a3, tr, a4 };
}, steps: [
  ['A **sealed** class lists exactly which classes may extend it (`permits`).'],
  ['Each permitted subclass must say how the hierarchy continues: `final` (stop), `sealed` (restrict again) or `non-sealed` (open again).', c => { [c.ci, c.re, c.a1, c.a2].forEach(show); }],
  ['`non-sealed` Rectangle can be extended freely, so `Square extends Rectangle` is fine…', c => { show(c.sq); show(c.a3); }],
  ['…but `Triangle extends Shape` is a **compile error**: it is not in the permits list. Great for safe `switch` pattern matching.', c => { show(c.tr); show(c.a4); on(c.tr, 'shake'); }]
] };

/* ================= INTERFACES ================= */
A.ifaceVsAbs = { h: 270, init(s) {
  const an = s.n(20, 20, 170, 56, '<b>abstract class</b> Animal<small>state + some code</small>', 'l');
  const bi = s.n(20, 120, 110, 44, '<b>class</b> Bird', 'h');
  const ifs = ['Flyable', 'Swimmable', 'Comparable'].map((n, i) => s.n(285 + i * 120, 20, 112, 54, '«interface»<br><b>' + n + '</b>', 'd h'));
  const d = s.n(240, 196, 160, 56, '<b>class Duck</b>', 'b');
  const e1 = s.ar(270, 194, 120, 80, 'thick');
  const e2 = s.ar(256, 204, 132, 150, 'r h');
  const x = s.n(150, 120, 150, 34, 'only ONE extends ✗', 'r h');
  const im = [s.ar(330, 194, 341, 78, 'd b h'), s.ar(350, 194, 461, 78, 'd b h'), s.ar(380, 194, 581, 78, 'd b h')];
  return { bi, ifs, e2, x, im };
}, steps: [
  ['An **abstract class** says what a class *is* (it can hold fields, constructors and code). Duck `extends` Animal.'],
  ['Java has **single inheritance** for classes: Duck cannot also extend Bird.', c => { show(c.bi); show(c.e2); show(c.x); on(c.x, 'shake'); }],
  ['An **interface** says what a class *can do* — a contract. A class can `implement` **many** interfaces.', c => { hide(c.e2); hide(c.x); hide(c.bi); c.ifs.forEach(show); c.im.forEach(show); }],
  ['Interfaces: no instance fields (only `public static final` constants), no constructors; methods are `public abstract` by default, plus `default`, `static` (and `private`) methods since Java 8/9.']
] };

A.compare = { h: 250, init(s) {
  const emps = [['Dan', 300], ['Ana', 120], ['Eve', 250], ['Bob', 90], ['Cid', 180]];
  const bars = emps.map(([n, v], i) => s.n(40 + i * 115, 200 - v * .55, 90, v * .55, `<b>${n}</b><small>${v}</small>`, 'b'));
  const lab = s.t(40, 210, 560, '<small>unsorted</small>');
  return { emps, bars, lab };
}, steps: [
  ['Five employees, unsorted.'],
  ['`Arrays.sort(emps)` uses **Comparable** — the class\'s own *natural order*, `compareTo` (here by salary). Negative = before, 0 = equal, positive = after.', c => {
    const ord = c.emps.map((e, i) => i).sort((a, b) => c.emps[a][1] - c.emps[b][1]);
    ord.forEach((ix, pos) => c.bars[ix].style.left = 40 + pos * 115 + 'px'); set(c.lab, '<small>natural order: <code>compareTo</code> → salary ascending</small>'); }],
  ['`Arrays.sort(emps, Comparator.comparing(Employee::getName))` uses a **Comparator** — an external, swappable order. Same objects, different order, no change to the class.', c => {
    const ord = c.emps.map((e, i) => i).sort((a, b) => c.emps[a][0].localeCompare(c.emps[b][0]));
    ord.forEach((ix, pos) => c.bars[ix].style.left = 40 + pos * 115 + 'px'); set(c.lab, '<small>Comparator: <code>compare(a, b)</code> → by name</small>'); c.bars.forEach(b => on(b, 'pulse')); }],
  ['Rule of thumb: **Comparable** = one built-in order (`compareTo(T o)`, java.lang). **Comparator** = many extra orders (`compare(T a, T b)`, java.util, functional interface → lambdas).']
] };

A.diamond = { h: 260, init(s) {
  s.n(60, 20, 200, 64, '«interface» A<br><code>default hello()</code>', 'd');
  s.n(380, 20, 200, 64, '«interface» B<br><code>default hello()</code>', 'd');
  const c = s.n(220, 120, 200, 56, 'class C implements A, B', 'b');
  s.ar(260, 118, 180, 88, 'd'); s.ar(380, 118, 460, 88, 'd');
  const err = s.n(200, 196, 240, 44, 'which hello()? ✗ compile error', 'r h');
  const fix = s.n(140, 196, 360, 44, '<code>public void hello(){ A.super.hello(); }</code>', 'g m h');
  return { err, fix, c };
}, steps: [
  ['**Default methods** add implemented methods to interfaces so old implementing classes don\'t break.'],
  ['The "diamond": C inherits two different default `hello()` methods. The compiler refuses to guess.', c => { show(c.err); on(c.err, 'shake'); }],
  ['Fix: C **must override** `hello()`, and may choose one with `A.super.hello()`.', c => { hide(c.err); show(c.fix); off(c.c, 'b'); on(c.c, 'g'); }],
  ['Other rules: a method from a **class always wins** over a default method; `static` interface methods are **not inherited** — call them as `A.helper()`.']
] };

/* ================= ENUMS ================= */
A.enumA = { h: 240, init(s) {
  const old = s.n(20, 20, 280, 80, 'static final int I3=1, I5=2, I7=3;<br>processor = 42; <span style="color:var(--bad)">// compiles!</span>', 'm l');
  const e = s.n(340, 20, 280, 40, 'enum Processor { I3, I5, I7 }', 'm b h');
  const k = ['I3', 'I5', 'I7'].map((n, i) => s.n(340 + i * 95, 80, 85, 54, `<b>${n}</b><small>ordinal ${i}</small>`, 'h'));
  const v = s.n(340, 150, 280, 36, '<code>values()</code> → [I3, I5, I7]', 'h');
  const vo = s.n(340, 194, 280, 36, '<code>valueOf("I5")</code> → I5', 'h');
  const x = s.n(20, 120, 280, 40, 'Processor p = 42; ✗ type-safe', 'r h');
  return { old, e, k, v, vo, x };
}, steps: [
  ['Before enums: "magic" int constants. Not type-safe — any int is accepted, and printing gives `2` instead of `I5`.', c => on(c.old, 'y')],
  ['An **enum** is a type with a fixed set of named constants. Each constant is a single object created once.', c => { show(c.e); c.k.forEach(show); }],
  ['Now the compiler only accepts Processor values. Compare with `==`, use in `switch`.', c => { show(c.x); on(c.x, 'shake'); }],
  ['Free methods: `values()`, `valueOf(String)` (IllegalArgumentException if no match), `name()`, `ordinal()` (position from 0), `compareTo` by ordinal. Enums can have fields, methods and a **private** constructor — but you can never call `new`.', c => { show(c.v); show(c.vo); }]
] };

/* ================= NESTED CLASSES & LAMBDAS ================= */
A.nested = { h: 310, init(s) {
  s.n(10, 10, 620, 290, 'class Outer', 'z');
  const b = [
    [30, 45, 280, 70, '<b>static class Nested</b><small>no link to an Outer object<br>new Outer.Nested()</small>'],
    [330, 45, 280, 70, '<b>class Inner</b> (non-static)<small>has hidden Outer.this<br>outer.new Inner()</small>'],
    [30, 140, 280, 120, '<b>void m() {</b><br>&nbsp;&nbsp;<b>class Local {…}</b><br><b>}</b><small>visible only in that block; can use effectively final locals</small>'],
    [330, 140, 280, 120, '<b>new Runnable() { … }</b><small>anonymous: no name, one object, declared + created in one expression; no constructor</small>']
  ].map(r => s.n(r[0], r[1], r[2], r[3], r[4], 'l h'));
  return { b };
}, steps: [
  ['A **nested class** is declared inside another class. There are four kinds.'],
  ['**Static nested class**: like a top-level class, but namespaced and able to see Outer\'s private static members. Example: `LinkedList.Node`.', c => show(c.b[0])],
  ['**Inner (member) class**: every object is tied to an Outer object and can read its private fields. Example: an Iterator.', c => show(c.b[1])],
  ['**Local class**: declared inside a method; captures local variables that are final / effectively final.', c => show(c.b[2])],
  ['**Anonymous class**: no name — implement an interface or extend a class on the spot. Lambdas replace them for functional interfaces.', c => show(c.b[3])]
] };

A.innerRef = { h: 240, init(s) {
  const out = s.n(30, 40, 220, 70, '<b>:BankAccount</b><br>private balance = <b id="bal">100</b>', 'l');
  const inn = s.n(380, 40, 220, 70, '<b>:InterestAdder</b> (inner)<br>rate = 5', 'l h');
  const hid = s.n(380, 130, 220, 46, 'hidden field <code>BankAccount.this</code>', 'y h');
  const ar = s.ar(378, 150, 252, 90, 'y thick h');
  const run = s.n(30, 150, 300, 70, '<code>balance += balance * rate / 100;</code><small>reads the OUTER object\'s private field</small>', 'm l h');
  return { out, inn, hid, ar, run };
}, steps: [
  ['An outer BankAccount object with a **private** balance.'],
  ['Inside a BankAccount method: `new InterestAdder(5)` (i.e. `this.new InterestAdder(5)`) creates an inner object.', c => show(c.inn)],
  ['The compiler secretly gives it a reference to the outer object — `BankAccount.this` — passed through its constructor.', c => { show(c.hid); show(c.ar); }],
  ['So the inner class can read and change the outer object\'s private state directly.', c => { show(c.run); set(c.out, '<b>:BankAccount</b><br>private balance = <b>105</b>'); on(c.out, 'g', 'pulse'); }],
  ['A **static** nested class has no such reference — it cannot access instance fields of Outer without being given an object.']
] };

A.lambda = { h: 280, init(s) {
  const lines = [
    'printProducts(roster, new CheckProduct() {',
    '    public boolean test(Product p) {',
    '        return p.getPrice() > 55;',
    '    }',
    '});'];
  const L = lines.map((t, i) => s.n(20, 20 + i * 30, 600, 28, t.replace(/ /g, '&nbsp;'), 'm l'));
  const lam = s.n(20, 190, 600, 34, 'printProducts(roster, p -> p.getPrice() > 55);', 'm g h');
  const mr = s.n(20, 234, 600, 34, 'names.forEach(System.out::println);   // method reference', 'm b h');
  return { L, lam, mr };
}, steps: [
  ['An **anonymous class** implementing the functional interface `CheckProduct` (it has exactly one abstract method: `test`).'],
  ['The interface name, the method name, its return type and parameter type are all **predictable** — the compiler already knows them.', c => { on(c.L[0], 'y'); on(c.L[1], 'y'); }],
  ['Only the parameter `p` and the expression `p.getPrice() > 55` carry real information.', c => { on(c.L[0], 'x'); on(c.L[1], 'x'); on(c.L[3], 'x'); on(c.L[4], 'x'); on(c.L[2], 'hl'); }],
  ['A **lambda** keeps just that: `(params) -> expression` or `(params) -> { statements; }`. It can only target a **functional interface**.', c => show(c.lam)],
  ['When the lambda only calls an existing method, write a **method reference**: `Class::staticMethod`, `obj::method`, `Class::instanceMethod`, `Class::new`.', c => show(c.mr)]
] };
}
