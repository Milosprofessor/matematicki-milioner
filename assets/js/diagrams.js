/* ============================================================
   Dinamički SVG geometrijski dijagrami prilagođeni Tamnoj i Svetloj temi
   Koriste isključivo CSS promenljive (--svg-*) radi visokog kontrasta.
   ============================================================ */
(function () {
  function svgShell(inner, label) {
    return `<svg viewBox="0 0 280 155" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  function buildDiagram(q) {
    if (!q) return null;
    const topic = (q.topic || '').toLowerCase();
    const text = (q.question || '').toLowerCase();
    const combo = topic + ' ' + text;

    // 1. Talesova teorema
    if (combo.includes('talesov')) {
      return {
        caption: 'Skica: DE ∥ BC (AD : DB = AE : EC)',
        svg: svgShell(`
          <polygon points="140,18 46,136 234,136" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="93" y1="77" x2="187" y2="77" stroke="var(--svg-accent)" stroke-width="2.6"/>
          <text x="140" y="13" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">A</text>
          <text x="36" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">B</text>
          <text x="244" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">C</text>
          <text x="80" y="75" text-anchor="end" font-size="13" font-weight="800" fill="var(--svg-accent)">D</text>
          <text x="200" y="75" text-anchor="start" font-size="13" font-weight="800" fill="var(--svg-accent)">E</text>
        `, 'Ilustracija Talesove teoreme u trouglu ABC')
      };
    }

    // 2. Centralni i periferijski ugao
    if (combo.includes('periferijsk') || combo.includes('centraln')) {
      return {
        caption: 'Skica: centralni ugao α i periferijski ugao β nad istim lukom',
        svg: svgShell(`
          <circle cx="140" cy="78" r="58" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <circle cx="140" cy="78" r="3.5" fill="var(--svg-accent)"/>
          <line x1="140" y1="78" x2="96" y2="116" stroke="var(--svg-accent)" stroke-width="2.2"/>
          <line x1="140" y1="78" x2="184" y2="116" stroke="var(--svg-accent)" stroke-width="2.2"/>
          <line x1="140" y1="20" x2="96" y2="116" stroke="var(--svg-stroke)" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="140" y1="20" x2="184" y2="116" stroke="var(--svg-stroke)" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="140" y="101" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-accent)">α</text>
          <text x="140" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">β</text>
          <text x="150" y="76" font-size="11" font-weight="700" fill="var(--svg-muted)">O</text>
        `, 'Centralni i periferijski ugao u krugu')
      };
    }

    // 3. Kružni prsten
    if (combo.includes('kružni prsten') || combo.includes('kružnog prstena')) {
      return {
        caption: 'Skica: kružni prsten poluprečnika R i r',
        svg: svgShell(`
          <circle cx="140" cy="78" r="58" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <circle cx="140" cy="78" r="32" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2.2"/>
          <circle cx="140" cy="78" r="3" fill="var(--svg-text)"/>
          <line x1="140" y1="78" x2="198" y2="78" stroke="var(--svg-stroke)" stroke-width="2"/>
          <line x1="140" y1="78" x2="140" y2="46" stroke="var(--svg-accent)" stroke-width="2"/>
          <text x="172" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">R</text>
          <text x="131" y="65" text-anchor="end" font-size="12" font-weight="800" fill="var(--svg-accent)">r</text>
        `, 'Skica kružnog prstena')
      };
    }

    // 4. Kružni isečak
    if (combo.includes('isečak') || combo.includes('isečka')) {
      return {
        caption: 'Skica: kružni isečak poluprečnika r i ugla α',
        svg: svgShell(`
          <circle cx="140" cy="82" r="56" fill="none" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M 140 82 L 196 82 A 56 56 0 0 0 168 33.5 Z" fill="var(--svg-accent-fill)" stroke="var(--svg-accent)" stroke-width="2.5"/>
          <circle cx="140" cy="82" r="3" fill="var(--svg-text)"/>
          <text x="163" y="74" font-size="13" font-weight="800" fill="var(--svg-accent)">α</text>
          <text x="168" y="96" font-size="12" font-weight="800" fill="var(--svg-text)">r</text>
        `, 'Skica kružnog isečka')
      };
    }

    // 4b. Tangenta kružnice
    if (combo.includes('tangent')) {
      return {
        caption: 'Skica: tangenta kružnice je normalna na poluprečnik (r ⊥ t)',
        svg: svgShell(`
          <circle cx="96" cy="80" r="46" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <circle cx="96" cy="80" r="3" fill="var(--svg-text)"/>
          <line x1="96" y1="80" x2="119" y2="40" stroke="var(--svg-accent)" stroke-width="2.2"/>
          <line x1="119" y1="40" x2="226" y2="102" stroke="var(--svg-stroke)" stroke-width="2.5"/>
          <line x1="96" y1="80" x2="226" y2="102" stroke="var(--svg-muted)" stroke-width="1.8" stroke-dasharray="5 3"/>
          <circle cx="226" cy="102" r="3.2" fill="var(--svg-accent)"/>
          <text x="86" y="84" text-anchor="end" font-size="12" font-weight="800" fill="var(--svg-muted)">O</text>
          <text x="100" y="57" text-anchor="end" font-size="12" font-weight="800" fill="var(--svg-accent)">r</text>
          <text x="180" y="64" font-size="12" font-weight="800" fill="var(--svg-text)">t</text>
          <text x="234" y="106" font-size="12" font-weight="800" fill="var(--svg-accent)">M</text>
        `, 'Skica tangente i poluprečnika kružnice')
      };
    }

    // 4c. Uglovi na paralelnim pravama sa transverzalom
    if (combo.includes('transverzal')) {
      return {
        caption: 'Skica: paralelne prave p ∥ q presečene transverzalom',
        svg: svgShell(`
          <line x1="36" y1="50" x2="244" y2="50" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="36" y1="112" x2="244" y2="112" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="96" y1="142" x2="188" y2="16" stroke="var(--svg-accent)" stroke-width="2.4"/>
          <text x="248" y="54" font-size="12" font-weight="800" fill="var(--svg-muted)">p</text>
          <text x="248" y="116" font-size="12" font-weight="800" fill="var(--svg-muted)">q</text>
          <text x="176" y="42" font-size="13" font-weight="800" fill="var(--svg-text)">α</text>
          <text x="140" y="42" font-size="13" font-weight="800" fill="var(--svg-accent)">β</text>
        `, 'Skica paralelnih prava sa transverzalom')
      };
    }

    // 5. Kupa
    if (combo.includes('kupa') || combo.includes('kupe')) {
      return {
        caption: 'Skica prave kupe: poluprečnik r, visina H i izvodnica s',
        svg: svgShell(`
          <ellipse cx="140" cy="120" rx="58" ry="16" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <line x1="140" y1="22" x2="82" y2="120" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="140" y1="22" x2="198" y2="120" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="140" y1="22" x2="140" y2="120" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="140" y1="120" x2="198" y2="120" stroke="var(--svg-accent)" stroke-width="2"/>
          <rect x="140" y="110" width="10" height="10" fill="none" stroke="var(--svg-accent)" stroke-width="1.5"/>
          <text x="131" y="76" text-anchor="end" font-size="13" font-weight="800" fill="var(--svg-accent)">H</text>
          <text x="170" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-accent)">r</text>
          <text x="177" y="68" font-size="13" font-weight="800" fill="var(--svg-text)">s</text>
        `, 'Skica prave kupe sa visinom, poluprečnikom i izvodnicom')
      };
    }

    // 6. Valjak
    if (combo.includes('valjak') || combo.includes('valjka')) {
      return {
        caption: 'Skica pravog valjka: poluprečnik baze r i visina H',
        svg: svgShell(`
          <path d="M 88 38 L 88 118 A 52 15 0 0 0 192 118 L 192 38 Z" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <ellipse cx="140" cy="38" rx="52" ry="15" fill="var(--svg-bg)" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <ellipse cx="140" cy="118" rx="52" ry="15" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" stroke-dasharray="4 4"/>
          <line x1="140" y1="38" x2="192" y2="38" stroke="var(--svg-accent)" stroke-width="2"/>
          <circle cx="140" cy="38" r="2.8" fill="var(--svg-accent)"/>
          <text x="166" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-accent)">r</text>
          <text x="206" y="83" font-size="13" font-weight="800" fill="var(--svg-text)">H</text>
        `, 'Skica valjka sa poluprečnikom i visinom')
      };
    }

    // 7. Lopta
    if (combo.includes('lopta') || combo.includes('lopte')) {
      return {
        caption: 'Skica lopte poluprečnika r',
        svg: svgShell(`
          <circle cx="140" cy="78" r="56" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <ellipse cx="140" cy="78" rx="56" ry="17" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" stroke-dasharray="4 4"/>
          <circle cx="140" cy="78" r="3" fill="var(--svg-accent)"/>
          <line x1="140" y1="78" x2="196" y2="78" stroke="var(--svg-accent)" stroke-width="2.2"/>
          <text x="168" y="71" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-accent)">r</text>
        `, 'Skica lopte')
      };
    }

    // 8. Piramida
    if (combo.includes('piramid')) {
      return {
        caption: 'Skica pravilne četvorostrane piramide: osnovna ivica a, visina H',
        svg: svgShell(`
          <polygon points="78,118 174,118 206,96 110,96" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2"/>
          <line x1="142" y1="20" x2="78" y2="118" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <line x1="142" y1="20" x2="174" y2="118" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <line x1="142" y1="20" x2="206" y2="96" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <line x1="142" y1="20" x2="110" y2="96" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <line x1="142" y1="20" x2="142" y2="107" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="4 3"/>
          <text x="134" y="72" text-anchor="end" font-size="13" font-weight="800" fill="var(--svg-accent)">H</text>
          <text x="126" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">a</text>
        `, 'Skica pravilne četvorostrane piramide')
      };
    }

    // 9. Kocka / Kvadar / Prizma (pazi: "kvadrata" NE sme pogoditi "kvadra"!)
    const hasKvadar = /\bkvad(ar|ra|ru|rom)\b/i.test(combo);
    if (combo.includes('kocka') || combo.includes('kocke') || hasKvadar || combo.includes('prizm')) {
      const isCube = combo.includes('kock');
      return {
        caption: isCube ? 'Skica kocke ivice a' : 'Skica prizme / kvadra',
        svg: svgShell(`
          <rect x="78" y="54" width="96" height="72" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.3"/>
          <polygon points="78,54 114,28 210,28 174,54" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <polygon points="174,54 210,28 210,100 174,126" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.2"/>
          <line x1="114" y1="28" x2="114" y2="100" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
          <line x1="78" y1="126" x2="114" y2="100" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
          <line x1="114" y1="100" x2="210" y2="100" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="4 4"/>
          ${combo.includes('dijagonal') ? '<line x1="78" y1="126" x2="210" y2="28" stroke="var(--svg-accent)" stroke-width="2.4" stroke-dasharray="5 3"/><text x="148" y="88" font-size="13" font-weight="800" fill="var(--svg-accent)">D</text>' : ''}
          <text x="126" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">a</text>
          <text x="200" y="122" font-size="12" font-weight="800" fill="var(--svg-text)">${isCube ? 'a' : 'b'}</text>
          <text x="220" y="68" font-size="12" font-weight="800" fill="var(--svg-text)">${isCube ? 'a' : 'c'}</text>
        `, 'Skica kocke ili kvadra')
      };
    }

    // 10. Pitagorina teorema / Pravougli trougao
    if (combo.includes('pitagor') || combo.includes('katet') || combo.includes('hipotenuz')) {
      return {
        caption: 'Skica pravouglog trougla: katete a, b i hipotenuza c',
        svg: svgShell(`
          <polygon points="62,128 216,128 62,32" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="62" y="114" width="14" height="14" fill="none" stroke="var(--svg-accent)" stroke-width="2"/>
          <text x="48" y="85" text-anchor="end" font-size="14" font-weight="800" fill="var(--svg-text)">a</text>
          <text x="139" y="146" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-text)">b</text>
          <text x="150" y="72" font-size="14" font-weight="800" fill="var(--svg-accent)">c</text>
        `, 'Skica pravouglog trougla')
      };
    }

    // 11. Trapez
    if (combo.includes('trapez')) {
      return {
        caption: 'Skica trapeza: osnovice a, b i visina h',
        svg: svgShell(`
          <polygon points="56,124 224,124 190,38 90,38" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4" stroke-linejoin="round"/>
          <line x1="90" y1="38" x2="90" y2="124" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3"/>
          <rect x="90" y="114" width="10" height="10" fill="none" stroke="var(--svg-accent)" stroke-width="1.6"/>
          <text x="140" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">b</text>
          <text x="140" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">a</text>
          <text x="102" y="86" font-size="13" font-weight="800" fill="var(--svg-accent)">h</text>
        `, 'Skica trapeza sa osnovicama i visinom')
      };
    }

    // 12. Romb / Paralelogram
    if (combo.includes('romb') || combo.includes('paralelogram')) {
      const isRomb = combo.includes('romb');
      return {
        caption: isRomb ? 'Skica romba sa stranicom a i dijagonalama' : 'Skica paralelograma: stranica a i visina h',
        svg: svgShell(`
          <polygon points="58,122 194,122 222,38 86,38" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4" stroke-linejoin="round"/>
          ${isRomb
            ? '<line x1="58" y1="122" x2="222" y2="38" stroke="var(--svg-accent)" stroke-width="1.9" stroke-dasharray="5 3"/><line x1="86" y1="38" x2="194" y2="122" stroke="var(--svg-accent)" stroke-width="1.9" stroke-dasharray="5 3"/>'
            : '<line x1="86" y1="38" x2="86" y2="122" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3"/><text x="97" y="84" font-size="13" font-weight="800" fill="var(--svg-accent)">h</text>'
          }
          <text x="128" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">a</text>
        `, 'Skica četvorougla')
      };
    }

    // 13. Krug (obim / površina)
    if (combo.includes('krug')) {
      return {
        caption: 'Skica kruga: poluprečnik r (prečnik d = 2r)',
        svg: svgShell(`
          <circle cx="140" cy="78" r="56" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <circle cx="140" cy="78" r="3.2" fill="var(--svg-accent)"/>
          <line x1="140" y1="78" x2="196" y2="78" stroke="var(--svg-accent)" stroke-width="2.4"/>
          <text x="168" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-accent)">r</text>
          <text x="131" y="76" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-muted)">O</text>
        `, 'Skica kruga sa poluprečnikom')
      };
    }

    // 14. Kvadrat / Pravougaonik
    if (combo.includes('kvadrat') && !combo.includes('koren') && !combo.includes('binom') && !combo.includes('razlika')) {
      return {
        caption: combo.includes('dijagonal') ? 'Skica kvadrata sa stranicom a i dijagonalom d' : 'Skica kvadrata sa stranicom a',
        svg: svgShell(`
          <rect x="92" y="28" width="96" height="96" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          ${combo.includes('dijagonal') ? '<line x1="92" y1="124" x2="188" y2="28" stroke="var(--svg-accent)" stroke-width="2.3" stroke-dasharray="5 3"/><text x="148" y="84" font-size="14" font-weight="800" fill="var(--svg-accent)">d</text>' : ''}
          <text x="140" y="143" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-text)">a</text>
          <text x="79" y="80" text-anchor="end" font-size="14" font-weight="800" fill="var(--svg-text)">a</text>
        `, 'Skica kvadrata')
      };
    }

    if (combo.includes('pravougaonik')) {
      return {
        caption: 'Skica pravougaonika sa stranicama a i b',
        svg: svgShell(`
          <rect x="64" y="36" width="152" height="84" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <text x="140" y="139" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-text)">a</text>
          <text x="52" y="83" text-anchor="end" font-size="14" font-weight="800" fill="var(--svg-text)">b</text>
        `, 'Skica pravougaonika')
      };
    }

    // 15. Komplementni / Suplementni / Uporedni uglovi
    if (combo.includes('komplement')) {
      return {
        caption: 'Komplementni uglovi: α + β = 90°',
        svg: svgShell(`
          <line x1="88" y1="124" x2="210" y2="124" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="88" y1="124" x2="88" y2="24" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="88" y1="124" x2="176" y2="48" stroke="var(--svg-accent)" stroke-width="2.4"/>
          <rect x="88" y="110" width="14" height="14" fill="none" stroke="var(--svg-muted)" stroke-width="1.5"/>
          <text x="128" y="114" font-size="13" font-weight="800" fill="var(--svg-text)">α</text>
          <text x="103" y="84" font-size="13" font-weight="800" fill="var(--svg-accent)">β</text>
        `, 'Skica komplementnih uglova')
      };
    }

    if (combo.includes('suplement') || combo.includes('uporedn')) {
      return {
        caption: 'Suplementni / uporedni uglovi: α + β = 180°',
        svg: svgShell(`
          <line x1="40" y1="116" x2="240" y2="116" stroke="var(--svg-stroke)" stroke-width="2.4"/>
          <line x1="140" y1="116" x2="188" y2="34" stroke="var(--svg-accent)" stroke-width="2.4"/>
          <path d="M 110 116 A 30 30 0 0 1 155 90" fill="none" stroke="var(--svg-stroke)" stroke-width="2"/>
          <path d="M 155 90 A 30 30 0 0 1 170 116" fill="none" stroke="var(--svg-accent)" stroke-width="2"/>
          <text x="108" y="96" font-size="13" font-weight="800" fill="var(--svg-text)">α</text>
          <text x="172" y="106" font-size="13" font-weight="800" fill="var(--svg-accent)">β</text>
        `, 'Skica suplementnih uglova')
      };
    }

    // 16. Trougao (uglovi, površina, jednakokraki, jednakostranični)
    if (combo.includes('troug') && !combo.includes('sličn')) {
      const showHeight = combo.includes('površin') || combo.includes('visin');
      return {
        caption: showHeight ? 'Skica trougla: osnovica a i visina h' : 'Skica trougla: α + β + γ = 180°',
        svg: svgShell(`
          <polygon points="140,22 54,128 226,128" fill="var(--svg-fill)" stroke="var(--svg-stroke)" stroke-width="2.4" stroke-linejoin="round"/>
          ${showHeight
            ? '<line x1="140" y1="22" x2="140" y2="128" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="5 3"/><rect x="140" y="118" width="10" height="10" fill="none" stroke="var(--svg-accent)" stroke-width="1.5"/><text x="150" y="82" font-size="13" font-weight="800" fill="var(--svg-accent)">h</text><text x="140" y="145" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">a</text>'
            : '<text x="140" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-accent)">γ</text><text x="80" y="118" font-size="13" font-weight="800" fill="var(--svg-text)">α</text><text x="194" y="118" font-size="13" font-weight="800" fill="var(--svg-text)">β</text>'
          }
        `, 'Skica trougla')
      };
    }

    return null;
  }

  window.GeometryDiagrams = { buildDiagram };
})();
