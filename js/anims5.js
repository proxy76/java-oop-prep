/* anims5.js — Basic theory diagrams */
{
const A = J.A, { on, off, show, hide, mv, set } = J;

A.pillars = { h: 290, init(s) {
  const cards = [
    ['Encapsulation', 'hide the data', '<div style="border:2px solid currentColor;border-radius:8px;padding:6px;margin:6px 0"><small>private balance</small><small>private iban</small></div><small>public deposit()<br>public withdraw()</small>'],
    ['Abstraction', 'show only what matters', '<div style="border:2px dashed currentColor;border-radius:8px;padding:6px;margin:6px 0">«interface» Shape<br><small>area()</small></div><small>how area() is computed is hidden</small>'],
    ['Inheritance', 'reuse by "is-a"', '<div style="margin:6px 0">Employee<br>▲<br>Manager</div><small>Manager inherits name, salary and adds bonus</small>'],
    ['Polymorphism', 'one call, many forms', '<div style="margin:6px 0"><code>shape.area()</code><br>→ Circle.area()<br>→ Square.area()</div><small>the real object decides at run time</small>']];
  const c = cards.map((k, i) => s.n(8 + i * 158, 14, 150, 262, `<b class="ttl">${k[0]}</b><small>${k[1]}</small>${k[2]}`, 'l h'));
  return { c };
}, steps: [
  ['The four pillars of OOP — every theory question about "basic OOP concepts" is built on them.'],
  ['**Encapsulation**: keep fields `private` inside the class and expose safe public methods. The inside can change without breaking users.', c => { show(c.c[0]); on(c.c[0], 'hl'); }],
  ['**Abstraction**: users work with a simple contract (an interface or abstract class) and ignore the details behind it.', c => { off(c.c[0], 'hl'); show(c.c[1]); on(c.c[1], 'hl'); }],
  ['**Inheritance**: a subclass reuses and extends a superclass ("is-a").', c => { off(c.c[1], 'hl'); show(c.c[2]); on(c.c[2], 'hl'); }],
  ['**Polymorphism**: the same call works on different subtypes; the object\'s real class picks the method at run time.', c => { off(c.c[2], 'hl'); show(c.c[3]); on(c.c[3], 'hl'); }]
] };

A.cohcoup = { h: 330, init(s) {
  s.t(10, 4, 300, '<b>Cohesion</b> <small>— looks INSIDE one class</small>');
  const good = s.n(10, 28, 140, 108, '<b>Invoice</b><hr>addLine()<br>total()<br>applyTax()', 'l h');
  const bad = s.n(160, 28, 140, 108, '<b>Utils</b><hr>sendEmail()<br>parseDate()<br>drawChart()', 'l h');
  s.t(10, 150, 300, '<b>Coupling</b> <small>— looks BETWEEN classes</small>');
  const A1 = s.n(20, 180, 60, 34, 'A', ''), B1 = s.n(130, 180, 60, 34, 'B', ''), C1 = s.n(75, 262, 60, 34, 'C', '');
  const ar = [s.ar(82, 197, 126, 197, 'r h'), s.ar(60, 216, 90, 258, 'r h'), s.ar(150, 216, 120, 258, 'r h'), s.ar(128, 190, 84, 190, 'r h')];
  const cnt = s.t(200, 200, 110, '<small>4 dependencies → change A, B and C may break</small>', 'h');
  s.t(330, 4, 300, '<small><b>↑ cohesion</b> &nbsp; → <b>coupling</b></small>');
  const q = [['High cohesion<br>Low coupling<br><b>GOAL ✓</b>', 'g', 340, 30], ['High cohesion<br>High coupling<br><small>focused but tangled</small>', 'y', 490, 30], ['Low cohesion<br>Low coupling<br><small>isolated "god" classes</small>', 'y', 340, 180], ['Low cohesion<br>High coupling<br><b>WORST ✗</b>', 'r', 490, 180]]
    .map(([t, c, x, y]) => s.n(x, y, 140, 140, t, c + ' h'));
  return { good, bad, ar, cnt, q };
}, steps: [
  ['Two different questions: **cohesion** = do the things *inside* a class belong together? **coupling** = how much do classes *depend on each other*?'],
  ['**High cohesion**: Invoice only does invoice work — one reason to change. **Low cohesion**: Utils mixes unrelated jobs.', c => { show(c.good); on(c.good, 'g'); show(c.bad); on(c.bad, 'r'); }],
  ['**Coupling** = the arrows between classes. Many arrows (each class knows the internals of others) = **high coupling**: one change ripples everywhere.', c => { c.ar.forEach(show); show(c.cnt); }],
  ['Put the two together: four combinations.', c => c.q.forEach(show)],
  ['Aim for **HIGH cohesion and LOW coupling**: small focused classes that talk through small interfaces. That makes code easier to understand, test, reuse and change.', c => { on(c.q[0], 'hl', 'pulse'); on(c.q[3], 'hr'); }]
] };

A.abstraction = { h: 250, init(s) {
  const cl = s.n(10, 90, 120, 60, '<b>Client code</b><small>list.add(x)</small>');
  const i = s.n(210, 80, 170, 80, '«interface» <b>List</b><small>add(), get(), size()</small>', 'b');
  s.ar(132, 120, 206, 120, 'thick');
  const cur = s.n(420, 10, 210, 230, '', 'z h');
  const im = [s.n(440, 40, 170, 60, 'ArrayList<small>array, copying, capacity…</small>', 'h'), s.n(440, 140, 170, 60, 'LinkedList<small>nodes, links…</small>', 'h')];
  const a = [s.ar(382, 110, 436, 70, 'd h'), s.ar(382, 130, 436, 170, 'd h')];
  const sw = s.t(150, 196, 260, '<small>swap ArrayList ↔ LinkedList — client code unchanged</small>', 'h');
  return { cur, im, a, sw };
}, steps: [
  ['**Abstraction** = show *what* an object does, hide *how*. The client only knows the List contract.'],
  ['Behind the contract are concrete implementations with lots of details the client never sees.', c => { show(c.cur); c.im.forEach(show); c.a.forEach(show); }],
  ['Because the client depends only on the abstraction, the implementation can be replaced without touching client code. In Java: interfaces and abstract classes.', c => { show(c.sw); on(c.im[1], 'g'); }]
] };

A.inhcomp = { h: 270, init(s) {
  s.t(20, 4, 280, '<b>Inheritance — "is-a"</b>');
  const v = s.n(60, 34, 160, 44, 'Vehicle', ''), car = s.n(60, 150, 160, 44, 'Car extends Vehicle', 'b');
  s.path('M140 148L140 84'); s.shape('M132 86l8 -12l8 12z');
  s.t(340, 4, 280, '<b>Composition — "has-a"</b>', 'h').id = 'ct';
  const car2 = s.n(340, 34, 140, 60, 'Car<small>private Engine engine</small>', 'b h');
  const eng = s.n(500, 150, 130, 44, 'Engine', 'h'), ln = s.ar(480, 80, 560, 146, 'h', false), dm = s.shape('M482 74l10 4l-2 10l-10 -4z', 'fill h');
  const call = s.n(340, 210, 290, 40, '<code>car.start()</code> → <code>engine.start()</code> (delegation)', 'm h');
  return { car2, eng, ln, dm, call, ct: s.el.querySelector('#ct') };
}, steps: [
  ['Two ways to reuse code. **Inheritance**: Car *is a* Vehicle and inherits its members. Strong, fixed at compile time; only one superclass.'],
  ['**Composition**: Car *has an* Engine as a field and delegates work to it.', c => { [c.ct, c.car2, c.eng, c.ln, c.dm].forEach(show); }],
  ['Calls are forwarded to the part. You can swap the Engine object (even at run time), and Car exposes only what it wants. Rule of thumb: inherit only for a real "is-a" that passes the Liskov test; otherwise compose.', c => show(c.call)]
] };

A.overload = { h: 290, init(s) {
  s.t(10, 4, 320, '<b>Overloading</b> <small>— same name, other parameters</small>');
  const o = ['print(int x)', 'print(String s)', 'print(double d)'].map((t, i) => s.n(20, 34 + i * 50, 200, 40, t, 'm'));
  const call1 = s.n(20, 200, 200, 40, 'print("hi")', 'm tok h');
  const c1 = s.t(20, 248, 290, '<small>chosen by the <b>compiler</b> from argument types</small>', 'h');
  s.t(340, 4, 300, '<b>Overriding</b> <small>— subclass redefines it</small>');
  const an = s.n(360, 34, 200, 44, 'Animal.sound() → "..."', 'm'), dg = s.n(360, 134, 200, 44, 'Dog.sound() → "Woof"', 'm');
  s.path('M460 132L460 84'); s.shape('M452 86l8 -12l8 12z');
  const call2 = s.n(360, 200, 220, 40, 'Animal a = new Dog(); a.sound()', 'm tok h');
  const c2 = s.t(340, 248, 290, '<small>chosen by the <b>JVM at run time</b> from the real object</small>', 'h');
  return { o, call1, c1, dg, call2, c2 };
}, steps: [
  ['Same name, two very different mechanisms.'],
  ['**Overloading**: the compiler looks at the declared argument types and picks `print(String)` — *compile time* (static binding). Return type alone cannot distinguish overloads.', c => { show(c.call1); show(c.c1); on(c.o[1], 'g'); }],
  ['**Overriding**: same signature in a subclass. `a.sound()` runs `Dog.sound()` because the object is a Dog — *run time* (dynamic binding). Rules: same signature, covariant return, no narrower access, no broader checked exceptions.', c => { show(c.call2); show(c.c2); on(c.dg, 'g'); }]
] };

A.passval = { h: 300, init(s) {
  s.t(10, 4, 200, '<small><b>Stack</b></small>'); s.t(420, 4, 200, '<small><b>Heap</b></small>');
  const mx = s.n(10, 24, 170, 36, 'main: x = 5', 'm');
  const mp = s.n(10, 70, 170, 36, 'main: p', 'm');
  const obj = s.n(420, 60, 200, 50, ':Point x = 1', 'm');
  const pa = s.ar(182, 88, 416, 85, 'b');
  const fx = s.n(10, 150, 170, 36, 'change: x = 5', 'm y h');
  const fp = s.n(10, 196, 170, 36, 'change: p', 'm y h');
  const pa2 = s.ar(182, 214, 416, 100, 'y h');
  const obj2 = s.n(420, 200, 200, 50, 'new :Point x = 9', 'm h');
  const note = s.n(200, 250, 430, 44, '', 'l h');
  return { mx, fx, fp, pa2, obj, obj2, note, s };
}, steps: [
  ['Java is **always pass-by-value**. For objects, the *value* passed is the reference (the arrow).'],
  ['`change(x, p)` gets **copies**: a copy of 5 and a copy of the arrow to the same Point.', c => { show(c.fx); show(c.fp); show(c.pa2); }],
  ['Inside: `x = 99` changes only the copy → main\'s x is still 5. `p.x = 7` goes through the copied arrow → **the shared object changes**, main sees 7.', c => { set(c.fx, 'change: x = 99'); set(c.obj, ':Point x = 7'); on(c.obj, 'g'); show(c.note); set(c.note, 'main: x == 5, p.x == 7'); }],
  ['`p = new Point(9)` only redirects the **copy** of the arrow — main still points to the old object. So a method can modify an object, but can never make the caller\'s variable point elsewhere.', c => { show(c.obj2); c.pa2.setAttribute('d', 'M182 214L416 225'); set(c.note, 'still: main.p → Point x = 7 (the new Point is lost)'); }]
] };

A.eqeq = { h: 250, init(s) {
  const r = ['a', 'b', 'c'].map((n, i) => s.n(20, 30 + i * 70, 80, 40, n, 'm'));
  const o1 = s.n(380, 40, 200, 50, ':String "hi" <small>@1</small>', 'm'), o2 = s.n(380, 150, 200, 50, ':String "hi" <small>@2</small>', 'm');
  s.ar(102, 50, 376, 62, 'b'); s.ar(102, 120, 376, 172, 'b'); s.ar(102, 190, 376, 76, 'b');
  const res = s.n(140, 215, 480, 30, '', 'm h');
  return { r, o1, o2, res };
}, steps: [
  ['`String a = new String("hi"); String b = new String("hi"); String c = a;`'],
  ['`a == b` → **false**: `==` on references asks "same object?" — these are two different objects.', c => { show(c.res); set(c.res, 'a == b → false   (different arrows)'); on(c.o1, 'r'); on(c.o2, 'r'); }],
  ['`a.equals(b)` → **true**: String overrides `equals` to compare the characters.', c => { off(c.o1, 'r'); off(c.o2, 'r'); on(c.o1, 'g'); on(c.o2, 'g'); set(c.res, 'a.equals(b) → true   (same content)'); }],
  ['`a == c` → **true**: same arrow. For primitives `==` compares values. Classes that don\'t override `equals` inherit Object\'s version, which is just `==`.', c => { off(c.o2, 'g'); set(c.res, 'a == c → true   (same object)'); }]
] };

A.solid = { h: 300, init(s) {
  const R = [['S', 'Single Responsibility', 'one class = one reason to change', 'Invoice ≠ InvoicePrinter'], ['O', 'Open / Closed', 'add new behaviour by extending, not editing', 'new TaxRule subclass'], ['L', 'Liskov Substitution', 'a subtype must work wherever its supertype works', 'Manager usable as Employee'], ['I', 'Interface Segregation', 'many small interfaces, not one fat one', 'Readable, Writable'], ['D', 'Dependency Inversion', 'depend on abstractions, not concrete classes', 'App → «MessageService»']];
  const rows = R.map((r, i) => [s.n(10, 8 + i * 57, 46, 46, r[0], 'c b big h'), s.n(66, 8 + i * 57, 300, 46, `<b>${r[1]}</b><small>${r[2]}</small>`, 'l h'), s.n(380, 8 + i * 57, 250, 46, '<small>e.g.</small> ' + r[3], 'y h')]);
  return { rows };
}, steps: [
  ['**SOLID** — five design principles that keep cohesion high and coupling low.'],
  ['**S**ingle Responsibility and **O**pen/Closed.', c => { c.rows[0].forEach(show); c.rows[1].forEach(show); }],
  ['**L**iskov Substitution — the test of a correct inheritance.', c => c.rows[2].forEach(show)],
  ['**I**nterface Segregation and **D**ependency Inversion (the idea behind dependency injection).', c => { c.rows[3].forEach(show); c.rows[4].forEach(show); }]
] };

A.dpfam = { h: 290, init(s) {
  const F = [['Creational', 'HOW objects are created', ['Factory Method', 'Builder', 'Prototype', 'Singleton', 'Abstract Factory']], ['Structural', 'HOW objects are combined', ['Adapter', 'Decorator', 'Composite', 'Facade', 'Proxy']], ['Behavioral', 'HOW objects interact', ['Strategy', 'Observer', 'Chain of Resp.', 'Iterator', 'Command']]];
  const cols = F.map((f, i) => { const x = 10 + i * 212; return [s.n(x, 10, 200, 56, `<b>${f[0]}</b><small>${f[1]}</small>`, 'b h'), ...f[2].map((p, j) => s.n(x + 10, 80 + j * 40, 180, 32, p, 'h'))]; });
  return { cols };
}, steps: [
  ['A **design pattern** = a named, reusable solution to a recurring design problem (problem → solution → consequences). They give a shared vocabulary and lower coupling.'],
  ['**Creational** patterns decide which class to instantiate and how to build objects.', c => c.cols[0].forEach(show)],
  ['**Structural** patterns compose classes/objects into larger structures (often by wrapping).', c => c.cols[1].forEach(show)],
  ['**Behavioral** patterns distribute responsibilities and communication between objects.', c => c.cols[2].forEach(show)]
] };
}
