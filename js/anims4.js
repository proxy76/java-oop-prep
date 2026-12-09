/* anims4.js — OOAD, JDBC, design patterns, DI, testing */
{
const A = J.A, { on, off, show, hide, mv, set } = J;

/* ================= OOAD & JDBC ================= */
A.nouns = { h: 290, init(s) {
  s.n(10, 6, 620, 54, '"A <u>user</u> registers with <u>email</u> and <u>password</u>. A <u>paper</u> has a <u>title</u> and <u>keywords</u> and belongs to a <u>track</u>. A <u>reviewer</u> gives a <u>grade</u>. The <u>system</u> sends…"', 'l');
  [['Concept → class', 20], ['Attribute → field', 230], ['Not in domain', 440]].map(([t, x]) => s.n(x, 150, 185, 130, t, 'z'));
  const words = [['User', 0], ['Paper', 0], ['Track', 0], ['Reviewer', 0], ['email', 1], ['title', 1], ['grade', 1], ['System', 2]];
  const w = words.map((x, i) => s.n(20 + (i % 4) * 150, 68 + Math.floor(i / 4) * 40, 110, 34, x[0], 'm'));
  const put = (c, kind, x0, cls) => { let k = 0; c.words.forEach((x, i) => { if (x[1] !== kind) return; mv(c.w[i], x0 + (k % 2) * 88, 182 + Math.floor(k / 2) * 44); c.w[i].style.width = '80px'; on(c.w[i], cls); k++; }); };
  return { w, words, put };
}, steps: [
  ['**Domain modelling** starts from the requirements text: underline the **nouns**.'],
  ['Independent things with several properties → **concepts** (classes): User, Paper, Track, Reviewer.', c => c.put(c, 0, 30, 'b')],
  ['Values that only describe a concept → **attributes** (fields): email, title, grade.', c => c.put(c, 1, 240, 'y')],
  ['"System" is the software itself → not a domain class. Then draw a UML class diagram, add relations and multiplicities, and iterate (analysis → design → implementation).', c => { c.put(c, 2, 450, 'r'); on(c.w[7], 'x'); }]
] };

A.layers = { h: 290, init(s) {
  const L = [['Presentation / UI', 'controllers, views'], ['Service / business logic', 'use cases, rules'], ['Domain model', 'Paper, Review, User…'], ['Data access (DAO / repository)', 'JDBC, SQL'], ['Database', 'MariaDB']]
    .map(([t, d], i) => s.n(120, 10 + i * 56, 400, 46, `<b>${t}</b><small>${d}</small>`, i === 2 ? 'b h' : 'h'));
  const ar = [0, 1, 2, 3].map(i => s.ar(540, 34 + i * 56, 540, 86 + i * 56, 'h'));
  return { L, ar };
}, steps: [
  ['**Layered architecture**: code is split in horizontal layers, each with one concern (implemented as packages in Java).', c => { show(c.L[0]); show(c.L[1]); }],
  ['The **domain** layer holds the business concepts — model it carefully, or you build a good app for the wrong problem.', c => show(c.L[2])],
  ['The **DAO** layer isolates SQL/JDBC from the rest of the code.', c => { show(c.L[3]); show(c.L[4]); }],
  ['Upper layers depend on lower layers only (strict: only the one directly below). Onion/clean architecture puts the domain at the centre.', c => c.ar.forEach(show)]
] };

A.jdbc = { h: 280, init(s) {
  const st = [['DriverManager.getConnection(url, user, pass)', 'Connection'], ['con.prepareStatement("SELECT … WHERE city = ?")', 'PreparedStatement'], ['ps.setString(1, "Iasi"); ps.executeQuery()', 'ResultSet'], ['while (rs.next()) rs.getString("name")', 'rows → objects'], ['close() (try-with-resources)', 'released']];
  const b = st.map(([c, r], i) => [s.n(10, 10 + i * 54, 400, 44, c, 'm l h'), s.n(470, 10 + i * 54, 160, 44, r, 'b h'), s.ar(412, 32 + i * 54, 466, 32 + i * 54, 'h')]);
  return { b };
}, steps: [
  ['**JDBC** = the Java API for relational databases. A DBMS-specific **driver** implements it, so you can switch DBMS by switching driver. URL: `jdbc:mariadb://localhost:3306/jdbcex`.'],
  ['1. Open a **Connection**.', c => c.b[0].forEach(show)],
  ['2. Create a **(Prepared)Statement**. `executeQuery()` for SELECT → ResultSet; `executeUpdate()` for INSERT/UPDATE/DELETE → number of rows changed.', c => { c.b[1].forEach(show); c.b[2].forEach(show); }],
  ['3. Walk the **ResultSet** with `next()` (cursor starts before the first row) and map rows to objects.', c => c.b[3].forEach(show)],
  ['4. **Close** everything (ResultSet, Statement, Connection) — try-with-resources does it for you. Wrap all of this in a **DAO** class behind an interface.', c => c.b[4].forEach(show)]
] };

A.sqli = { h: 230, init(s) {
  s.n(10, 10, 620, 40, 'user types:  <b>\' OR \'1\'=\'1</b>', 'm y');
  const st = s.n(10, 70, 620, 60, '"SELECT * FROM users WHERE name = \'" + input + "\'"<br>→ … WHERE name = \'\' OR \'1\'=\'1\'   → returns ALL rows ✗', 'm l h');
  const ps = s.n(10, 150, 620, 60, 'ps = con.prepareStatement("… WHERE name = ?"); ps.setString(1, input);<br>→ input is just a value, never SQL ✓', 'm l h');
  return { st, ps };
}, steps: [
  ['Never build SQL by gluing strings with user input.'],
  ['A plain Statement executes the attacker\'s text as SQL: **SQL injection**.', c => { show(c.st); on(c.st, 'r'); }],
  ['A **PreparedStatement** is precompiled with `?` placeholders; parameters are sent separately and escaped. Bonus: cached by the DBMS → faster when repeated.', c => { show(c.ps); on(c.ps, 'g'); }]
] };

/* ================= DESIGN PATTERNS ================= */
A.factory = { h: 260, init(s) {
  const cl = s.n(10, 100, 120, 50, '<b>Client</b><small>knows only MyList</small>');
  const f = s.n(190, 90, 200, 70, '<b>MyList.getList(type)</b><small>static factory method</small>', 'b');
  const p = ['MyArrayList', 'MyLinkedList', 'MySynchronizedList'].map((t, i) => s.n(450, 20 + i * 80, 180, 50, t, 'h'));
  const ar = p.map((_, i) => s.ar(392, 125, 446, 45 + i * 80, 'h'));
  const ret = s.n(10, 200, 380, 40, 'returns it typed as <b>MyList</b>', 'g h');
  return { p, ar, ret };
}, steps: [
  ['**Factory Method** (creational): clients ask a method for an object instead of calling `new SomeConcreteClass()`.'],
  ['`getList(ListType.ARRAY)` decides at **run time** which subclass to instantiate.', c => { c.p.forEach(show); show(c.ar[0]); on(c.p[0], 'b'); }],
  ['The client receives the **interface type** — it is decoupled from the concrete classes, which can change or be replaced freely.', c => show(c.ret)],
  ['Static factory methods also have *meaningful names* and can reuse instances: `List.of`, `LocalDate.of`, `Integer.valueOf`, `EnumSet.of`.']
] };

A.builder = { h: 260, init(s) {
  const steps = ['new CarBuilder("Ford", 2018, …)', '.sound(Sound.MP3)', '.navigation(Navigation.GPS)', '.build()'];
  const L = steps.map((t, i) => s.n(10, 10 + i * 46, 340, 38, t, 'm l h'));
  const car = s.n(400, 20, 220, 170, '', 'l');
  return { L, car };
}, steps: [
  ['**Builder** (creational): build a complex object step by step — no telescoping constructors with 8 parameters.'],
  ['The builder is created with the **required** fields.', c => { show(c.L[0]); set(c.car, '<b>CarBuilder</b><hr>brand=Ford, year=2018…<br>sound = RadioCD <small>(default)</small><br>nav = None <small>(default)</small>'); }],
  ['Optional parts are set with chained methods that `return this`.', c => { show(c.L[1]); show(c.L[2]); set(c.car, '<b>CarBuilder</b><hr>brand=Ford, year=2018…<br>sound = <b>MP3</b><br>nav = <b>GPS</b>'); on(c.car, 'pulse'); }],
  ['`build()` calls a private Car constructor that copies the builder → an **immutable** Car. Builder is often a static nested class: `new Car.CarBuilder(...)`.', c => { show(c.L[3]); set(c.car, '<b>Car</b> (immutable)<hr>Ford 2018 125hp DIESEL<br>sound = MP3<br>nav = GPS'); on(c.car, 'g'); }]
] };

A.proto = { h: 230, init(s) {
  const p = s.n(20, 60, 200, 100, '<b>prototype: "Warrior"</b><hr>str 10 · con 8 · dex 5…', 'l b');
  const c1 = s.n(400, 20, 220, 80, '', 'l h'), c2 = s.n(400, 120, 220, 80, '', 'l h');
  const a1 = s.ar(222, 100, 396, 60, 'd h'), a2 = s.ar(222, 120, 396, 160, 'd h');
  return { c1, c2, a1, a2 };
}, steps: [
  ['**Prototype** (creational): make new objects by **cloning** a ready-made one, e.g. from a registry of templates.'],
  ['`warrior.clone()` → an exact copy, without knowing its concrete class.', c => { show(c.c1); show(c.a1); set(c.c1, '<b>clone 1</b><hr>str 10 · con 8 · dex 5…'); }],
  ['Change the copy (`setName("Bob")`) — the prototype stays the same. Implement `Cloneable` and `clone()` (`super.clone()` is a **shallow** copy: copy mutable fields yourself for a deep copy).', c => { show(c.c2); show(c.a2); set(c.c2, '<b>clone 2</b><hr>name = "Bob" · str 10…'); on(c.c2, 'g'); }]
] };

A.adapter = { h: 230, init(s) {
  const cl = s.n(10, 80, 140, 60, '<b>Client</b><small>needs PersonalInformation</small>');
  const ad = s.n(230, 70, 180, 80, '<b>Adapter</b><small>implements PersonalInformation, wraps PersonalData</small>', 'b');
  const ae = s.n(480, 70, 150, 80, '<b>PersonalData</b><small>getName(), getBDay()…</small>', 'y');
  const a1 = s.ar(152, 110, 226, 110, 'h'), a2 = s.ar(412, 110, 476, 110, 'h');
  const t = s.n(160, 170, 320, 50, '', 'm h');
  return { a1, a2, t };
}, steps: [
  ['**Adapter** (structural): the client expects one interface, the service offers another — like a travel plug adapter.'],
  ['The client calls `getPersonalInformation()` on the adapter…', c => show(c.a1)],
  ['…which calls `getName()`, `getBDay()`… on the wrapped object and converts the result.', c => show(c.a2)],
  ['Result returned in the format the client wants. Neither existing class was changed.', c => { show(c.t); set(c.t, '{"name":"Ana","year":2003,…}'); on(c.t, 'g'); }]
] };

A.decorator = { h: 260, init(s) {
  const d2 = s.n(150, 30, 340, 210, 'SyncDecorator', 'z h');
  const d1 = s.n(200, 70, 240, 130, 'LoggingDecorator', 'z h');
  const core = s.n(250, 110, 140, 50, '<b>MyArrayList</b>', 'b');
  const call = s.n(10, 10, 110, 36, 'add("x")', 'm tok top h');
  const log = s.n(500, 30, 130, 50, '', 'lb');
  return { d1, d2, call, log, core };
}, steps: [
  ['**Decorator** (structural): add behaviour to an object at run time by **wrapping** it in another object with the **same interface**.'],
  ['`MyList l = new LoggingDecorator(new MyArrayList());`', c => show(c.d1)],
  ['Wrap again: `new SyncDecorator(new LoggingDecorator(...))` — stack features in any order, no subclass explosion.', c => show(c.d2)],
  ['`l.add("x")` passes through each layer (sync → log → real list). Each decorator does its extra work and **delegates**. Java I/O streams work this way (`new BufferedReader(new FileReader(...))`).', c => { show(c.call); mv(c.call, 265, 176); set(c.log, '<small>"added x" printed</small>'); on(c.core, 'pulse'); }]
] };

A.strategy = { h: 230, init(s) {
  const ctx = s.n(20, 70, 200, 80, '<b>Sorter (context)</b><small>uses a Comparator strategy</small>', 'b');
  const st = [['byPrice', 'y'], ['byName', 'g']].map(([t, c], i) => s.n(400, 30 + i * 90, 200, 60, `<b>${t}</b><small>implements Comparator</small>`, c));
  const a = s.ar(222, 110, 396, 60, 'thick'), slot = s.t(240, 140, 150, '<small>plugged: byPrice</small>');
  return { a, slot, s };
}, steps: [
  ['**Strategy** (behavioral): put each algorithm in its own class behind one interface, and choose it at run time.'],
  ['Now the context sorts by price.'],
  ['Swap the strategy — no change to Sorter. `Collections.sort(list, comparator)` is exactly this pattern; a lambda can be a strategy.', c => { c.s.recolor(c.a, 'thick'); c.a.setAttribute('d', 'M222 110L396 150'); set(c.slot, '<small>plugged: byName</small>'); }]
] };

A.observer = { h: 270, init(s) {
  const pg = s.n(20, 100, 160, 70, '<b>Page</b> (subject)<small>List&lt;Follower&gt;</small>', 'b');
  const F = ['Ana', 'Ben', 'Cleo'].map((n, i) => s.n(450, 20 + i * 85, 160, 54, `<b>${n}</b> (observer)`, 'h'));
  const reg = F.map((_, i) => s.ar(448, 47 + i * 85, 184, 135, 'd h'));
  const not = F.map((_, i) => s.ar(184, 135, 446, 47 + i * 85, 'g thick h'));
  const post = s.n(200, 210, 200, 40, '', 'm h');
  return { F, reg, not, post };
}, steps: [
  ['**Observer** (behavioral): observers **subscribe** to a subject; when the subject changes it **notifies** all of them. Producers and consumers of events stay decoupled.'],
  ['Followers register: `page.subscribe(follower)`.', c => { c.F.forEach(show); c.reg.forEach(show); }],
  ['`page.addPost(p)` → loops over its list calling `f.update(p)` on every follower.', c => { c.reg.forEach(hide); c.not.forEach(show); show(c.post); set(c.post, 'update("New post!")'); c.F.forEach(f => on(f, 'g')); }],
  ['Ben unsubscribes → the next post does not reach him. This is the basis of event-driven programming (GUI listeners, callbacks).', c => { c.F.forEach(f => off(f, 'g')); hide(c.not[1]); on(c.F[1], 'x'); [0, 2].forEach(i => on(c.F[i], 'g')); }]
] };

A.chain = { h: 240, init(s) {
  const H = [['EmailNotification', 'Water'], ['TelephoneNotification', 'Fire, Water'], ['Logger', 'all events']].map(([n, d], i) => s.n(140 + i * 165, 60, 150, 70, `<b>${n}</b><small>handles: ${d}</small>`, ''));
  [0, 1].forEach(i => s.ar(292 + i * 165, 95, 302 + i * 165, 95));
  const ev = s.n(20, 75, 90, 40, '', 'tok h');
  const out = s.n(140, 160, 480, 60, '', 'l h');
  return { H, ev, out };
}, steps: [
  ['**Chain of Responsibility** (behavioral): a request travels along a chain of handlers; each handles it and/or passes it to the next.'],
  ['A **Water** event: Email handles it, Telephone handles it, Logger logs it.', c => { show(c.ev); set(c.ev, 'Water'); on(c.ev, 'b'); c.H.forEach(h => on(h, 'g')); show(c.out); set(c.out, 'Email sent · Call made · Event logged'); }],
  ['A **CO2** event: Email skips, Telephone skips, Logger logs. The sender never knows who handled it — loose coupling.', c => { set(c.ev, 'CO2'); off(c.H[0], 'g'); off(c.H[1], 'g'); on(c.H[0], 'x'); on(c.H[1], 'x'); set(c.out, 'Event logged'); }]
] };

/* ================= DI & TESTING ================= */
A.di = { h: 280, init(s) {
  const app = s.n(20, 100, 200, 80, '<b>MyDIApplication</b><small>needs a MessageService</small>', 'b');
  const hard = s.n(240, 115, 200, 50, 'new EmailService() inside ✗', 'r m');
  const ifc = s.n(260, 110, 160, 60, '«interface»<br><b>MessageService</b>', 'd h');
  const impl = [['EmailService', ''], ['SMSService', ''], ['MockService', 'y']].map(([t, c], i) => s.n(470, 20 + i * 90, 150, 50, t, c + ' h'));
  const inj = s.n(240, 220, 220, 48, '<b>Injector / Spring container</b>', 'g h');
  const a1 = s.ar(222, 140, 256, 140, 'd h'), a2 = s.ar(470, 45, 422, 128, 'd h'), a3 = s.ar(350, 218, 160, 184, 'g thick h');
  return { hard, ifc, impl, inj, a1, a2, a3 };
}, steps: [
  ['Without DI the class creates its own dependency: `service = new EmailService();` → hard-coded, **tightly coupled**, impossible to swap or test in isolation.', c => on(c.hard, 'shake')],
  ['Step 1: depend on an **abstraction** (interface), not on a concrete class — the Dependency Inversion Principle.', c => { hide(c.hard); show(c.ifc); show(c.a1); c.impl.forEach(show); show(c.a2); }],
  ['Step 2: someone **outside** creates the service and passes it in — usually through the **constructor**. In Spring, the container (application context) does it for beans marked `@Component` / `@Service`.', c => { show(c.inj); show(c.a3); }],
  ['Swap EmailService → SMSService (`@Primary`, `@Qualifier`, `@Profile`) or a **mock** in tests — without touching MyDIApplication. That is **Inversion of Control**: "don\'t call us, we\'ll call you".', c => { on(c.impl[2], 'pulse'); on(c.impl[1], 'g'); }]
] };

A.scopes = { h: 230, init(s) {
  s.t(20, 6, 280, '<b>@Scope("singleton")</b> (default)');
  const g1 = [0, 1].map(i => s.n(20, 40 + i * 60, 130, 40, 'getBean() #' + (i + 1), 'm'));
  const one = s.n(220, 60, 90, 44, 'bean@1', 'b h'); const sa = [s.ar(152, 60, 216, 78, 'h'), s.ar(152, 120, 216, 90, 'h')];
  s.t(340, 6, 280, '<b>@Scope("prototype")</b>');
  const g2 = [0, 1].map(i => s.n(340, 40 + i * 60, 130, 40, 'getBean() #' + (i + 1), 'm'));
  const two = [0, 1].map(i => s.n(530, 40 + i * 60, 90, 40, 'bean@' + (i + 2), 'y h')); const pa = [0, 1].map(i => s.ar(472, 60 + i * 60, 526, 60 + i * 60, 'h'));
  const note = s.t(20, 170, 600, '<small>Web-only scopes: <b>request</b> (per HTTP request), <b>session</b> (per user session), <b>application</b>, <b>websocket</b>.</small>', 'h');
  return { one, sa, two, pa, note };
}, steps: [
  ['Bean **scope** = how many instances the Spring container makes.'],
  ['**singleton**: one shared instance for the whole container — every request gets the same object.', c => { show(c.one); c.sa.forEach(show); }],
  ['**prototype**: a new instance each time it is requested (like calling `new`).', c => { c.two.forEach(show); c.pa.forEach(show); }],
  ['Use prototype for stateful, non-thread-safe objects; singleton for stateless services (the usual case).', c => show(c.note)]
] };

A.junit = { h: 260, init(s) {
  const T = [['@BeforeAll', 'once', 'y'], ['@BeforeEach', '', 'b'], ['@Test a()', 'new instance', ''], ['@AfterEach', '', 'b'], ['@BeforeEach', '', 'b'], ['@Test b()', 'new instance', ''], ['@AfterEach', '', 'b'], ['@AfterAll', 'once', 'y']];
  const n = T.map(([t, d, c], i) => s.n(10 + (i % 4) * 158, 30 + Math.floor(i / 4) * 110, 146, 56, `<b>${t}</b><small>${d}</small>`, c + ' h'));
  const aaa = s.n(10, 210, 620, 40, 'Each test: <b>Arrange</b> → <b>Act</b> → <b>Assert</b> (assertEquals, assertTrue, assertThrows)', 'g h');
  return { n, aaa };
}, steps: [
  ['JUnit 5 runs test methods annotated with `@Test`. Fixtures prepare the starting state.'],
  ['`@BeforeAll` runs **once** before all tests (static) — e.g. open a shared resource.', c => show(c.n[0])],
  ['For **every** test: `@BeforeEach` → the test → `@AfterEach` (even if it failed). Each test gets a **fresh instance** of the test class → tests are independent.', c => [1, 2, 3].forEach(i => show(c.n[i]))],
  ['Same again for the next test, in any order — never rely on test order or shared mutable static state.', c => [4, 5, 6].forEach(i => show(c.n[i]))],
  ['`@AfterAll` runs **once** at the end. `@ParameterizedTest` with `@ValueSource` / `@CsvSource` / `@MethodSource` repeats one test with many inputs.', c => { show(c.n[7]); show(c.aaa); }]
] };

A.mock = { h: 270, init(s) {
  const svc = s.n(20, 100, 180, 60, '<b>LendingService</b><small>real code under test</small>', 'b');
  const real = s.n(420, 20, 200, 60, '<b>JdbcLoanRepository</b><small>→ database</small>', '');
  const mk = s.n(420, 120, 200, 60, '<b>mock(LoanRepository)</b><small>fake, controlled</small>', 'y h');
  const a1 = s.ar(202, 120, 416, 55, ''), a2 = s.ar(202, 135, 416, 150, 'y thick h');
  const st = s.n(20, 200, 600, 56, '', 'm l h');
  return { real, mk, a1, a2, st };
}, steps: [
  ['A unit test should test **one unit** — not the database. But LendingService talks to a repository.'],
  ['Because the repository is **injected** through the constructor, the test can pass a **Mockito mock** instead.', c => { show(c.mk); c.a1.style.opacity = .2; on(c.real, 'x'); show(c.a2); }],
  ['**Stub** its answer: `when(repo.countActiveLoans(7)).thenReturn(3);` → the service sees 3 loans (the limit).', c => { show(c.st); set(c.st, 'when(repo.countActiveLoans(7)).thenReturn(3);<br>assertFalse(service.borrow(7, book));'); }],
  ['**Verify** the interaction: `verify(repo, never()).save(any(Loan.class));` — no loan was saved. Mocks check *calls*; assertions check *results*.', c => { set(c.st, 'verify(repo, never()).save(any(Loan.class));   ✓<br>verify(repo).save(loan)  → exactly one call with an equal Loan'); on(c.st, 'g'); }]
] };
}
