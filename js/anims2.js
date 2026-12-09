/* anims2.js — exceptions, generics, collections */
{
const A = J.A, { on, off, show, hide, mv, set } = J;

/* ================= EXCEPTIONS ================= */
A.stack = { h: 300, init(s) {
  s.t(20, 4, 300, '<small><b>Call stack of thread "main"</b> (top = running)</small>');
  const fr = [['main()', 'try {…} catch (ArithmeticException e)'], ['printEvolution()', 'no try/catch'], ['computePercent()', 'return (a-b)/0*100;']]
    .map(([n, d], i) => s.n(20, 236 - i * 62, 300, 52, `<b>${n}</b><small>${d}</small>`, 'l h'));
  const ex = s.n(370, 112, 220, 50, '<b>ArithmeticException</b><small>/ by zero</small>', 'r tok h');
  const out = s.n(370, 236, 250, 52, 'caught in main → program continues', 'g h');
  return { fr, ex, out };
}, steps: [
  ['Each method call pushes a **stack frame**; the running method is on top.', c => show(c.fr[0])],
  ['`main` calls `printEvolution`…', c => show(c.fr[1])],
  ['…which calls `computePercent`.', c => show(c.fr[2])],
  ['Division by zero: the JVM **throws** an exception object. The rest of `computePercent` is skipped.', c => { show(c.ex); on(c.fr[2], 'r'); }],
  ['No catch in `computePercent` → its frame is **popped** and the exception travels down to the caller.', c => { hide(c.fr[2]); mv(c.ex, 370, 174); on(c.fr[1], 'r'); }],
  ['No catch in `printEvolution` either → popped. This is **propagation** along the stack.', c => { hide(c.fr[1]); mv(c.ex, 370, 236); }],
  ['`main` has a matching `catch` → handled, execution continues after the catch block. If nobody catches it, the thread dies and the **stack trace** is printed.', c => { hide(c.ex); show(c.out); on(c.fr[0], 'g'); }]
] };

A.excTree = { h: 320, init(s) {
  const N = (x, y, w, t, cls = '') => s.n(x, y, w, 34, t, cls + ' h');
  const th = N(250, 8, 140, '<b>Throwable</b>');
  const er = N(40, 80, 140, '<b>Error</b>'), ex = N(380, 80, 140, '<b>Exception</b>');
  const erk = [N(10, 150, 140, 'OutOfMemoryError'), N(10, 196, 150, 'StackOverflowError')];
  const io = N(250, 150, 120, 'IOException'), fnf = N(230, 210, 160, 'FileNotFoundException'), sql = N(250, 264, 140, 'SQLException'), ie = N(250, 100 + 196, 0, '');
  const rt = N(440, 150, 160, '<b>RuntimeException</b>');
  const rtk = [N(420, 200, 190, 'NullPointerException'), N(420, 240, 190, 'ArithmeticException'), N(420, 280, 190, 'IllegalArgumentException')];
  const ar = [s.ar(290, 44, 120, 78, 'h'), s.ar(350, 44, 440, 78, 'h'), s.ar(90, 116, 80, 148, 'h'), s.ar(420, 116, 330, 148, 'h'), s.ar(470, 116, 510, 148, 'h'), s.ar(310, 186, 310, 208, 'h')];
  return { all: [th, er, ex, ...erk, io, fnf, sql, rt, ...rtk], ar, chk: [ex, io, fnf, sql], un: [er, ...erk, rt, ...rtk] };
}, steps: [
  ['Every exception is an object of a class that extends **Throwable**.', c => { show(c.all[0]); }],
  ['Two branches: **Error** (JVM problems — don\'t catch) and **Exception** (problems a program may handle).', c => { show(c.all[1]); show(c.all[2]); c.ar.slice(0, 2).forEach(show); }],
  ['The full family.', c => { c.all.forEach(show); c.ar.forEach(show); }],
  ['**Checked** (blue): Exception and its subclasses *except* RuntimeException. The compiler forces you to **catch or declare** them with `throws`. They come from the outside world (files, network, DB).', c => c.chk.forEach(n => on(n, 'b'))],
  ['**Unchecked** (amber): RuntimeException + subclasses and Error. Not checked at compile time — usually programming bugs (null, bad index, bad cast, bad argument).', c => c.un.forEach(n => on(n, 'y'))]
] };

A.tcf = { h: 300, init(s) {
  const L = [['try {', 0], ['  line 1;', 0], ['  line 2;   // may throw', 0], ['  line 3;', 0], ['} catch (IOException e) {', 0], ['  handle(e);', 0], ['} finally {', 0], ['  cleanup();   // ALWAYS runs', 0], ['}', 0], ['after();', 0]]
    .map((l, i) => s.n(20, 6 + i * 29, 330, 26, l[0].replace(/ /g, '&nbsp;'), 'm l'));
  const box = s.n(380, 20, 240, 250, '', 'l');
  return { L, box, log: [] };
}, steps: [
  ['Let\'s trace `try / catch / finally` in two runs.'],
  ['**Run 1 — no exception**: line 1, 2, 3 run…', c => { [1, 2, 3].forEach(i => on(c.L[i], 'g')); set(c.box, '<b>Run 1</b><br>line1 → line2 → line3'); }],
  ['…the catch block is **skipped**, `finally` runs, then the code after.', c => { [7, 9].forEach(i => on(c.L[i], 'g')); on(c.L[5], 'x'); set(c.box, '<b>Run 1</b><br>line1 → line2 → line3<br>→ finally → after'); }],
  ['**Run 2 — line 2 throws IOException**: line 1 runs, line 2 throws, **line 3 is skipped**.', c => { c.L.forEach(l => off(l, 'g', 'x')); on(c.L[1], 'g'); on(c.L[2], 'r'); on(c.L[3], 'x'); set(c.box, '<b>Run 1</b>: 1→2→3→finally→after<br><br><b>Run 2</b><br>line1 → line2 ✗'); }],
  ['Control jumps to the first matching `catch` (most **specific** catch must be written first), then `finally`, then `after()`.', c => { [5, 7, 9].forEach(i => on(c.L[i], 'g')); set(c.box, '<b>Run 1</b>: 1→2→3→finally→after<br><br><b>Run 2</b><br>line1 → line2 ✗ → catch → finally → after'); }],
  ['`finally` runs even if the try **returns** or the exception is not caught. Prefer **try-with-resources** (`try (var in = …) {}`) to close `AutoCloseable` resources automatically.']
] };

/* ================= GENERICS ================= */
A.genBox = { h: 270, init(s) {
  s.n(330, 6, 140, 30, 'compile time', 'z'); s.n(490, 6, 140, 30, 'run time', 'z');
  const r1 = s.n(10, 50, 310, 90, '<b>class Box</b> { Object o; }<br>box.add("10");<br>Integer i = (Integer) box.get();', 'm l');
  const c1 = s.n(330, 70, 140, 40, 'compiles ✓', 'h');
  const e1 = s.n(490, 62, 140, 56, 'ClassCast-<br>Exception ✗', 'r h');
  const r2 = s.n(10, 160, 310, 90, '<b>class Box&lt;T&gt;</b> { T t; }<br>Box&lt;Integer&gt; box = new Box&lt;&gt;();<br>box.add("10");', 'm l');
  const c2 = s.n(330, 180, 140, 56, 'compile error ✗<br><small>caught early</small>', 'g h');
  const ok = s.n(490, 180, 140, 56, 'Integer i = box.get(); <small>no cast</small>', 'h');
  return { c1, e1, c2, ok, r1 };
}, steps: [
  ['Without generics, a container stores `Object`: anything goes in, and you must **cast** when taking it out.'],
  ['A wrong value (a String in an "Integer" box) compiles fine…', c => show(c.c1)],
  ['…and crashes much later at run time with **ClassCastException**.', c => { show(c.e1); on(c.e1, 'shake'); }],
  ['With a type parameter `T`, `Box<Integer>` only accepts Integers: the bug becomes a **compile error** (type safety), and `get()` needs **no cast**.', c => { show(c.c2); show(c.ok); }]
] };

A.erasure = { h: 270, init(s) {
  const src = s.n(10, 20, 270, 150, '<b>You write</b><br>class Box&lt;T&gt; {<br>  T t;<br>  T get() {…}<br>}<br>Box&lt;String&gt; b = …;<br>String s = b.get();', 'm l');
  const arr = s.ar(285, 95, 350, 95, 'b thick h');
  const tl = s.t(286, 70, 70, '<small>javac</small>', 'h');
  const out = s.n(355, 20, 275, 150, '<b>Bytecode (erased)</b><br>class Box {<br>  Object t;<br>  Object get() {…}<br>}<br>Box b = …;<br>String s = <b>(String)</b> b.get();', 'm l h');
  const cons = s.n(10, 190, 620, 70, 'No <code>new T()</code> · no <code>new T[10]</code> · no <code>instanceof Box&lt;String&gt;</code> · no <code>T</code> in static fields · no primitives (<code>Box&lt;int&gt;</code>) · <code>Box&lt;String&gt;.getClass() == Box&lt;Integer&gt;.getClass()</code>', 'y h');
  return { arr, tl, out, cons };
}, steps: [
  ['Generics exist only for the **compiler**.'],
  ['**Type erasure**: javac checks the types, then removes them. `T` becomes `Object` (or its bound: `<T extends Comparable>` → Comparable)…', c => { show(c.arr); show(c.tl); show(c.out); }],
  ['…and inserts casts where you read values. At run time the JVM sees one plain `Box` class.', c => on(c.out, 'hl')],
  ['Consequences you must know for the exam:', c => show(c.cons)]
] };

A.pecs = { h: 280, init(s) {
  const src = s.n(20, 30, 250, 100, '<b>List&lt;? extends Number&gt; src</b><small>could be List&lt;Integer&gt; or List&lt;Double&gt;</small>', 'l b');
  const dst = s.n(370, 30, 250, 100, '<b>List&lt;? super Integer&gt; dst</b><small>could be List&lt;Number&gt; or List&lt;Object&gt;</small>', 'l');
  const r1 = s.n(20, 150, 250, 40, 'Number n = src.get(0); ✓ read', 'g h');
  const w1 = s.n(20, 200, 250, 40, 'src.add(3); ✗ which subtype?', 'r h');
  const w2 = s.n(370, 150, 250, 40, 'dst.add(3); ✓ write Integer', 'g h');
  const r2 = s.n(370, 200, 250, 40, 'Object o = dst.get(0); only Object', 'y h');
  const t = s.n(250, 150, 40, 30, '7', 'c tok h');
  return { src, dst, r1, w1, w2, r2, t };
}, steps: [
  ['Wildcards make methods accept a **family** of generic types. Note: `List<Integer>` is NOT a `List<Number>` (generics are invariant).'],
  ['`? extends T` (upper bound): you can safely **read** elements as `T`…', c => show(c.r1)],
  ['…but you can\'t **add** (except null) — the real list might be `List<Double>`.', c => { show(c.w1); on(c.w1, 'shake'); }],
  ['`? super T` (lower bound): you can safely **add** `T` values; reading only gives `Object`.', c => { show(c.w2); show(c.r2); }],
  ['**PECS — Producer Extends, Consumer Super**: `copy(List<? super T> dst, List<? extends T> src)`. Elements flow from the producer to the consumer.', c => { show(c.t); mv(c.t, 570, 90); on(c.t, 'pulse'); }]
] };

/* ================= COLLECTIONS ================= */
A.collHier = { h: 320, init(s) {
  const I = (x, y, w, t) => s.n(x, y, w, 34, '«I» ' + t, 'd h');
  const C = (x, y, w, t) => s.n(x, y, w, 34, t, 'b h');
  const it = I(130, 6, 120, 'Iterable'), co = I(130, 58, 120, 'Collection');
  const li = I(10, 120, 90, 'List'), se = I(140, 120, 90, 'Set'), qu = I(280, 120, 90, 'Queue');
  const ss = I(160, 178, 110, 'SortedSet'), de = I(280, 178, 90, 'Deque');
  const al = C(10, 236, 80, 'ArrayList'), ll = C(10, 280, 80, 'LinkedList'), hs = C(110, 236, 80, 'HashSet'), lhs = C(110, 280, 110, 'LinkedHashSet'), ts = C(200, 236, 80, 'TreeSet'), ad = C(290, 236, 90, 'ArrayDeque'), pq = C(290, 280, 100, 'PriorityQueue');
  const ma = I(480, 58, 110, 'Map&lt;K,V&gt;'), sm = I(500, 120, 110, 'SortedMap'), hm = C(410, 178, 90, 'HashMap'), lhm = C(410, 236, 120, 'LinkedHashMap'), tm = C(530, 178, 90, 'TreeMap');
  const ar = [[190, 56, 190, 42], [55, 118, 160, 94], [185, 118, 190, 94], [325, 118, 220, 94], [215, 176, 190, 156], [325, 176, 325, 156], [50, 234, 50, 156], [50, 278, 50, 156], [150, 234, 170, 156], [240, 234, 215, 214], [335, 234, 325, 214], [340, 278, 340, 214], [455, 176, 520, 94], [555, 118, 535, 94], [575, 176, 560, 156]].map(p => s.ar(...p, 'h'));
  const note = s.n(400, 280, 230, 34, 'Map is NOT a Collection', 'r h');
  return { lv: [[it, co], [li, se, qu, ss, de], [al, ll, hs, lhs, ts, ad, pq], [ma, sm, hm, lhm, tm]], ar, note };
}, steps: [
  ['The Collections Framework = **interfaces** (what) + **classes** (how) + **algorithms** (`Collections.sort`, …). All are generic.', c => c.lv[0].forEach(show)],
  ['**List** = ordered, indexed, duplicates allowed. **Set** = no duplicates. **Queue/Deque** = process in order (FIFO / both ends).', c => { c.lv[1].forEach(show); c.ar.slice(0, 6).forEach(show); }],
  ['Implementations (blue). LinkedList is both a List and a Deque.', c => { c.lv[2].forEach(show); c.ar.slice(6, 12).forEach(show); }],
  ['**Map** stores key → value pairs (unique keys). It is a separate hierarchy — it does not extend Collection.', c => { c.lv[3].forEach(show); c.ar.slice(12).forEach(show); show(c.note); }]
] };

A.listInsert = { h: 300, init(s) {
  s.t(20, 4, 300, '<b>ArrayList</b> <small>— backed by an array</small>');
  const v = ['A', 'B', 'C', 'D', 'E'];
  const cells = v.map((t, i) => s.n(20 + i * 56, 30, 50, 44, t, 'cell'));
  const idx = [0, 1, 2, 3, 4, 5].map(i => s.t(36 + i * 56, 78, 20, '<small>' + i + '</small>'));
  const x = s.n(76, 100, 50, 44, 'X', 'cell b h');
  s.t(20, 150, 300, '<b>LinkedList</b> <small>— doubly linked nodes</small>');
  const nodes = v.map((t, i) => s.n(20 + i * 120, 190, 60, 44, t, 'cell'));
  const links = v.slice(1).map((_, i) => s.ar(82 + i * 120, 212, 138 + i * 120, 212, ''));
  const nx = s.n(110, 250, 60, 40, 'X', 'cell b h');
  const l1 = s.ar(82, 222, 108, 262, 'b h'), l2 = s.ar(172, 262, 136, 226, 'b h');
  return { cells, x, nodes, links, nx, l1, l2 };
}, steps: [
  ['Both implement List, but the data structure behind them is different.'],
  ['ArrayList `add(1, "X")`: every element after index 1 must **shift right** — O(n).', c => { c.cells.slice(1).forEach((e, i) => { mv(e, 20 + (i + 2) * 56, 30); on(e, 'y'); }); }],
  ['…then X drops into the gap. But `get(i)` is instant — **O(1) random access**.', c => { show(c.x); mv(c.x, 76, 30); }],
  ['LinkedList insert after A: just **relink two neighbours** — no shifting (O(1) once you are at the position; addFirst/addLast are O(1)).', c => { show(c.nx); hide(c.links[0]); show(c.l1); show(c.l2); }],
  ['But LinkedList `get(3)` has to **walk** node by node from the start — O(n). Use ArrayList by default; LinkedList for many add/remove at the ends or via an iterator (queue / deque use).', c => { c.nodes.slice(0, 4).forEach((n, i) => setTimeout(() => on(n, 'hl'), i * 300)); }]
] };

A.iterator = { h: 210, init(s) {
  const names = ['Dick', 'Harry', 'Romeo', 'Tom'];
  const el = {}; names.forEach((n, i) => el[n] = s.n(30 + i * 100, 60, 84, 44, n, 'cell'));
  const cur = s.n(22, 50, 4, 64, '', 'b'); cur.style.padding = 0;
  const lab = s.t(30, 130, 580, '<code>ListIterator&lt;String&gt; it = staff.listIterator();</code> — cursor is <b>before</b> the first element');
  const pos = (order, k) => { order.forEach((n, i) => { show(el[n]); mv(el[n], 30 + i * 100, 60); }); mv(cur, 22 + k * 100, 50); };
  return { el, cur, lab, pos, s };
}, steps: [
  ['An iterator\'s cursor sits **between** elements: `|D H R T`.'],
  ['`it.next(); it.next();` → returns Dick, then Harry. Cursor: `D H | R T`.', c => { c.pos(['Dick', 'Harry', 'Romeo', 'Tom'], 2); set(c.lab, '<code>next()</code> returns the element it jumps over'); }],
  ['`it.add("Juliet"); it.add("Nina");` → inserted **before** the cursor: `D H J N | R T`.', c => {
    ['Juliet', 'Nina'].forEach(n => { c.el[n] = c.el[n] || c.s.n(0, 140, 84, 44, n, 'cell b'); });
    c.pos(['Dick', 'Harry', 'Juliet', 'Nina', 'Romeo', 'Tom'], 4); set(c.lab, '<code>add()</code> inserts at the cursor, then the cursor moves past it'); }],
  ['`it.next();` → returns Romeo: `D H J N R | T`.', c => { c.pos(['Dick', 'Harry', 'Juliet', 'Nina', 'Romeo', 'Tom'], 5); on(c.el.Romeo, 'y'); }],
  ['`it.remove();` → removes the element **last returned by next()** (Romeo). Only once per next(), never right after add().', c => { hide(c.el.Romeo); c.pos(['Dick', 'Harry', 'Juliet', 'Nina', 'Tom'], 4); set(c.lab, 'Result: Dick Harry Juliet Nina Tom — <code>hasNext()</code> checks before every <code>next()</code>'); }]
] };

A.hash = { h: 320, init(s) {
  const B = [0, 1, 2, 3, 4, 5, 6, 7].map(i => s.n(330, 10 + i * 38, 46, 32, '' + i, 'cell z'));
  B.forEach(b => { b.style.justifyContent = 'center'; b.style.alignItems = 'center'; });
  s.t(386, 0, 240, '<small>buckets (array)</small>');
  const items = [['"Ana"', 3, 0], ['"Bob"', 6, 0], ['"Cat"', 3, 1], ['"Ana"', 3, 0]];
  const it = items.map((t, i) => s.n(20, 20 + i * 50, 90, 38, t[0], 'm h'));
  const fn = s.n(140, 110, 150, 60, '<b>hashCode()</b><small>% 8 → bucket</small>', 'b');
  const msg = s.n(20, 230, 290, 76, '', 'l h');
  return { it, items, fn, msg };
}, steps: [
  ['A **hash table** = an array of buckets. HashSet and HashMap are built on one.', c => c.it.forEach(show)],
  ['Add "Ana": compute `hashCode()`, map it to a bucket index (here 3), store it there. Lookup does the same → **O(1)** on average.', c => { mv(c.it[0], 386, 124); on(c.it[0], 'g'); }],
  ['"Bob" → bucket 6.', c => { mv(c.it[1], 386, 238); on(c.it[1], 'g'); }],
  ['"Cat" also hashes to bucket 3: a **collision**. Both live in the same bucket (a small list); `equals()` tells them apart.', c => { mv(c.it[2], 482, 124); on(c.it[2], 'g'); show(c.msg); set(c.msg, 'collision → bucket holds a chain'); }],
  ['Second "Ana": same hash → bucket 3 → `equals()` finds an equal element → **rejected as duplicate** (`add` returns false).', c => { mv(c.it[3], 160, 186); on(c.it[3], 'r', 'shake'); set(c.msg, '<b>Contract</b>: a.equals(b) ⇒ a.hashCode()==b.hashCode(). Override <b>both</b>, using the same fields!'); }],
  ['If you override `equals` but not `hashCode`, two equal objects land in different buckets and duplicates sneak in. `return 15;` is legal but puts everything in one bucket → slow O(n).', c => on(c.msg, 'y')]
] };

A.tree = { h: 290, init(s) {
  const P = { 50: [290, 20], 30: [160, 90], 70: [420, 90], 20: [90, 160], 40: [230, 160], 60: [350, 160], 80: [490, 160] };
  const n = {}; const par = { 30: 50, 70: 50, 20: 30, 40: 30, 60: 70, 80: 70 };
  Object.keys(P).forEach(k => n[k] = s.n(P[k][0], P[k][1], 50, 40, k, 'c b h'));
  const ed = {}; Object.keys(par).forEach(k => { const a = P[par[k]], b = P[k]; ed[k] = s.ar(a[0] + 25, a[1] + 40, b[0] + 25, b[1], 'h', false); });
  const lab = s.t(20, 230, 600, '');
  const dup = s.n(300, 230, 160, 40, '40 again → ignored', 'r h');
  return { n, ed, lab, dup };
}, steps: [
  ['**TreeSet** stores elements in a balanced binary search tree (red-black). It needs `compareTo` (Comparable) or a Comparator.'],
  ['add(50): root.', c => show(c.n[50])],
  ['add(30): `30.compareTo(50) < 0` → go **left**. add(70): > 0 → go **right**.', c => { [30, 70].forEach(k => { show(c.n[k]); show(c.ed[k]); }); }],
  ['add(20), add(40), add(60), add(80): compare at each node, left if smaller, right if larger → O(log n).', c => { [20, 40, 60, 80].forEach(k => { show(c.n[k]); show(c.ed[k]); }); }],
  ['Iteration is **in-order**: always sorted → 20 30 40 50 60 70 80.', c => { set(c.lab, '<b>for-each:</b> 20 30 40 50 60 70 80 (sorted)'); [20, 30, 40, 50, 60, 70, 80].forEach((k, i) => setTimeout(() => on(c.n[k], 'g'), i * 180)); }],
  ['add(40) again: `compareTo == 0` → treated as duplicate. A TreeSet uses **compareTo, not equals**, to detect duplicates. Without Comparable → ClassCastException at add.', c => { set(c.lab, ''); show(c.dup); on(c.dup, 'shake'); on(c.n[40], 'hr'); }]
] };

A.deque = { h: 250, init(s) {
  s.t(20, 4, 300, '<b>Queue — FIFO</b> <small>offer() at tail, poll() at head</small>');
  const q = ['A', 'B', 'C'].map((t, i) => s.n(600, 34, 50, 42, t, 'cell h'));
  s.t(20, 82, 80, '<small>head</small>'); s.t(560, 82, 60, '<small>tail</small>');
  s.t(20, 120, 380, '<b>Stack — LIFO</b> <small>Deque push()/pop() at the same end</small>');
  const st = ['1', '2', '3'].map(t => s.n(270, 150, 50, 30, t, 'cell b h'));
  return { q, st };
}, steps: [
  ['Queues hold elements waiting to be processed. Two method families: `add/remove/element` **throw** on failure; `offer/poll/peek` **return** false/null.'],
  ['`offer(A)`, `offer(B)`, `offer(C)` → added at the tail.', c => c.q.forEach((e, i) => { show(e); mv(e, 20 + i * 60, 34); })],
  ['`poll()` → removes from the head: **A** (first in, first out). `peek()` would only look.', c => { on(c.q[0], 'g'); mv(c.q[0], 20, -60); hide(c.q[0]); mv(c.q[1], 20, 34); mv(c.q[2], 80, 34); }],
  ['A **Deque** can work at both ends. Used as a stack: `push(1)`, `push(2)`, `push(3)`…', c => c.st.forEach((e, i) => { show(e); mv(e, 20 + i * 60, 160); })],
  ['…`pop()` → **3** (last in, first out). Prefer `ArrayDeque` over the old `Stack` class. `PriorityQueue` polls the smallest element first.', c => { on(c.st[2], 'g'); mv(c.st[2], 140, 210); hide(c.st[2]); }]
] };

A.map = { h: 250, init(s) {
  const rows = [];
  const tbl = s.n(300, 30, 320, 180, '', 'z'); s.t(310, 36, 200, '<small><b>HashMap&lt;String, Color&gt;</b></small>');
  const row = (k, v, i) => { const a = s.n(316, 62 + i * 46, 120, 38, k, 'm h'), b = s.n(480, 62 + i * 46, 120, 38, v, 'm h'), l = s.ar(438, 81 + i * 46, 476, 81 + i * 46, 'h'); return [a, b, l]; };
  rows.push(row('"Juliet"', 'PINK', 0), row('"Romeo"', 'GREEN', 1));
  const op = s.n(20, 40, 250, 44, '', 'm h');
  const res = s.n(20, 110, 250, 70, '', 'l h');
  return { rows, op, res };
}, steps: [
  ['A **Map** associates unique **keys** with values. Keys behave like a Set (hash- or tree-based).'],
  ['`put("Juliet", PINK)`', c => { show(c.op); set(c.op, 'put("Juliet", PINK)'); c.rows[0].forEach(show); }],
  ['`put("Romeo", GREEN)`', c => { set(c.op, 'put("Romeo", GREEN)'); c.rows[1].forEach(show); }],
  ['`put("Juliet", RED)` — the key already exists, so the **value is replaced** (put returns the old value, PINK).', c => { set(c.op, 'put("Juliet", RED)'); set(c.rows[0][1], 'RED'); on(c.rows[0][1], 'y', 'pulse'); }],
  ['`get("Romeo")` → GREEN; `get("Bob")` → **null**. Iterate with `keySet()`, `values()` or `entrySet()` (views backed by the map). TreeMap keeps keys sorted; LinkedHashMap keeps insertion order.', c => { set(c.op, 'get("Romeo")'); show(c.res); set(c.res, '→ <b>GREEN</b><br><small>containsKey("Romeo") → true<br>get("Bob") → null</small>'); on(c.rows[1][1], 'g'); }]
] };
}
