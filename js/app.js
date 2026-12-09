/* app.js — views: Learn, Practice, Exam, Mistakes */
{
const { esc, md, store } = J;
const view = document.getElementById('view');
const TN = J.TOPIC_NAMES;
const LET = 'ABCDEFGH';

/* ---------- normalised question pool (exam + output + true/false) ---------- */
const ALL = {};
J.Q.forEach(q => ALL[q.id] = Object.assign({ kind: 'exam' }, q));
J.P.output.forEach(q => ALL[q.id] = { id: q.id, t: q.t, k: q.k, kind: 'output', q: 'What does this code print?', c: [q.cls, q.mem, q.c].filter(Boolean).join('\n\n'), o: q.o, a: q.a, x: q.e, e: q.o.map((o, i) => q.a.includes(i) ? 'This is the real output (verified by running the code).' : 'Not the output — see the explanation above.') });
J.P.tf.forEach(q => ALL[q.id] = { id: q.id, t: 'tf', k: q.k, kind: 'tf', q: q.s, o: ['True', 'False'], a: [q.v ? 0 : 1], x: q.e, e: [q.v ? 'The statement is true.' : 'The statement is false — see why above.', q.v ? 'The statement is actually true — see why above.' : 'The statement is false.'] });
J.ALL = ALL;
const tname = t => t === 'tf' ? 'True / false' : (TN[t] || t);

/* ---------- persistence ---------- */
const mist = () => store.get('mist', {});
function record(id, ok, picked) {
  const m = mist();
  if (ok) delete m[id];
  else m[id] = { n: ((m[id] && m[id].n) || 0) + 1, at: Date.now(), last: picked };
  store.set('mist', m); badge();
}
function badge() { document.getElementById('mistakeCount').textContent = Object.keys(mist()).filter(id => ALL[id]).length; }
const seen = () => store.get('seen', {});

/* ---------- shared renderers ---------- */
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
function diagBlock(k, label) {
  const c = k && J.CONCEPT[k]; if (!c) return '';
  return `<div class="dgw"><div class="dgh"><span class="small muted">Concept:</span> <a href="#c-${c.id}">${esc(c.title)}</a> — <span class="small">${md(c.one || '')}</span></div>
    ${c.anim ? `<button class="btn sm" data-act="diag" data-k="${c.id}">▶ Show diagram</button><div class="dg"></div>` : ''}</div>`;
}
J.diagBlock = diagBlock;
function optReview(q, picked) {
  // key idea + diagram, then per-option verdict + explanation
  const why = q.x ? `<li class="why"><b>Why</b> ${md(q.x)}${diagBlock(q.k)}</li>` : (q.k ? `<li class="why">${diagBlock(q.k)}</li>` : '');
  return why + q.o.map((o, i) => {
    const corr = q.a.includes(i), pick = picked.includes(i);
    const cls = corr && pick ? 'ok' : !corr && pick ? 'bad' : corr ? 'miss' : '';
    const tag = corr && pick ? 'Correct — you picked it' : !corr && pick ? 'Wrong — you picked it' : corr ? 'Correct — you missed it' : 'Not correct — rightly left';
    const ex = Array.isArray(q.e) ? q.e[i] : '';
    return `<li class="rv ${cls}"><div class="rv-h"><span class="lt">${LET[i]}</span><span class="rv-o">${md(o)}</span><span class="rv-t">${tag}</span></div>${ex ? `<div class="rv-e">${md(ex)}</div>` : ''}</li>`;
  }).join('') + (!Array.isArray(q.e) && q.e ? `<li class="rv-note">${md(q.e)}</li>` : '');
}
const qHead = q => `<div class="q">${md(q.q)}</div>${q.c ? J.code(q.c, false) : ''}`;

/* =============================== LEARN =============================== */
function conceptList() { const out = []; J.TOPICS.forEach(t => t.concepts.forEach(c => out.push({ t, c }))); return out; }
const CL = conceptList();
function tocHTML(cur, filter = '') {
  const f = filter.trim().toLowerCase(), s = seen();
  const open = innerWidth > 900;
  return `<div class="toc-in">${J.TOPICS.map(t => {
    const cs = t.concepts.filter(c => !f || (c.title + ' ' + c.one + ' ' + t.name).toLowerCase().includes(f));
    if (!cs.length) return '';
    const isCur = cur && cur.t.id === t.id;
    return `<details ${(isCur || f || (!cur && open)) ? 'open' : ''}><summary>${esc(t.name)} <span class="muted small">${t.concepts.filter(c => s[c.id]).length}/${t.concepts.length}</span></summary><ul>${cs.map(c => `<li><a href="#c-${c.id}" class="${cur && cur.c.id === c.id ? 'on' : ''} ${s[c.id] ? 'seen' : ''}">${esc(c.title)}</a></li>`).join('')}</ul></details>`;
  }).join('') || '<p class="muted small">No concept matches.</p>'}</div>`;
}
function learn(cid) {
  const cur = cid ? CL.find(x => x.c.id === cid) : null;
  const narrow = innerWidth <= 900;
  view.innerHTML = `<div class="learn">
    <aside class="toc">${narrow ? `<details class="tocwrap"><summary class="btn ghost">All ${CL.length} concepts</summary>` : ''}
      <input type="text" id="tocq" placeholder="Search concepts…" aria-label="Search concepts">
      <div id="tocl">${tocHTML(cur)}</div>${narrow ? '</details>' : ''}</aside>
    <article class="sheet" id="sheet">${cur ? conceptHTML(cur) : learnHome()}</article></div>`;
  document.getElementById('tocq').addEventListener('input', e => { document.getElementById('tocl').innerHTML = tocHTML(cur, e.target.value); });
  if (cur) {
    const s = seen(); s[cur.c.id] = 1; store.set('seen', s);
    const host = document.getElementById('animHost'); if (host) J.mountAnim(host, cur.c.anim);
  } else {
    document.querySelectorAll('.mini-anim').forEach(h => J.mountAnim(h, h.dataset.anim));
  }
}
function learnHome() {
  const s = seen(), n = CL.filter(x => s[x.c.id]).length, hist = store.get('hist', []), mc = Object.keys(mist()).length;
  const best = hist.length ? Math.max(...hist.map(h => h.pct)) : null;
  return `<h1>Java OOP — everything for the theory test</h1>
  <p class="lead">${CL.length} concepts from the 18 course decks, each explained in a few lines with a step-by-step animation. Read a concept, then test yourself in <a href="#practice">Practice</a> and the <a href="#exam">Exam</a>.</p>
  <div class="stats">
    <div><b>${n}<small>/${CL.length}</small></b><span>concepts opened</span><i style="--p:${Math.round(n / CL.length * 100)}%"></i></div>
    <div><b>${J.Q.length}</b><span>exam questions</span></div>
    <div><b>${best == null ? '—' : best + '%'}</b><span>best exam score</span></div>
    <div><b>${mc}</b><span>mistakes to review</span></div>
  </div>
  <div class="anim-hero mini-anim" data-anim="race"></div>
  <h2>Topics</h2>
  <div class="topics">${J.TOPICS.map(t => {
    const sn = t.concepts.filter(c => s[c.id]).length;
    return `<div class="tcard"><div class="small muted">${esc(t.deck)}</div><h3>${esc(t.name)}</h3>
      <div class="bar"><i style="width:${Math.round(sn / t.concepts.length * 100)}%"></i></div>
      <div class="small muted">${sn}/${t.concepts.length} opened · ${J.Q.filter(q => q.t === t.id).length} exam questions</div>
      <div class="row"><a class="btn sm pri" href="#c-${t.concepts[0].id}">Start</a><button class="btn sm ghost" data-act="quiz" data-t="${t.id}">Quiz this topic</button></div></div>`;
  }).join('')}</div>
  <h2>Past test subjects (short answers)</h2>
  <p class="muted">These came up in previous theory tests. Practise writing them in <a href="#practice">Practice → Theory answers</a>.</p>
  <ul class="subjects">${J.P.theory.filter(x => /Test/.test(x.src)).map(x => `<li><span class="tag">${esc(x.src)}</span> ${esc(x.q)}</li>`).join('')}</ul>`;
}
function conceptHTML(cur) {
  const { t, c } = cur, i = CL.indexOf(cur), prev = CL[i - 1], next = CL[i + 1];
  const tb = c.table ? `<div class="scroll"><table class="tbl stack"><thead><tr>${c.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.table.rows.map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  return `<div class="crumb"><a href="#learn">Learn</a> / ${esc(t.name)} <span class="muted">· ${esc(t.deck)}</span></div>
  <h1>${esc(c.title)}</h1>
  <p class="one">${md(c.one)}</p>
  ${c.anim ? '<div id="animHost"></div>' : ''}
  ${c.body ? `<div class="body">${J.paras(c.body)}</div>` : ''}
  ${tb}
  ${c.pts ? `<ul class="pts">${c.pts.map(p => `<li>${md(p)}</li>`).join('')}</ul>` : ''}
  ${c.code ? J.code(c.code) : ''}
  ${c.trap ? `<div class="trap"><b>Exam trap</b> ${md(c.trap)}</div>` : ''}
  <div class="row cnav">
    ${prev ? `<a class="btn ghost" href="#c-${prev.c.id}">← ${esc(prev.c.title)}</a>` : ''}
    <button class="btn" data-act="quiz" data-t="${t.id}">Quiz me on ${esc(t.name)}</button>
    ${J.Q.some(q => q.k === c.id) ? `<button class="btn ghost" data-act="cquiz" data-k="${c.id}">${J.Q.filter(q => q.k === c.id).length} questions on this concept</button>` : ''}
    ${next ? `<a class="btn pri" href="#c-${next.c.id}">${esc(next.c.title)} →</a>` : ''}
  </div>`;
}

/* =============================== PRACTICE =============================== */
const PS = { tab: store.get('ptab', 'theory'), ti: 0, tfilter: 'all', oi: 0, opick: [], ochk: false, oscore: [0, 0], tfi: 0, tfa: null, tfscore: [0, 0], mi: 0, mstate: null, oi2: 0, ostate: null, fi: 0, fval: '', fchk: false, ci: 0, cshow: false };
PS.tfOrder = J.shuffle(J.P.tf.map((_, i) => i)); PS.oOrder = J.shuffle(J.P.output.map((_, i) => i));
const PT = [['theory', 'Theory answers'], ['output', 'Code output'], ['tf', 'True / false'], ['match', 'Match'], ['order', 'Put in order'], ['fill', 'Fill the blank'], ['coding', 'Coding problems']];
function practice() {
  view.innerHTML = `<h1>Practice</h1><p class="lead">Seven kinds of exercises. Wrong answers in <b>Code output</b> and <b>True / false</b> are saved to <a href="#mistakes">Mistakes</a>.</p>
  <div class="sub" role="tablist">${PT.map(([k, n]) => `<button role="tab" data-act="ptab" data-k="${k}" class="${PS.tab === k ? 'on' : ''}">${n}</button>`).join('')}</div><div id="pbody"></div>`;
  renderP();
}
function renderP() {
  const b = document.getElementById('pbody'); if (!b) return;
  b.innerHTML = ({ theory: pTheory, output: pOutput, tf: pTF, match: pMatch, order: pOrder, fill: pFill, coding: pCoding })[PS.tab]();
  if (PS.tab === 'theory') { const ta = document.getElementById('tans'); if (ta) ta.addEventListener('input', () => { PS.draft = ta.value; const n = ta.value.split('\n').length; document.getElementById('lines').textContent = n + ' / 10 lines'; }); }
  if (PS.tab === 'fill') { const inp = document.getElementById('fin'); if (inp) { inp.addEventListener('input', () => PS.fval = inp.value); inp.addEventListener('keydown', e => { if (e.key === 'Enter') act('fcheck'); }); if (!PS.fchk) inp.focus({ preventScroll: true }); } }
}
function theoryList() { return J.P.theory.filter(x => PS.tfilter === 'all' || (PS.tfilter === 'past' ? /Test/.test(x.src) : x.t === PS.tfilter)); }
function pTheory() {
  const L = theoryList(); if (PS.ti >= L.length) PS.ti = 0; const x = L[PS.ti];
  const chips = [['all', 'All'], ['past', 'Past test subjects'], ...Object.entries(TN)].filter(([k]) => k === 'all' || k === 'past' || J.P.theory.some(t => t.t === k));
  return `<div class="row chips">${chips.map(([k, n]) => `<button class="chip ${PS.tfilter === k ? 'on' : ''}" data-act="tfil" data-k="${k}">${esc(n)}</button>`).join('')}</div>
  <div class="card pcard"><div class="row between"><span class="tag">${esc(x.src)} · ${esc(tname(x.t))}</span><span class="muted small">${PS.ti + 1} / ${L.length}</span></div>
  <h2>${esc(x.q)}</h2><p class="muted small">Write your answer as in the test (max 10 lines), then compare.</p>
  <textarea id="tans" placeholder="Your answer…">${esc(PS.draft || '')}</textarea><div class="muted small" id="lines">${(PS.draft || '').split('\n').length} / 10 lines</div>
  ${PS.tshow ? `<div class="model"><h3>Model answer</h3><p>${md(x.a)}</p><h3>Did you mention…?</h3><ul class="checks">${x.k.map((k, i) => `<li><label><input type="checkbox" data-act="kchk"> ${md(k)}</label></li>`).join('')}</ul><p class="small muted" id="kscore">Tick the points you covered.</p>${diagBlock(x.kc)}</div>` : ''}
  <div class="row"><button class="btn ghost" data-act="tprev">← Previous</button>${PS.tshow ? '' : '<button class="btn pri" data-act="tshow">Reveal model answer</button>'}<button class="btn ghost" data-act="trand">Random</button><button class="btn" data-act="tnext">Next →</button></div></div>`;
}
function pOutput() {
  const q = ALL[J.P.output[PS.oOrder[PS.oi]].id];
  const fb = PS.ochk ? `<ul class="review">${optReview(q, PS.opick)}</ul>` : '';
  return `<div class="row between"><span class="muted">Question ${PS.oi + 1} / ${J.P.output.length} · ${esc(tname(q.t))}</span><span class="score">Score ${PS.oscore[0]} / ${PS.oscore[1]}</span></div>
  <div class="card pcard">${qHead(q)}
  ${PS.ochk ? fb : `<div class="opts">${q.o.map((o, i) => `<button class="opt ${PS.opick.includes(i) ? 'on' : ''}" data-act="opick" data-i="${i}"><span class="lt">${LET[i]}</span><span>${md(o)}</span></button>`).join('')}</div>`}
  <div class="row">${PS.ochk ? '<button class="btn pri" data-act="onext">Next →</button>' : `<button class="btn pri" data-act="ocheck" ${PS.opick.length ? '' : 'disabled'}>Check</button><button class="btn ghost" data-act="onext">Skip</button>`}</div></div>`;
}
function pTF() {
  const x = J.P.tf[PS.tfOrder[PS.tfi]];
  return `<div class="row between"><span class="muted">${PS.tfi + 1} / ${J.P.tf.length}</span><span class="score">Score ${PS.tfscore[0]} / ${PS.tfscore[1]}</span></div>
  <div class="card pcard tf"><p class="tfs">${md(x.s)}</p>
  ${PS.tfa == null ? `<div class="row"><button class="btn big" data-act="tfans" data-v="1">True</button><button class="btn big" data-act="tfans" data-v="0">False</button></div>`
    : `<div class="fb ${PS.tfa === x.v ? 'ok' : 'bad'}"><b>${PS.tfa === x.v ? 'Right!' : 'Not quite.'}</b> ${md(x.e)}${diagBlock(x.k)}</div><div class="row"><button class="btn pri" data-act="tfnext">Next →</button></div>`}</div>`;
}
function pMatch() {
  const set = J.P.match[PS.mi];
  if (!PS.mstate || PS.mstate.mi !== PS.mi) PS.mstate = { mi: PS.mi, right: J.shuffle(set.pairs.map((_, i) => i)), pair: {}, sel: null, chk: false };
  const st = PS.mstate;
  const num = li => st.pair[li] != null ? Object.keys(st.pair).indexOf(String(li)) + 1 : '';
  const rnum = ri => { const k = Object.keys(st.pair).find(l => st.pair[l] === ri); return k != null ? Object.keys(st.pair).indexOf(k) + 1 : ''; };
  return `<div class="row chips">${J.P.match.map((m, i) => `<button class="chip ${i === PS.mi ? 'on' : ''}" data-act="mset" data-i="${i}">${esc(m.title)}</button>`).join('')}</div>
  <div class="card pcard"><h2>${md(set.title)}</h2><p class="muted small">Click an item on the left, then its partner on the right.</p>
  <div class="match"><div>${set.pairs.map((p, li) => { const ok = st.chk ? st.pair[li] === li : null; return `<button class="mi ${st.sel === li ? 'sel' : ''} ${ok === true ? 'ok' : ok === false ? 'bad' : ''}" data-act="ml" data-i="${li}"><span class="nb">${num(li)}</span>${md(p[0])}</button>`; }).join('')}</div>
  <div>${st.right.map(ri => `<button class="mi ${rnum(ri) ? 'used' : ''}" data-act="mr" data-i="${ri}"><span class="nb">${rnum(ri)}</span>${md(set.pairs[ri][1])}</button>`).join('')}</div></div>
  ${st.chk ? `<div class="fb ${set.pairs.every((_, i) => st.pair[i] === i) ? 'ok' : 'bad'}"><b>${set.pairs.filter((_, i) => st.pair[i] === i).length} / ${set.pairs.length} correct.</b> Every pair explained:<ul class="pairs">${set.pairs.map((p, i) => `<li class="${st.pair[i] === i ? 'pok' : 'pbad'}"><b>${md(p[0])}</b> → ${md(p[1])}${set.why ? `<br><span class="small">${md(set.why[i])}</span>` : ''}</li>`).join('')}</ul>${diagBlock(set.k)}</div>` : ''}
  <div class="row"><button class="btn pri" data-act="mcheck" ${Object.keys(st.pair).length === set.pairs.length && !st.chk ? '' : 'disabled'}>Check</button><button class="btn ghost" data-act="mreset">Reset</button><button class="btn" data-act="mnext">Next set →</button></div></div>`;
}
function pOrder() {
  const set = J.P.order[PS.oi2];
  if (!PS.ostate || PS.ostate.i !== PS.oi2) { let p = J.shuffle(set.items.map((_, i) => i)); if (p.every((v, i) => v === i)) p.reverse(); PS.ostate = { i: PS.oi2, p, chk: false }; }
  const st = PS.ostate, allOk = st.p.every((v, i) => v === i);
  return `<div class="row chips">${J.P.order.map((m, i) => `<button class="chip ${i === PS.oi2 ? 'on' : ''}" data-act="oset" data-i="${i}">${i + 1}</button>`).join('')}</div>
  <div class="card pcard"><h2>${md(set.title)}</h2><p class="muted small">Use the arrows to move each step into the right position.</p>
  <ol class="order">${st.p.map((ix, pos) => `<li class="${st.chk ? (ix === pos ? 'ok' : 'bad') : ''}"><span class="nb">${pos + 1}</span><span class="otx">${md(set.items[ix])}</span><span class="oarr"><button class="ib" data-act="oup" data-p="${pos}" aria-label="Move up" ${pos ? '' : 'disabled'}>↑</button><button class="ib" data-act="odown" data-p="${pos}" aria-label="Move down" ${pos < st.p.length - 1 ? '' : 'disabled'}>↓</button></span></li>`).join('')}</ol>
  ${st.chk ? `<div class="fb ${allOk ? 'ok' : 'bad'}"><b>${allOk ? 'Perfect order!' : 'Not yet — green steps are in place.'}</b> ${md(set.e)}${allOk ? '' : '<br>Correct order: ' + set.items.map((s, i) => (i + 1) + '. ' + md(s)).join(' · ')}${diagBlock(set.k)}</div>` : ''}
  <div class="row"><button class="btn pri" data-act="ocheck2">Check</button><button class="btn" data-act="onext2">Next →</button></div></div>`;
}
function pFill() {
  const x = J.P.fill[PS.fi], ok = PS.fchk && x.a.some(a => a.replace(/\s/g, '') === PS.fval.replace(/\s/g, ''));
  const parts = x.c.split('___');
  return `<div class="row between"><span class="muted">${PS.fi + 1} / ${J.P.fill.length}</span></div>
  <div class="card pcard"><p class="muted small">Type the missing keyword / call, then press Enter.</p>
  <pre class="code fillc"><code>${J.hl(parts[0])}<input id="fin" class="fin ${PS.fchk ? (ok ? 'ok' : 'bad') : ''}" value="${esc(PS.fval)}" size="${Math.max(6, x.a[0].length + 2)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing code" ${PS.fchk ? 'readonly' : ''}>${J.hl(parts[1] || '')}</code></pre>
  ${PS.fchk ? `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Correct.' : 'Answer: <code>' + esc(x.a[0]) + '</code>.'}</b> ${md(x.e)}${diagBlock(x.k)}</div>` : ''}
  <div class="row">${PS.fchk ? '<button class="btn pri" data-act="fnext">Next →</button>' : '<button class="btn pri" data-act="fcheck">Check</button><button class="btn ghost" data-act="fnext">Skip</button>'}</div></div>`;
}
function pCoding() {
  const x = J.P.coding[PS.ci];
  return `<div class="row chips">${J.P.coding.map((m, i) => `<button class="chip ${i === PS.ci ? 'on' : ''}" data-act="cset" data-i="${i}">${esc(m.title)}</button>`).join('')}</div>
  <div class="card pcard"><span class="tag">${esc(x.src)}</span><h2>${esc(x.title)}</h2><p>${md(x.p)}</p>
  <textarea class="mono" placeholder="Write your solution here…" spellcheck="false"></textarea>
  ${PS.cshow ? `<h3>Model solution</h3>${J.code(x.s)}<h3>Grading points</h3><ul class="checks">${x.k.map(k => `<li><label><input type="checkbox"> ${md(k)}</label></li>`).join('')}</ul>${diagBlock(x.kc)}` : ''}
  <div class="row">${PS.cshow ? '' : '<button class="btn pri" data-act="cshow">Show model solution</button>'}<button class="btn" data-act="cnext">Next problem →</button></div></div>`;
}

/* =============================== EXAM =============================== */
let EX = null; let tick = null;
const ES = store.get('exset', { topics: Object.keys(TN), n: 20, mode: 'exam', limit: 0 });
function exam() {
  if (EX && !EX.done) return examRun();
  if (EX && EX.done) return examResults();
  examSetup();
}
function examSetup() {
  const hist = store.get('hist', []), avail = J.Q.filter(q => ES.topics.includes(q.t)).length, mc = Object.keys(mist()).filter(id => ALL[id]).length;
  view.innerHTML = `<h1>Exam</h1><p class="lead">Multiple choice with <b>1, 2, 3 or 4 correct answers</b>. A question scores only if you tick <b>exactly</b> the correct set — one missing or one extra tick and it scores 0. Every option is explained afterwards.</p>
  <div class="setup card">
    <h3>Topics <span class="muted small">(${avail} questions available)</span></h3>
    <div class="row chips">${Object.entries(TN).map(([k, n]) => `<button class="chip ${ES.topics.includes(k) ? 'on' : ''}" data-act="etopic" data-k="${k}">${esc(n)} <span class="small">${J.Q.filter(q => q.t === k).length}</span></button>`).join('')}
      <button class="chip" data-act="eall">All</button><button class="chip" data-act="enone">None</button></div>
    <h3>Number of questions</h3>
    <div class="row chips">${[10, 20, 30, 50, 0].map(n => `<button class="chip ${ES.n === n ? 'on' : ''}" data-act="en" data-n="${n}">${n || 'All'}</button>`).join('')}</div>
    <h3>Mode</h3>
    <div class="row chips"><button class="chip ${ES.mode === 'exam' ? 'on' : ''}" data-act="emode" data-m="exam">Exam — grade at the end</button><button class="chip ${ES.mode === 'learn' ? 'on' : ''}" data-act="emode" data-m="learn">Learning — check each question</button></div>
    <h3>Time limit</h3>
    <div class="row chips">${[[0, 'None'], [1, '1 min / question'], [0.5, '30 s / question']].map(([v, n]) => `<button class="chip ${ES.limit === v ? 'on' : ''}" data-act="elimit" data-v="${v}">${n}</button>`).join('')}</div>
    <div class="row" style="margin-top:20px"><button class="btn pri big" data-act="estart" ${avail ? '' : 'disabled'}>Start exam</button>${mc ? `<button class="btn" data-act="emist">Retry my ${mc} mistakes</button>` : ''}</div>
  </div>
  ${hist.length ? `<h2>Previous attempts</h2><div class="hist">${hist.slice(-12).reverse().map(h => `<div class="hrow"><span class="small muted">${new Date(h.at).toLocaleString()}</span><span class="bar"><i style="width:${h.pct}%" class="${h.pct >= 50 ? '' : 'low'}"></i></span><b>${h.score}/${h.total}</b><span class="small">${h.pct}%</span></div>`).join('')}</div>` : ''}`;
}
function shuffleQ(q) {
  const p = J.shuffle(q.o.map((_, i) => i));
  return Object.assign({}, q, { o: p.map(i => q.o[i]), a: q.a.map(i => p.indexOf(i)).sort(), e: Array.isArray(q.e) ? p.map(i => q.e[i]) : q.e });
}
function startExam(ids, mode) {
  const qs = ids.map(id => ALL[id]).map(q => q.kind === 'tf' ? q : shuffleQ(q));
  EX = { qs, i: 0, ans: qs.map(() => []), chk: qs.map(() => false), mode: mode || ES.mode, start: Date.now(), limit: ES.limit ? Math.round(ES.limit * 60 * qs.length) : 0, done: false };
  location.hash = 'exam'; route();
}
function examRun() {
  const q = EX.qs[EX.i], pick = EX.ans[EX.i], chk = EX.chk[EX.i];
  view.innerHTML = `<div class="exam">
   <div class="ehead"><div><b>Question ${EX.i + 1}</b> <span class="muted">of ${EX.qs.length}</span> · <span class="tag">${esc(tname(q.t))}</span></div><div class="timer" id="timer"></div><button class="btn sm" data-act="efinish">Finish & grade</button></div>
   <div class="nav">${EX.qs.map((_, i) => { const st = EX.chk[i] ? (sameSet(EX.ans[i], EX.qs[i].a) ? 'ok' : 'bad') : EX.ans[i].length ? 'ans' : ''; return `<button class="${st} ${i === EX.i ? 'cur' : ''}" data-act="ego" data-i="${i}">${i + 1}</button>`; }).join('')}</div>
   <div class="card qcard">${qHead(q)}<p class="hint">${q.kind === 'tf' ? 'Choose one.' : 'Tick every correct answer (1–4 correct). Keys 1–' + q.o.length + ' toggle.'}</p>
   ${chk ? `<ul class="review">${optReview(q, pick)}</ul><div class="fb ${sameSet(pick, q.a) ? 'ok' : 'bad'}"><b>${sameSet(pick, q.a) ? 'Full marks.' : '0 points'}</b> ${sameSet(pick, q.a) ? '' : '— correct set: ' + q.a.map(i => LET[i]).join(', ')}</div>`
     : `<div class="opts">${q.o.map((o, i) => `<button class="opt ${pick.includes(i) ? 'on' : ''}" data-act="eopt" data-i="${i}" aria-pressed="${pick.includes(i)}"><span class="box"></span><span class="lt">${LET[i]}</span><span>${md(o)}</span></button>`).join('')}</div>`}
   <div class="row between"><button class="btn ghost" data-act="eprev" ${EX.i ? '' : 'disabled'}>← Previous</button>
   <span class="row">${EX.mode === 'learn' && !chk ? `<button class="btn" data-act="echeck" ${pick.length ? '' : 'disabled'}>Check</button>` : ''}
   ${EX.i < EX.qs.length - 1 ? '<button class="btn pri" data-act="enext">Next →</button>' : '<button class="btn pri" data-act="efinish">Finish & grade</button>'}</span></div></div></div>`;
  runTimer();
}
function runTimer() {
  clearInterval(tick);
  const upd = () => {
    const el = document.getElementById('timer'); if (!el || !EX || EX.done) return clearInterval(tick);
    const s = Math.floor((Date.now() - EX.start) / 1000);
    if (EX.limit) { const r = EX.limit - s; if (r <= 0) { finishExam(); return; } el.textContent = '⏱ ' + fmt(r) + ' left'; el.classList.toggle('low', r < 60); }
    else el.textContent = '⏱ ' + fmt(s);
  };
  upd(); tick = setInterval(upd, 1000);
}
const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function finishExam() {
  clearInterval(tick);
  let score = 0; const per = {};
  EX.qs.forEach((q, i) => {
    const ok = sameSet(EX.ans[i], q.a); if (ok) score++;
    per[q.t] = per[q.t] || [0, 0]; per[q.t][1]++; if (ok) per[q.t][0]++;
    if (!EX.chk[i]) record(q.id, ok, unshuffle(q, EX.ans[i]));
  });
  EX.done = true; EX.score = score; EX.per = per; EX.time = Math.floor((Date.now() - EX.start) / 1000); EX.filter = 'wrong';
  const hist = store.get('hist', []); hist.push({ at: Date.now(), score, total: EX.qs.length, pct: Math.round(score / EX.qs.length * 100) }); store.set('hist', hist.slice(-50));
  location.hash = 'exam'; examResults(); window.scrollTo(0, 0);
}
function examResults() {
  const pct = Math.round(EX.score / EX.qs.length * 100), wrong = EX.qs.filter((q, i) => !sameSet(EX.ans[i], q.a)).length;
  const list = EX.qs.map((q, i) => ({ q, i, ok: sameSet(EX.ans[i], q.a) })).filter(x => EX.filter === 'all' || (EX.filter === 'wrong' ? !x.ok : x.ok));
  view.innerHTML = `<h1>Results</h1>
  <div class="result"><div class="dial" style="--p:${pct}"><b>${pct}%</b><span>${EX.score} / ${EX.qs.length}</span></div>
   <div><p class="lead">${pct >= 90 ? 'Excellent — you are ready.' : pct >= 70 ? 'Good. Review the wrong ones below and they will stick.' : pct >= 50 ? 'Passing, but some topics need another look.' : 'Keep going — read the explanations below, then retry your mistakes.'} Time: ${fmt(EX.time)}. ${wrong} wrong question${wrong === 1 ? '' : 's'} saved to <a href="#mistakes">Mistakes</a>.</p>
   <div class="per">${Object.entries(EX.per).map(([t, [a, b]]) => `<div class="hrow"><span>${esc(tname(t))}</span><span class="bar"><i style="width:${Math.round(a / b * 100)}%" class="${a / b >= .5 ? '' : 'low'}"></i></span><b>${a}/${b}</b></div>`).join('')}</div>
   <div class="row">${wrong ? '<button class="btn pri" data-act="eretry">Retry the wrong ones</button>' : ''}<button class="btn" data-act="enew">New exam</button></div></div></div>
  <div class="row chips" style="margin-top:28px">${[['wrong', 'Wrong (' + wrong + ')'], ['right', 'Correct (' + (EX.qs.length - wrong) + ')'], ['all', 'All']].map(([k, n]) => `<button class="chip ${EX.filter === k ? 'on' : ''}" data-act="efil" data-k="${k}">${n}</button>`).join('')}</div>
  <div class="rlist">${list.map(({ q, i, ok }) => `<div class="card rcard ${ok ? 'okc' : 'badc'}"><div class="row between"><span><b>Q${i + 1}</b> <span class="tag">${esc(tname(q.t))}</span></span><span class="verdict ${ok ? 'ok' : 'bad'}">${ok ? '1 point' : '0 points'}</span></div>${qHead(q)}<ul class="review">${optReview(q, EX.ans[i])}</ul></div>`).join('') || '<p class="muted">Nothing here.</p>'}</div>`;
}

/* =============================== MISTAKES =============================== */
let MF = 'all';
function mistakes() {
  const m = mist(), ids = Object.keys(m).filter(id => ALL[id]).sort((a, b) => m[b].at - m[a].at);
  const topics = [...new Set(ids.map(id => ALL[id].t))];
  const shown = ids.filter(id => MF === 'all' || ALL[id].t === MF);
  view.innerHTML = `<h1>Mistakes</h1><p class="lead">Every question you got wrong (exam, code output, true/false) lands here with your last answer and the full explanation. Answer it correctly in a retry and it leaves the list.</p>
  ${ids.length ? `<div class="row"><button class="btn pri" data-act="mexam">Retry ${shown.length} as an exam</button><button class="btn ghost" data-act="mclear">Clear all</button></div>
  <div class="row chips" style="margin-top:16px"><button class="chip ${MF === 'all' ? 'on' : ''}" data-act="mfil" data-k="all">All (${ids.length})</button>${topics.map(t => `<button class="chip ${MF === t ? 'on' : ''}" data-act="mfil" data-k="${t}">${esc(tname(t))} (${ids.filter(id => ALL[id].t === t).length})</button>`).join('')}</div>
  <div class="rlist">${shown.map(id => { const q = ALL[id], r = m[id];
    return `<details class="card mcard"><summary><span class="tag">${esc(tname(q.t))}</span> ${md(q.kind === 'output' ? 'Code output: ' + (J.P.output.find(o => o.id === id).c.split('\n')[0]) + ' …' : q.q)} <span class="small muted">· wrong ${r.n}×</span></summary>
    ${q.kind === 'output' ? qHead(q) : q.kind === 'exam' && q.c ? J.code(q.c, false) : ''}<p class="small muted">Your last answer is marked; the correct set is ${q.a.map(i => LET[i]).join(', ')}.</p><ul class="review">${optReview(q, r.last || [])}</ul>
    <div class="row"><button class="btn sm ghost" data-act="mdel" data-id="${id}">I've got it — remove</button></div></details>`; }).join('')}</div>`
  : `<div class="empty card"><h2>No mistakes yet</h2><p>Take an <a href="#exam">exam</a> or try <a href="#practice">Practice</a>. Anything you get wrong will be collected here for review.</p></div>`}`;
}

/* =============================== events =============================== */
function act(a, el) {
  const d = el ? el.dataset : {};
  switch (a) {
    case 'quiz': EX = null; startExam(J.shuffle(J.Q.filter(q => q.t === d.t).map(q => q.id)).slice(0, 10)); break;
    case 'diag': { const host = el.parentElement.querySelector('.dg'); if (host.childElementCount) { host.innerHTML = ''; host.className = 'dg'; el.textContent = '▶ Show diagram'; } else { const c = J.CONCEPT[d.k]; J.mountAnim(host, c.anim); el.textContent = 'Hide diagram'; } break; }
    case 'cquiz': { EX = null; startExam(J.shuffle(J.Q.filter(q => q.k === d.k).map(q => q.id))); break; }
    /* practice */
    case 'ptab': PS.tab = d.k; store.set('ptab', d.k); practice(); break;
    case 'tfil': PS.tfilter = d.k; PS.ti = 0; PS.tshow = false; PS.draft = ''; renderP(); break;
    case 'tshow': PS.tshow = true; renderP(); break;
    case 'tnext': case 'tprev': case 'trand': { const L = theoryList().length; PS.ti = a === 'trand' ? Math.floor(Math.random() * L) : (PS.ti + (a === 'tnext' ? 1 : L - 1)) % L; PS.tshow = false; PS.draft = ''; renderP(); break; }
    case 'kchk': { const bx = [...document.querySelectorAll('.model .checks input')]; document.getElementById('kscore').textContent = bx.filter(b => b.checked).length + ' / ' + bx.length + ' key points covered'; break; }
    case 'opick': { const i = +d.i; PS.opick = [i]; renderP(); break; }
    case 'ocheck': { const q = ALL[J.P.output[PS.oOrder[PS.oi]].id]; const ok = sameSet(PS.opick, q.a); PS.ochk = true; PS.oscore[1]++; if (ok) PS.oscore[0]++; record(q.id, ok, PS.opick); renderP(); break; }
    case 'onext': PS.oi = (PS.oi + 1) % J.P.output.length; PS.opick = []; PS.ochk = false; renderP(); break;
    case 'tfans': { const x = J.P.tf[PS.tfOrder[PS.tfi]]; PS.tfa = d.v === '1'; const ok = PS.tfa === x.v; PS.tfscore[1]++; if (ok) PS.tfscore[0]++; record(x.id, ok, [PS.tfa ? 0 : 1]); renderP(); break; }
    case 'tfnext': PS.tfi = (PS.tfi + 1) % J.P.tf.length; PS.tfa = null; renderP(); break;
    case 'mset': PS.mi = +d.i; PS.mstate = null; renderP(); break;
    case 'mnext': PS.mi = (PS.mi + 1) % J.P.match.length; PS.mstate = null; renderP(); break;
    case 'mreset': PS.mstate = null; renderP(); break;
    case 'ml': { const st = PS.mstate; if (st.chk) return; const li = +d.i; if (st.pair[li] != null) { delete st.pair[li]; st.sel = li; } else st.sel = st.sel === li ? null : li; renderP(); break; }
    case 'mr': { const st = PS.mstate; if (st.chk) return; const ri = +d.i; const owner = Object.keys(st.pair).find(l => st.pair[l] === ri); if (owner != null) delete st.pair[owner]; if (st.sel != null) { st.pair[st.sel] = ri; st.sel = null; } renderP(); break; }
    case 'mcheck': PS.mstate.chk = true; renderP(); break;
    case 'oset': PS.oi2 = +d.i; PS.ostate = null; renderP(); break;
    case 'onext2': PS.oi2 = (PS.oi2 + 1) % J.P.order.length; PS.ostate = null; renderP(); break;
    case 'oup': case 'odown': { const p = PS.ostate.p, i = +d.p, j = a === 'oup' ? i - 1 : i + 1; [p[i], p[j]] = [p[j], p[i]]; PS.ostate.chk = false; renderP(); break; }
    case 'ocheck2': PS.ostate.chk = true; renderP(); break;
    case 'fcheck': PS.fchk = true; renderP(); break;
    case 'fnext': PS.fi = (PS.fi + 1) % J.P.fill.length; PS.fval = ''; PS.fchk = false; renderP(); break;
    case 'cset': PS.ci = +d.i; PS.cshow = false; renderP(); break;
    case 'cnext': PS.ci = (PS.ci + 1) % J.P.coding.length; PS.cshow = false; renderP(); break;
    case 'cshow': PS.cshow = true; renderP(); break;
    /* exam setup */
    case 'etopic': { const k = d.k; ES.topics = ES.topics.includes(k) ? ES.topics.filter(x => x !== k) : [...ES.topics, k]; store.set('exset', ES); examSetup(); break; }
    case 'eall': ES.topics = Object.keys(TN); store.set('exset', ES); examSetup(); break;
    case 'enone': ES.topics = []; store.set('exset', ES); examSetup(); break;
    case 'en': ES.n = +d.n; store.set('exset', ES); examSetup(); break;
    case 'emode': ES.mode = d.m; store.set('exset', ES); examSetup(); break;
    case 'elimit': ES.limit = +d.v; store.set('exset', ES); examSetup(); break;
    case 'estart': { const pool = J.shuffle(J.Q.filter(q => ES.topics.includes(q.t)).map(q => q.id)); startExam(ES.n ? pool.slice(0, ES.n) : pool); break; }
    case 'emist': startExam(J.shuffle(Object.keys(mist()).filter(id => ALL[id])), 'exam'); break;
    /* exam running */
    case 'eopt': { if (EX.chk[EX.i]) return; const i = +d.i, q = EX.qs[EX.i], p = EX.ans[EX.i];
      if (q.kind === 'tf') EX.ans[EX.i] = [i]; else EX.ans[EX.i] = p.includes(i) ? p.filter(x => x !== i) : [...p, i].sort(); examRun(); break; }
    case 'enext': EX.i = Math.min(EX.qs.length - 1, EX.i + 1); examRun(); break;
    case 'eprev': EX.i = Math.max(0, EX.i - 1); examRun(); break;
    case 'ego': EX.i = +d.i; examRun(); break;
    case 'echeck': { EX.chk[EX.i] = true; const q = EX.qs[EX.i]; record(q.id, sameSet(EX.ans[EX.i], q.a), unshuffle(q, EX.ans[EX.i])); examRun(); break; }
    case 'efinish': { const un = EX.ans.filter(x => !x.length).length; if (un && !el.dataset.sure) { el.dataset.sure = 1; el.textContent = un + ' unanswered — click again to grade'; return; } finishExam(); break; }
    case 'efil': EX.filter = d.k; examResults(); break;
    case 'eretry': startExam(EX.qs.filter((q, i) => !sameSet(EX.ans[i], q.a)).map(q => q.id), EX.mode); break;
    case 'enew': EX = null; examSetup(); window.scrollTo(0, 0); break;
    /* mistakes */
    case 'mfil': MF = d.k; mistakes(); break;
    case 'mdel': { const m = mist(); delete m[d.id]; store.set('mist', m); badge(); mistakes(); break; }
    case 'mclear': if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = 'Click again to clear everything'; return; } store.set('mist', {}); badge(); mistakes(); break;
    case 'mexam': { const m = mist(); startExam(J.shuffle(Object.keys(m).filter(id => ALL[id] && (MF === 'all' || ALL[id].t === MF))), 'exam'); break; }
  }
}
// map answers from shuffled display order back to original option indexes for storage
function unshuffle(q, picked) { const orig = ALL[q.id]; return picked.map(i => orig.o.indexOf(q.o[i])); }
view.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.tagName === 'INPUT') { act(b.dataset.act, b); return; } e.preventDefault(); act(b.dataset.act, b); });
document.addEventListener('keydown', e => {
  if (!EX || EX.done || location.hash !== '#exam' || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const q = EX.qs[EX.i];
  const k = e.key.toLowerCase(), n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
  if (n >= 0 && n < q.o.length) { act('eopt', { dataset: { i: n } }); }
  else if (e.key === 'ArrowRight') act('enext'); else if (e.key === 'ArrowLeft') act('eprev');
});

/* =============================== router =============================== */
function route() {
  const h = location.hash.slice(1) || 'learn';
  const tab = h.startsWith('c-') ? 'learn' : h;
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  if (tab !== 'exam') clearInterval(tick);
  if (h.startsWith('c-')) learn(h.slice(2));
  else if (h === 'practice') practice();
  else if (h === 'exam') exam();
  else if (h === 'mistakes') mistakes();
  else learn(null);
  if (h.startsWith('c-') || h !== route.last) window.scrollTo(0, 0);
  route.last = h;
}
window.addEventListener('hashchange', route);
badge(); route();
}
