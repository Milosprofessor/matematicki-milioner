/* ============================================================
   Siguran DOM formatirač matematičkih razlomaka (.math-fraction)
   Pretvara mešovite brojeve (npr. "3 2/5") i razlomke (npr. "3/4", "−2/3")
   u prave složene razlomke bez upotrebe innerHTML-a (XSS-safe).
   ============================================================ */
(function () {
  // Matches either mixed number "3 2/5" or simple fraction "3/4" (not adjacent to letters like km/h)
  const FRAC_RE = /(^|[^\p{L}\d])(?:(\d+)\s+)?(\d+)\/(\d+)(?=$|[^\p{L}\d])/gu;

  function buildFractionNode(num, den) {
    const frac = document.createElement('span');
    frac.className = 'math-fraction';
    frac.setAttribute('aria-label', `${num} kroz ${den}`);

    const nEl = document.createElement('span');
    nEl.className = 'frac-num';
    nEl.textContent = num;

    const dEl = document.createElement('span');
    dEl.className = 'frac-den';
    dEl.textContent = den;

    frac.appendChild(nEl);
    frac.appendChild(dEl);
    return frac;
  }

  function formatMathToFragment(text) {
    const frag = document.createDocumentFragment();
    const str = String(text ?? '');
    let lastIndex = 0;
    FRAC_RE.lastIndex = 0;

    let match;
    while ((match = FRAC_RE.exec(str)) !== null) {
      const [full, prefix, whole, num, den] = match;
      const start = match.index + prefix.length;

      if (start > lastIndex) {
        frag.appendChild(document.createTextNode(str.slice(lastIndex, start)));
      }

      if (whole !== undefined) {
        const mixed = document.createElement('span');
        mixed.className = 'math-mixed';
        mixed.appendChild(document.createTextNode(whole));
        mixed.appendChild(buildFractionNode(num, den));
        frag.appendChild(mixed);
      } else {
        frag.appendChild(buildFractionNode(num, den));
      }

      lastIndex = match.index + full.length;
    }

    if (lastIndex < str.length) {
      frag.appendChild(document.createTextNode(str.slice(lastIndex)));
    }
    return frag;
  }

  function renderMath(el, text) {
    if (!el) return;
    el.textContent = '';
    el.appendChild(formatMathToFragment(text));
  }

  // Pure string-level test helper for Node QA without DOM
  function parseTokens(text) {
    const tokens = [];
    const str = String(text ?? '');
    let lastIndex = 0;
    FRAC_RE.lastIndex = 0;
    let m;
    while ((m = FRAC_RE.exec(str)) !== null) {
      const [full, prefix, whole, num, den] = m;
      const start = m.index + prefix.length;
      if (start > lastIndex) tokens.push({ type: 'text', value: str.slice(lastIndex, start) });
      tokens.push({ type: whole ? 'mixed' : 'fraction', whole: whole || null, num, den });
      lastIndex = m.index + full.length;
    }
    if (lastIndex < str.length) tokens.push({ type: 'text', value: str.slice(lastIndex) });
    return tokens;
  }

  window.MathFormat = { renderMath, formatMathToFragment, parseTokens };
})();
