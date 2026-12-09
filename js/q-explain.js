/* q-explain.js — apply the fuller per-option explanations */
J.Q.forEach(q => { const o = (J.EXO || {})[q.id]; if (o) Object.keys(o).forEach(i => { if (q.o[i] !== undefined) q.e[i] = o[i]; }); });
