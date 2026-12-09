/* core.js — helpers, storage, Java highlighter, stepper animation engine */
window.J = window.J || {};
{
  const J = window.J;
  J.mem = {};
  J.store = {
    get(k, d) {
      try { const v = localStorage.getItem('jprep:' + k); if (v != null) return JSON.parse(v); } catch (e) {}
      return k in J.mem ? J.mem[k] : d;
    },
    set(k, v) { J.mem[k] = v; try { localStorage.setItem('jprep:' + k, JSON.stringify(v)); } catch (e) {} }
  };

  J.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // tiny inline markdown: `code`, **bold**, *italic*
  J.md = s => J.esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
  J.paras = s => String(s).split(/\n\n+/).map(p => '<p>' + J.md(p).replace(/\n/g, '<br>') + '</p>').join('');

  const KW = new Set(('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits yield true false null').split(' '));
  const sp = (c, t) => '<span class="' + c + '">' + J.esc(t) + '</span>';
  J.hl = code => String(code).replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(@\w+)|(\b\d[\d_.]*[LlFfDd]?\b)|([A-Za-z_$][\w$]*)|([\s\S])/g,
    (m, c, s, a, n, w, o) => c ? sp('c', c) : s ? sp('s', s) : a ? sp('a', a) : n ? sp('n', n) : w ? (KW.has(w) ? sp('k', w) : /^[A-Z]/.test(w) ? sp('t', w) : J.esc(w)) : J.esc(o));
  J.code = (code, copy = true) => '<pre class="code">' + (copy ? '<button class="copy" type="button">Copy</button>' : '') + '<code>' + J.hl(String(code).replace(/^\n+|\s+$/g, '')) + '</code></pre>';
  document.addEventListener('click', e => {
    const b = e.target.closest('.copy'); if (!b) return;
    const txt = b.parentElement.querySelector('code').textContent;
    try { navigator.clipboard.writeText(txt).then(() => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); }, () => { b.textContent = 'Select & copy'; }); } catch (err) { b.textContent = 'Select & copy'; }
  });

  J.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  J.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- stepper animation engine ---------- */
  J.A = {};
  let uid = 0;
  const NS = 'http://www.w3.org/2000/svg';
  function stage(st, W, H) {
    const id = 'm' + (++uid);
    const S = {
      W, H, el: st,
      reset() {
        st.innerHTML = '';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'arrows'); svg.setAttribute('width', W); svg.setAttribute('height', H);
        svg.innerHTML = '<defs>' + [['k', 'var(--ink)'], ['b', 'var(--blue)'], ['g', 'var(--ok)'], ['r', 'var(--bad)'], ['y', 'var(--warn)']].map(([k, c]) =>
          `<marker id="${id}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${c}"/></marker>`).join('') + '</defs>';
        st.appendChild(svg); S.svg = svg;
      },
      n(x, y, w, h, html, cls = '') {
        const d = document.createElement('div');
        d.className = 'n ' + cls;
        Object.assign(d.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h ? h + 'px' : 'auto' });
        d.innerHTML = '<div class="ni">' + html + '</div>'; st.appendChild(d); return d;
      },
      t(x, y, w, html, cls = '') { return S.n(x, y, w, 0, html, 'lb ' + cls); },
      mk(cls) { const c = (cls.match(/\b(b|g|r|y)\b/) || [, 'k'])[1]; return `url(#${id}${c})`; },
      ar(x1, y1, x2, y2, cls = '', head = true) {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x1} ${y1}L${x2} ${y2}`);
        p.setAttribute('class', 'ar ' + cls);
        if (head) p.setAttribute('marker-end', S.mk(cls));
        S.svg.appendChild(p); return p;
      },
      path(d, cls = '', head = true) {
        const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'ar ' + cls);
        if (head) p.setAttribute('marker-end', S.mk(cls)); S.svg.appendChild(p); return p;
      },
      shape(d, cls = '') { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'shp ' + cls); S.svg.appendChild(p); return p; },
      recolor(p, cls) { p.setAttribute('class', 'ar ' + cls); if (p.hasAttribute('marker-end')) p.setAttribute('marker-end', S.mk(cls)); }
    };
    return S;
  }
  // element helpers used by animations
  J.on = (el, ...c) => { (Array.isArray(el) ? el : [el]).forEach(e => e && e.classList.add(...c)); };
  J.off = (el, ...c) => { (Array.isArray(el) ? el : [el]).forEach(e => e && e.classList.remove(...c)); };
  J.show = el => J.off(el, 'h'); J.hide = el => J.on(el, 'h');
  J.mv = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; };
  J.set = (el, html) => { el.innerHTML = el.classList.contains('n') ? '<div class="ni">' + html + '</div>' : html; };

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(ents => {
    ents.forEach(e => { if (e.isIntersecting && e.target._auto) { e.target._auto(); io.unobserve(e.target); } });
  }, { threshold: .45 }) : null;

  J.mountAnim = function (host, id, opts = {}) {
    const def = J.A[id];
    if (!def) { host.innerHTML = ''; return; }
    const W = 640, H = def.h || 260, N = def.steps.length;
    host.classList.add('anim');
    host.innerHTML = `<div class="stw"><div class="sz"><div class="st"></div></div></div>
      <div class="ctl"><button class="ib" data-a="reset" title="Restart" aria-label="Restart">↺</button>
      <button class="ib" data-a="prev" title="Previous step" aria-label="Previous step">◀</button>
      <button class="ib play" data-a="play" title="Play" aria-label="Play">▶ Play</button>
      <button class="ib" data-a="next" title="Next step" aria-label="Next step">▶|</button>
      <div class="dots">${def.steps.map((_, i) => `<button data-i="${i}" aria-label="Step ${i + 1}"></button>`).join('')}</div>
      <span class="cnt"></span></div><p class="cap" aria-live="polite"></p>`;
    const stw = host.querySelector('.stw'), sz = host.querySelector('.sz'), st = host.querySelector('.st'),
      cap = host.querySelector('.cap'), cnt = host.querySelector('.cnt'), playB = host.querySelector('.play'), dots = [...host.querySelectorAll('.dots button')];
    st.style.width = W + 'px'; st.style.height = H + 'px';
    const fit = () => {
      const w = stw.clientWidth || 600; const k = Math.max(.72, Math.min(1.3, w / W));
      st.style.transform = `scale(${k})`; sz.style.width = W * k + 'px'; sz.style.height = H * k + 'px';
    };
    const ro = new ResizeObserver(fit); ro.observe(stw); fit();
    const S = stage(st, W, H);
    let ctx = {}, cur = -1, timer = null;
    const build = () => { S.reset(); ctx = def.init(S) || {}; cur = -1; };
    const run = j => { const f = def.steps[j][1]; if (f) f(ctx, S); };
    const paint = () => {
      cap.innerHTML = J.md(def.steps[cur][0]);
      cnt.textContent = (cur + 1) + ' / ' + N;
      dots.forEach((d, i) => d.classList.toggle('on', i <= cur));
    };
    function go(i) {
      i = Math.max(0, Math.min(N - 1, i));
      if (cur < 0 || i < cur) {
        st.classList.add('noanim'); build();
        for (let j = 0; j < i; j++) run(j);
        cur = i - 1;
        void st.offsetWidth; st.classList.remove('noanim'); void st.offsetWidth;
      }
      for (let j = cur + 1; j <= i; j++) run(j);
      cur = i; paint();
    }
    const stop = () => { clearInterval(timer); timer = null; playB.textContent = cur >= N - 1 ? '↺ Replay' : '▶ Play'; };
    const play = () => {
      if (cur >= N - 1) go(0);
      playB.textContent = '❚❚ Pause';
      timer = setInterval(() => { if (cur >= N - 1) return stop(); go(cur + 1); if (cur >= N - 1) stop(); }, def.ms || 2300);
    };
    host.querySelector('.ctl').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i) { stop(); go(+b.dataset.i); return; }
      const a = b.dataset.a;
      if (a === 'play') { timer ? stop() : play(); return; }
      stop();
      if (a === 'reset') { cur = -1; go(0); } else if (a === 'prev') go(cur - 1); else if (a === 'next') go(cur + 1);
      playB.textContent = cur >= N - 1 ? '↺ Replay' : '▶ Play';
    });
    go(0);
    if (io && !J.reduced && opts.auto !== false) { host._auto = () => { if (!timer && cur === 0) play(); }; io.observe(host); }
    return { go, stop };
  };
}
