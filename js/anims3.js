/* anims3.js — concurrency, serialization, functional programming */
{
const A = J.A, { on, off, show, hide, mv, set } = J;

/* ================= CONCURRENCY ================= */
A.concPar = { h: 230, init(s) {
  s.t(20, 6, 400, '<b>Concurrent</b> <small>— 1 core, tasks interleave (time slicing)</small>');
  s.n(14, 34, 70, 34, 'Core 1', 'z');
  const c1 = [];
  for (let i = 0; i < 8; i++) c1.push(s.n(90 + i * 66, 34, 62, 34, i % 2 ? 'B' : 'A', 'cell h ' + (i % 2 ? 'y' : 'b')));
  s.t(20, 100, 400, '<b>Parallel</b> <small>— 2 cores, truly at the same moment</small>');
  s.n(14, 128, 70, 34, 'Core 1', 'z'); s.n(14, 170, 70, 34, 'Core 2', 'z');
  const p1 = s.n(90, 128, 0, 34, 'A', 'cell b'), p2 = s.n(90, 170, 0, 34, 'B', 'cell y');
  return { c1, p1, p2 };
}, steps: [
  ['Two tasks, A and B.'],
  ['**Concurrency**: parts of the program are *in progress* at the same time — the scheduler switches between threads on one core.', c => c.c1.forEach((e, i) => setTimeout(() => show(e), i * 150))],
  ['**Parallelism**: parts *physically* run at the same instant on different cores.', c => { c.p1.style.width = '260px'; c.p2.style.width = '260px'; }],
  ['A parallel program is always concurrent, but a concurrent program is not necessarily parallel. Threads of one process **share memory** (heap); processes don\'t.']
] };

A.daemon = { h: 230, init(s) {
  const lane = (y, t) => { s.n(20, y, 110, 36, t, 'z'); return s.n(140, y + 4, 0, 28, '', 'b'); };
  const m = lane(20, 'main (user)'), u = lane(80, 'worker (user)'), d = lane(140, 'logger (daemon)');
  const end = s.n(140, 190, 480, 30, '', 'lb');
  const jvm = s.n(500, 10, 2, 170, '', 'r h'); jvm.style.padding = 0;
  return { m, u, d, end, jvm };
}, steps: [
  ['The JVM starts a **user thread** called *main* to run `main()`.', c => c.m.style.width = '160px'],
  ['main starts a user worker thread and a **daemon** thread (`t.setDaemon(true)` before `start()`).', c => { c.u.style.width = '360px'; c.d.style.width = '470px'; }],
  ['`main()` ends — but the program does **not** stop: a user thread is still running.', c => { on(c.m, 'y'); set(c.end, '<small>main finished at 160 px… JVM still alive</small>'); }],
  ['When the **last user thread** ends, the JVM exits and daemon threads are **killed** mid-work. Daemons only serve user threads (GC is a daemon).', c => { show(c.jvm); c.d.style.width = '360px'; on(c.d, 'r'); set(c.end, '<small>last user thread ended → JVM exit → daemon stopped</small>'); }]
] };

A.lifecycle = { h: 320, init(s) {
  const st = {
    NEW: s.n(20, 130, 100, 44, 'NEW', ''), RUNNABLE: s.n(230, 130, 140, 44, 'RUNNABLE', 'b'), TERMINATED: s.n(510, 130, 120, 44, 'TERMINATED', ''),
    BLOCKED: s.n(230, 10, 140, 44, 'BLOCKED', 'y'), WAITING: s.n(110, 250, 140, 44, 'WAITING', 'y'), TIMED: s.n(350, 250, 170, 44, 'TIMED_WAITING', 'y')
  };
  s.ar(122, 152, 226, 152); s.t(140, 128, 80, '<small>start()</small>');
  s.ar(372, 152, 506, 152); s.t(385, 128, 120, '<small>run() ends</small>');
  s.ar(285, 128, 285, 58, 'd'); s.ar(315, 58, 315, 126, 'd'); s.t(320, 70, 230, '<small>wait for monitor lock (synchronized)</small>');
  s.ar(250, 176, 190, 246, 'd'); s.ar(215, 248, 275, 178, 'd'); s.t(30, 200, 170, '<small>wait(), join()<br>↩ notify(), other ends</small>');
  s.ar(330, 176, 400, 246, 'd'); s.ar(430, 248, 360, 178, 'd'); s.t(440, 196, 190, '<small>sleep(ms), wait(ms), join(ms)<br>↩ time out</small>');
  const tok = s.n(52, 100, 36, 24, 'T', 'tok r');
  return { st, tok };
}, steps: [
  ['`Thread t = new Thread(r);` — object exists, nothing runs: **NEW**.'],
  ['`t.start()` → **RUNNABLE** (running, or ready and waiting for the scheduler). Never call `run()` yourself — that runs it in *your* thread.', c => mv(c.tok, 282, 100)],
  ['Wants a lock another thread holds (`synchronized`) → **BLOCKED** until the lock is free.', c => mv(c.tok, 282, -16)],
  ['Gets the lock → back to RUNNABLE. Calls `wait()` or `join()` → **WAITING** until notified / the other thread ends.', c => { mv(c.tok, 282, 100); setTimeout(() => mv(c.tok, 162, 224), 700); }],
  ['`sleep(500)` or `wait(500)` → **TIMED_WAITING** until time runs out (or notify / interrupt).', c => mv(c.tok, 418, 224)],
  ['Back to RUNNABLE, `run()` finishes → **TERMINATED**. A thread cannot be started twice (IllegalThreadStateException).', c => { mv(c.tok, 282, 100); setTimeout(() => mv(c.tok, 552, 100), 700); }]
] };

A.race = { h: 300, init(s) {
  const mem = s.n(250, 10, 140, 56, '<b>count = 0</b><small>shared heap</small>', 'b');
  s.t(20, 80, 200, '<b>Thread A</b>'); s.t(440, 80, 200, '<b>Thread B</b>');
  const a = ['read  → 0', 'add 1 → 1', 'write → 1'].map((t, i) => s.n(20, 106 + i * 44, 180, 36, t, 'm h'));
  const b = ['read  → 0', 'add 1 → 1', 'write → 1'].map((t, i) => s.n(440, 106 + i * 44, 180, 36, t, 'm h'));
  const res = s.n(200, 250, 240, 40, '', 'h');
  return { mem, a, b, res };
}, steps: [
  ['`count++` looks like one operation, but it is **three**: read, add, write. Two threads each do `count++` once.'],
  ['A reads 0 … and the scheduler switches. B also reads **0**.', c => { show(c.a[0]); setTimeout(() => show(c.b[0]), 400); }],
  ['A adds and writes 1.', c => { show(c.a[1]); show(c.a[2]); set(c.mem, '<b>count = 1</b><small>shared heap</small>'); }],
  ['B (still holding its stale 0) adds and writes 1. **One update is lost** — a *race condition*.', c => { show(c.b[1]); show(c.b[2]); on(c.mem, 'r', 'shake'); show(c.res); set(c.res, 'expected 2, got 1 ✗'); on(c.res, 'r'); }],
  ['Fix: make it a **critical section** — `synchronized` (one thread at a time) or `AtomicInteger.incrementAndGet()` (atomic, lock-free). `volatile` alone is NOT enough: it gives visibility, not atomicity.', c => { off(c.mem, 'r'); set(c.mem, '<b>count = 2</b><small>synchronized / atomic</small>'); on(c.mem, 'g'); set(c.res, 'expected 2, got 2 ✓'); off(c.res, 'r'); on(c.res, 'g'); }]
] };

A.monitor = { h: 270, init(s) {
  s.n(180, 10, 300, 200, 'account object — synchronized deposit()', 'z');
  const lock = s.n(300, 46, 60, 32, 'lock', 'y');
  const room = s.n(220, 96, 220, 96, '', 'd');
  s.t(228, 100, 200, '<small>critical section (one thread)</small>');
  const T = ['T1', 'T2', 'T3'].map((t, i) => s.n(30, 30 + i * 56, 56, 40, t, 'c tok b top'));
  s.t(20, 248, 200, '<small>entry set (BLOCKED)</small>');
  return { lock, room, T };
}, steps: [
  ['Every object has one built-in **monitor lock**. A `synchronized` instance method must take the lock of `this` first.'],
  ['T1 calls `deposit()` → gets the lock and enters.', c => { mv(c.T[0], 302, 132); set(c.lock, 'T1'); on(c.lock, 'b'); }],
  ['T2 and T3 call deposit() (or *any* other synchronized method of the same object) → **BLOCKED** waiting for the lock.', c => { mv(c.T[1], 30, 200); mv(c.T[2], 96, 200); on(c.T[1], 'y'); on(c.T[2], 'y'); }],
  ['T1 leaves the method → lock released automatically. One waiting thread gets it.', c => { mv(c.T[0], 540, 132); off(c.T[1], 'y'); mv(c.T[1], 302, 132); set(c.lock, 'T2'); }],
  ['Non-synchronized methods are not blocked. `static synchronized` methods use the **class lock** — independent of object locks. `synchronized(obj) { … }` blocks lock a chosen object for a smaller region.']
] };

A.prodCons = { h: 300, init(s) {
  s.n(170, 40, 300, 80, 'shared buffer — capacity 5', 'z');
  const slots = [0, 1, 2, 3, 4].map(i => s.n(185 + i * 56, 66, 50, 44, '', 'cell d'));
  const P = s.n(20, 60, 110, 54, '<b>Producer</b>', 'b'), C = s.n(510, 60, 110, 54, '<b>Consumer</b>', '');
  const ps = s.n(20, 130, 130, 60, '', 'lb'), cs = s.n(490, 130, 140, 60, '', 'lb');
  const code = s.n(140, 170, 360, 120, 'synchronized void put(x) {<br>  <b>while</b> (full)  wait();<br>  add(x); notifyAll();<br>}<br>synchronized T take() { while (empty) wait(); … }', 'm l');
  return { slots, P, C, ps, cs, n: 0 };
}, steps: [
  ['Producer threads add items to a **bounded buffer**; consumer threads remove them. Both must coordinate.'],
  ['Producer adds items 1…5 — the buffer is now **full**.', c => { c.slots.forEach((e, i) => setTimeout(() => { set(e, i + 1); on(e, 'b'); }, i * 200)); }],
  ['Producer tries again: `while (full) wait();` → releases the lock and **waits**.', c => { on(c.P, 'y'); set(c.ps, '<small>WAITING<br>(lock released)</small>'); }],
  ['Consumer takes item 1, then calls `notifyAll()` (or `notFull.signal()`).', c => { set(c.slots[0], ''); off(c.slots[0], 'b'); on(c.C, 'g'); set(c.cs, '<small>took 1 → notify</small>'); }],
  ['Producer wakes up, **re-acquires the lock**, re-checks the condition (that\'s why it\'s `while`, not `if`), and adds 6.', c => { off(c.P, 'y'); on(c.P, 'g'); set(c.ps, '<small>woke up, added 6</small>'); set(c.slots[0], 6); on(c.slots[0], 'b'); }],
  ['Symmetric case: if the buffer is **empty**, the consumer waits until a producer notifies. `wait/notify` must be called while holding the object\'s lock (inside synchronized) — otherwise IllegalMonitorStateException.']
] };

A.locks = { h: 300, init(s) {
  const L = ['lock.lock();', 'try {', '  while (queue.size() == CAP)', '      notFull.await();', '  queue.add(order);', '  notEmpty.signal();', '} finally {', '  lock.unlock();', '}']
    .map((t, i) => s.n(20, 10 + i * 31, 300, 28, t.replace(/ /g, '&nbsp;'), 'm l'));
  const lk = s.n(360, 10, 260, 44, 'ReentrantLock — free', '');
  const nf = s.n(360, 90, 260, 60, '<b>notFull</b> condition<small>producers wait here</small>', 'd');
  const ne = s.n(360, 170, 260, 60, '<b>notEmpty</b> condition<small>consumers wait here</small>', 'd');
  const p = s.n(570, 250, 50, 34, 'P', 'c tok b');
  return { L, lk, nf, ne, p };
}, steps: [
  ['**Explicit locks** (`java.util.concurrent.locks`): same idea as synchronized, but you lock/unlock yourself and can have **several conditions** per lock.'],
  ['`lock.lock()` — producer P owns the lock.', c => { on(c.L[0], 'hl'); set(c.lk, 'ReentrantLock — held by P'); on(c.lk, 'b'); }],
  ['Buffer full → `notFull.await()`: P **releases the lock** and waits in the notFull queue.', c => { off(c.L[0], 'hl'); on(c.L[2], 'hl'); on(c.L[3], 'hl'); mv(c.p, 560, 104); set(c.lk, 'ReentrantLock — free'); off(c.lk, 'b'); }],
  ['A consumer removes an item and calls `notFull.signal()` → P wakes, re-acquires the lock, re-checks `while`.', c => { off(c.L[2], 'hl'); off(c.L[3], 'hl'); mv(c.p, 570, 250); set(c.lk, 'ReentrantLock — held by P'); on(c.lk, 'b'); }],
  ['P adds and calls `notEmpty.signal()` to wake **only consumers** (more precise than notifyAll).', c => { on(c.L[4], 'hl'); on(c.L[5], 'hl'); on(c.ne, 'pulse'); }],
  ['`unlock()` in **finally** — so the lock is released even if an exception is thrown. Extras: `tryLock()`, `lockInterruptibly()`, fair locks.', c => { off(c.L[4], 'hl'); off(c.L[5], 'hl'); on(c.L[7], 'hl', 'g'); set(c.lk, 'ReentrantLock — free'); off(c.lk, 'b'); }]
] };

A.deadlock = { h: 260, init(s) {
  const r1 = s.n(100, 20, 130, 50, '<b>resource1</b>', 'y'), r2 = s.n(410, 20, 130, 50, '<b>resource2</b>', 'y');
  const t1 = s.n(100, 180, 130, 50, '<b>Thread 1</b>', 'b'), t2 = s.n(410, 180, 130, 50, '<b>Thread 2</b>', 'b');
  const h1 = s.ar(165, 178, 165, 74, 'g h'), h2 = s.ar(475, 178, 475, 74, 'g h');
  const w1 = s.ar(232, 190, 410, 66, 'r d h'), w2 = s.ar(408, 190, 232, 66, 'r d h');
  const fix = s.n(170, 110, 300, 44, 'Fix: all threads lock in the SAME order', 'g h');
  return { h1, h2, w1, w2, fix, t1, t2 };
}, steps: [
  ['**Deadlock**: two threads each hold one lock and wait forever for the other\'s.'],
  ['Thread 1 locks resource1 (`synchronized(resource1)`), Thread 2 locks resource2.', c => { show(c.h1); show(c.h2); }],
  ['Thread 1 now wants resource2, Thread 2 wants resource1 → a **cycle**. Both are BLOCKED forever.', c => { show(c.w1); show(c.w2); on(c.t1, 'r'); on(c.t2, 'r'); }],
  ['Other liveness problems: **starvation** (a thread never gets the resource) and **livelock** (threads keep reacting to each other, no progress).', c => { show(c.fix); }]
] };

A.pool = { h: 290, init(s) {
  s.t(20, 4, 200, '<small><b>task queue</b></small>');
  const tasks = [0, 1, 2, 3, 4, 5].map(i => s.n(20, 26 + i * 40, 80, 34, 'task ' + (i + 1), 'cell top'));
  s.n(220, 20, 220, 250, 'newFixedThreadPool(3)', 'z');
  const W = [0, 1, 2].map(i => s.n(240, 60 + i * 70, 180, 50, 'worker ' + (i + 1) + ' — idle', ''));
  const fut = s.n(470, 60, 150, 60, '<b>Future&lt;Integer&gt;</b><small>pending…</small>', 'd');
  const sd = s.n(470, 150, 150, 50, 'shutdown()', 'h');
  return { tasks, W, fut, sd };
}, steps: [
  ['An **ExecutorService** separates *what* to run (Runnable / Callable tasks) from *how* (a pool of reusable threads).'],
  ['`execute()` / `submit()` tasks: 3 workers pick the first 3 tasks. No new Thread per task!', c => { [0, 1, 2].forEach(i => { mv(c.tasks[i], 290, 68 + i * 70); on(c.tasks[i], 'b'); set(c.W[i], ''); }); }],
  ['A worker finishes and pulls the next task from the queue.', c => { hide(c.tasks[0]); mv(c.tasks[3], 290, 68); on(c.tasks[3], 'b'); }],
  ['`submit(callable)` returns a **Future**; `future.get()` blocks until the result is ready (`get(timeout)` may throw TimeoutException).', c => { set(c.fut, '<b>Future&lt;Integer&gt;</b><small>get() → 8</small>'); on(c.fut, 'g'); }],
  ['`shutdown()`: no new tasks accepted, queued ones still finish. `shutdownNow()` tries to stop running tasks. Without shutdown the pool keeps the JVM alive.', c => { [1, 2, 3].forEach(i => hide(c.tasks[i])); [4, 5].forEach((i, k) => { mv(c.tasks[i], 290, 68 + k * 70); on(c.tasks[i], 'b'); }); show(c.sd); }]
] };

A.barrier = { h: 230, init(s) {
  const bar = s.n(400, 10, 6, 200, '', 'r'); bar.style.padding = 0;
  const T = [0, 1, 2].map(i => s.n(20, 20 + i * 66, 70, 44, 'T' + (i + 1), 'b'));
  return { bar, T };
}, steps: [
  ['`CyclicBarrier(3)`: threads wait for each other at a common point before continuing (e.g. game ticks, step-by-step computations).'],
  ['T1 reaches `barrier.await()` first and waits.', c => { mv(c.T[0], 320, 20); on(c.T[0], 'y'); }],
  ['T3 arrives and waits too…', c => { mv(c.T[2], 320, 152); on(c.T[2], 'y'); }],
  ['The 3rd thread arrives → the barrier opens, all continue together. It is *cyclic*: it can be reused for the next round (unlike CountDownLatch).', c => { mv(c.T[1], 320, 86); off(c.bar, 'r'); on(c.bar, 'g'); setTimeout(() => c.T.forEach(t => { off(t, 'y'); mv(t, 540, parseInt(t.style.top)); }), 500); }]
] };

/* ================= SERIALIZATION ================= */
A.serial = { h: 300, init(s) {
  const o = s.n(10, 20, 210, 138, '<b>:Person</b> <small>implements Serializable</small><hr>name = "Ana"<br>age = 20<br><span style="color:var(--warn)">transient</span> pass = "x1"<br><span style="color:var(--mute)">static</span> count = 7', 'l m');
  const oos = s.n(240, 60, 150, 50, 'ObjectOutputStream<small>writeObject(p)</small>', 'b');
  const bytes = s.n(420, 60, 200, 50, '', 'm');
  const ois = s.n(240, 200, 150, 50, 'ObjectInputStream<small>(Person) readObject()</small>', 'b h');
  const o2 = s.n(420, 160, 200, 120, '', 'l m h');
  const a1 = s.ar(212, 85, 238, 85, 'h'), a2 = s.ar(392, 85, 418, 85, 'h'), a3 = s.ar(520, 112, 392, 210, 'h'), a4 = s.ar(392, 225, 418, 225, 'h');
  return { bytes, ois, o2, a1, a2, a3, a4 };
}, steps: [
  ['**Serialization** turns an object\'s state into bytes (to a file, network…). Its class must implement the **marker interface** `Serializable` (no methods).'],
  ['`oos.writeObject(p)` writes class info + the values of **non-transient, non-static** fields. Referenced objects are serialized too (recursively, each once).', c => { show(c.a1); show(c.a2); set(c.bytes, 'AC ED 00 05 73 72…<br><small>name, age (no pass, no count)</small>'); on(c.bytes, 'y'); }],
  ['`(Person) ois.readObject()` rebuilds the object **without calling its constructor**.', c => { show(c.a3); show(c.ois); show(c.a4); }],
  ['Result: name and age restored; `transient` pass gets the **default value (null)**; `static` count comes from the class, not the file. A non-serializable field object → `NotSerializableException`.', c => { show(c.o2); set(c.o2, '<b>:Person</b> (copy)<hr>name = "Ana"<br>age = 20<br>pass = <b>null</b><br>count = class value'); on(c.o2, 'g'); }],
  ['`serialVersionUID` identifies the class version: if sender and receiver differ → InvalidClassException. Custom format: private `writeObject` / `readObject` methods, or **Externalizable** (needs a public no-arg constructor).']
] };

A.serialInh = { h: 250, init(s) {
  const an = s.n(20, 20, 260, 70, '<b>class Animal</b> (NOT Serializable)<br>name = "?" <small>set by no-arg constructor</small>', 'l y');
  const dg = s.n(20, 150, 260, 70, '<b>class Dog extends Animal implements Serializable</b><br>breed', 'l b');
  s.path('M150 148L150 96'); s.shape('M142 98l8 -12l8 12z');
  const r = s.n(360, 20, 260, 200, '', 'l h');
  return { r, an };
}, steps: [
  ['Dog is Serializable, but its superclass Animal is not. We serialize `Dog("Rex", "Husky")`.'],
  ['On deserialization, fields of **serializable** classes (Dog.breed) are read from the bytes — no constructor runs for them.', c => { show(c.r); set(c.r, '<b>deserialized Dog</b><hr>breed = "Husky" ✓ (from bytes)'); }],
  ['For the first **non-serializable** superclass, its **no-arg constructor runs** (and up the chain). So Animal.name is NOT restored — it gets whatever that constructor sets.', c => { set(c.r, '<b>deserialized Dog</b><hr>breed = "Husky" ✓ (from bytes)<br>name = "?" ✗ (Animal() ran)'); on(c.an, 'pulse'); }],
  ['If Animal has no accessible no-arg constructor → `InvalidClassException`. If all superclasses are Serializable, the whole state is restored exactly.']
] };

/* ================= FUNCTIONAL ================= */
A.pure = { h: 240, init(s) {
  const f = s.n(240, 20, 160, 60, '<b>pure</b> f(x) = x * 2', 'b');
  const g = s.n(240, 140, 160, 60, '<b>impure</b> g(x) = x + counter++', 'y');
  const ctr = s.n(460, 150, 150, 40, 'counter = 0', 'm');
  const fi = s.n(60, 30, 60, 40, '3', 'c tok'), fo = s.n(520, 30, 60, 40, '', 'c tok h');
  const gi = s.n(60, 150, 60, 40, '3', 'c tok'), go = s.n(520, 210, 60, 26, '', 'tok h');
  return { fi, fo, gi, go, ctr };
}, steps: [
  ['Functional programming treats functions as values and prefers **pure** functions.'],
  ['f(3) → 6. Call it again → 6. Same input, same output, nothing else changes: **referentially transparent**.', c => { show(c.fo); set(c.fo, '6'); on(c.fo, 'g'); }],
  ['g(3) → 3 and it changes `counter` — a **side effect**.', c => { show(c.go); set(c.go, '3'); set(c.ctr, 'counter = 1'); on(c.ctr, 'r'); }],
  ['g(3) again → **4**. Different result for the same input: impure. Pure functions are easy to test, cache and run in parallel; FP also prefers **immutable** data and composing small functions.', c => { set(c.go, '4'); on(c.go, 'r', 'shake'); set(c.ctr, 'counter = 2'); }]
] };

A.fi = { h: 320, init(s) {
  const R = [['Supplier&lt;T&gt;', '()', 'T', 'get()', 'LocalDate::now'], ['Consumer&lt;T&gt;', 'T', 'void', 'accept(t)', 'System.out::println'], ['Predicate&lt;T&gt;', 'T', 'boolean', 'test(t)', 's -> s.isEmpty()'], ['Function&lt;T,R&gt;', 'T', 'R', 'apply(t)', 'String::length'], ['UnaryOperator&lt;T&gt;', 'T', 'T', 'apply(t)', 'String::toUpperCase'], ['BinaryOperator&lt;T&gt;', 'T, T', 'T', 'apply(a, b)', '(a, b) -> a + b']];
  const rows = R.map((r, i) => {
    const y = 8 + i * 52;
    return [s.n(6, y, 150, 42, '<b>' + r[0] + '</b>', 'h'), s.n(166, y, 58, 42, r[1], 'm cell h'), s.ar(226, y + 21, 252, y + 21, 'h'), s.n(254, y, 104, 42, r[3], 'm b h'), s.ar(360, y + 21, 386, y + 21, 'h'), s.n(388, y, 72, 42, r[2], 'm cell g h'), s.t(470, y + 12, 168, '<small><code>' + r[4] + '</code></small>', 'h')];
  });
  return { rows };
}, steps: [
  ['`java.util.function` has ready-made **functional interfaces** (one abstract method each). Learn them by their *shape*: input → output.'],
  ['**Supplier** takes nothing, gives a value. **Consumer** takes a value, returns nothing.', c => { c.rows[0].forEach(show); c.rows[1].forEach(show); }],
  ['**Predicate** tests a condition → boolean. **Function** transforms T into R.', c => { c.rows[2].forEach(show); c.rows[3].forEach(show); }],
  ['**UnaryOperator / BinaryOperator**: Functions whose input and output types are the same. Bi-versions (BiFunction, BiConsumer, BiPredicate) take two arguments.', c => { c.rows[4].forEach(show); c.rows[5].forEach(show); }]
] };

A.optional = { h: 230, init(s) {
  const full = s.n(30, 30, 160, 60, 'Optional[42]', 'b');
  const empty = s.n(30, 130, 160, 60, 'Optional.empty()', 'd');
  const r1 = s.n(260, 30, 360, 60, '', 'm l h'), r2 = s.n(260, 130, 360, 60, '', 'm l h');
  return { r1, r2 };
}, steps: [
  ['`Optional<T>` is a box that holds **one value or nothing** — an explicit "maybe", instead of returning null. Create with `of`, `ofNullable`, `empty`.'],
  ['`orElse(0)`: value if present, otherwise the default.', c => { show(c.r1); show(c.r2); set(c.r1, '.orElse(0) → 42'); set(c.r2, '.orElse(0) → 0'); }],
  ['`ifPresent(System.out::println)`: runs the Consumer only if there is a value.', c => { set(c.r1, '.ifPresent(print) → prints 42'); set(c.r2, '.ifPresent(print) → does nothing'); }],
  ['`map` / `filter` chain safely like a mini stream. `get()` on an empty Optional throws **NoSuchElementException**; `orElseThrow(...)` throws your exception; `isPresent()` checks.', c => { set(c.r1, '.map(x -> x * 2).get() → 84'); set(c.r2, '.get() → NoSuchElementException ✗'); on(c.r2, 'r'); }]
] };

A.stream = { h: 270, init(s) {
  const st = [['source<br><small>list.stream()</small>', 20], ['filter<br><small>x % 2 == 0</small>', 170], ['map<br><small>x * 10</small>', 320], ['collect<br><small>toList()</small>', 470]];
  st.forEach(([t, x], i) => s.n(x, 20, 140, 50, t, i === 3 ? 'g' : i ? 'b' : ''));
  s.t(170, 74, 280, '<small>intermediate (lazy, return a Stream)</small>'); s.t(470, 74, 160, '<small>terminal (eager)</small>');
  const balls = [1, 2, 3, 4, 5, 6].map((v, i) => s.n(30 + (i % 3) * 40, 110 + Math.floor(i / 3) * 44, 34, 34, '' + v, 'c tok'));
  const res = s.n(170, 220, 450, 40, '', 'm h');
  return { balls, res };
}, steps: [
  ['A **stream pipeline** = source → zero or more intermediate operations → one terminal operation. It does not modify the source.'],
  ['Nothing happens yet: intermediate operations are **lazy** — they run only when a terminal operation is called.', c => c.balls.forEach(b => on(b, 'pulse'))],
  ['`filter(x -> x % 2 == 0)` keeps elements that match the Predicate.', c => c.balls.forEach((b, i) => { const v = i + 1; if (v % 2) { on(b, 'r'); setTimeout(() => hide(b), 500); } else mv(b, 190 + ((v / 2 - 1) * 40), 110); })],
  ['`map(x -> x * 10)` transforms each element with a Function.', c => [1, 3, 5].forEach((i, k) => { const b = c.balls[i]; set(b, (i + 1) * 10); on(b, 'b'); mv(b, 335 + k * 40, 110); })],
  ['`collect(Collectors.toList())` (a terminal, **reduction**) gathers the result: `[20, 40, 60]`. A stream can be consumed **only once**.', c => { [1, 3, 5].forEach((i, k) => { const b = c.balls[i]; off(b, 'b'); on(b, 'g'); mv(b, 485 + k * 40, 110); }); show(c.res); set(c.res, 'List&lt;Integer&gt; r = [20, 40, 60]'); }]
] };
}
