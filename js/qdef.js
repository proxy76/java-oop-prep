/* qdef.js — compact question format.
   J.addQ(topic, [ [conceptId, question, [[option, isCorrect(1/0), whyThisOptionIsRightOrWrong], ...], keyIdea, code?], ... ]) */
J.Q = [];
J.addQ = (t, rows) => rows.forEach((r, i) => {
  const [k, q, opts, x, c] = r;
  J.Q.push({ id: 'q-' + t + '-' + (i + 1), t, k, q, c, x, o: opts.map(o => o[0]), a: opts.map((o, j) => o[1] ? j : -1).filter(j => j >= 0), e: opts.map(o => o[2]) });
});
