#!/usr/bin/env node
/* ============================================================
   Matematički milioner — Automatska QA provera (Stefan & Prof. dr Milutin)
   Proverava:
   1. Sintaksu svih JS modula i Service Worker-a
   2. Odsustvo spoljnih CDN-ova (100% offline PWA)
   3. A11y / ARIA i CSS standarde (Tamna + Svetla tema, .math-fraction)
   4. Svih 151 statički zadatak (pokrivenost, jedinstveni odgovori)
   5. Stres-test 1.000x svakog od 68 dinamičkih generatora
   6. Jedinične testove za MathFormat i GeometryDiagrams
   7. Validnost PWA manifesta i postojanje svih fajlova iz sw.js keša
   ============================================================ */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

let passed = 0;
function check(name, fn) {
  try {
    fn();
    passed++;
    console.log(`PASS  ${name}`);
  } catch (err) {
    console.error(`FAIL  ${name}\n  -> ${err.message}`);
    process.exitCode = 1;
  }
}

// 1. JS syntax check across all files
check('JS sintaksa svih modula i sw.js', () => {
  const jsFiles = [
    'sw.js',
    'assets/js/icons.js',
    'assets/js/math-format.js',
    'assets/js/diagrams.js',
    'assets/js/questions-static.js',
    'assets/js/questions-dynamic.js',
    'assets/js/questions-dynamic-extra.js',
    'assets/js/sound.js',
    'assets/js/scratchpad.js',
    'assets/js/game.js'
  ];
  for (const f of jsFiles) {
    execFileSync(process.execPath, ['--check', path.join(ROOT, f)], { stdio: 'pipe' });
  }
});

// 2. HTML offline & A11y check
check('index.html — 0 eksternih CDN-ova i potpuna ARIA pristupačnost', () => {
  const html = read('index.html');
  assert.ok(!/cdn\.tailwindcss\.com|unpkg\.com|jsdelivr\.net|fonts\.googleapis\.com/i.test(html), 'Pronađen eksterni CDN u index.html');
  assert.ok((html.match(/aria-label=/g) || []).length >= 10, 'Nedovoljno aria-label atributa');
  assert.ok((html.match(/aria-live=/g) || []).length >= 2, 'Nedostaje aria-live');
  assert.ok((html.match(/role="dialog"/g) || []).length >= 2, 'Nedostaje role="dialog" na modalima');
  assert.ok((html.match(/aria-modal="true"/g) || []).length >= 2, 'Nedostaje aria-modal="true"');
  assert.ok(html.includes('role="tablist"'), 'Nedostaje tablist na Pomoćnom papiru');
  assert.ok(html.includes('https://milosprofessor.github.io/'), 'Nedostaje link ka glavnom portalu');
});

// 3. CSS Standards check
check('style.css — Tamna/Svetla tema, .math-fraction i A11y', () => {
  const css = read('assets/css/style.css');
  assert.ok(css.includes(':root[data-theme="light"]'), 'Nedostaje Svetla tema');
  assert.ok(/\.math-fraction\s*\{[^}]*display:\s*inline-flex;[^}]*flex-direction:\s*column;[^}]*vertical-align:\s*middle;/s.test(css),
    '.math-fraction ne prati globalni standard (inline-flex + column + middle)');
  assert.ok(css.includes(':focus-visible'), 'Nedostaje :focus-visible');
  assert.ok(css.includes('prefers-reduced-motion'), 'Nedostaje prefers-reduced-motion');
  assert.ok(css.includes(':not(.state-selected)'), '.mil-option:hover mora isključiti :not(.state-selected) radi kontrasta');
});

// Load modules into isolated sandbox
const sandbox = { window: {}, Math, Set, Map, Array, Object, String, Number, parseInt, parseFloat, RegExp, JSON };
sandbox.window = sandbox;
for (const mod of [
  'assets/js/icons.js',
  'assets/js/math-format.js',
  'assets/js/diagrams.js',
  'assets/js/questions-static.js',
  'assets/js/questions-dynamic.js',
  'assets/js/questions-dynamic-extra.js'
]) {
  vm.runInNewContext(read(mod), sandbox, { filename: mod });
}

// 4. Static QUESTION_BANK validation
check('Statička baza zadataka (240 zadataka = 60 po razredu, tačno 4 po nivou 1–15)', () => {
  const bank = sandbox.QUESTION_BANK;
  assert.equal(bank.length, 240, `Očekivano 240 zadataka, dobijeno ${bank.length}`);
  const ids = new Set();
  for (const g of [5, 6, 7, 8]) {
    for (let d = 1; d <= 15; d++) {
      const slice = bank.filter(q => q.grade === g && q.diff === d);
      assert.equal(slice.length, 4, `Razred ${g}, nivo ${d} ima ${slice.length} statičkih zadataka (očekivano 4)`);
      const distinctTopics = new Set(slice.map(q => q.topic));
      assert.ok(distinctTopics.size >= 2, `Razred ${g}, nivo ${d} ima premalo različitih oblasti`);
    }
  }
  for (const q of bank) {
    assert.ok(!ids.has(q.id), `Dupliran ID: ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, `Pogrešan broj opcija u ${q.id}`);
    assert.equal(new Set(q.options.map(String)).size, 4, `Duplirane opcije u ${q.id}`);
    assert.ok(q.correct >= 0 && q.correct <= 3, `Pogrešan correct indeks u ${q.id}`);
    assert.ok(q.question && q.hint && q.explanation, `Prazno polje u ${q.id}`);
  }
});

// 5. Dynamic generators 1000x stress test
check('Dinamički generatori (120 generatora = 2 različite teme po nivou × 1.000 = 120.000 zadataka)', () => {
  const dyn = sandbox.DYNAMIC_GENERATORS;
  let totalGens = 0;
  for (const g of [5, 6, 7, 8]) {
    for (let lvl = 1; lvl <= 15; lvl++) {
      const entry = dyn[g] && dyn[g][lvl];
      assert.ok(entry, `Nedostaje dinamički generator za G${g} D${lvl}`);
      const gens = Array.isArray(entry) ? entry : [entry];
      assert.ok(gens.length >= 2, `G${g} D${lvl} ima samo ${gens.length} generator (očekivano >= 2)`);
      const levelTopics = new Set(gens.map(fn => fn().topic));
      assert.ok(levelTopics.size >= 2, `G${g} D${lvl} nema bar 2 različite oblasti u generatorima`);
      for (const gen of gens) {
        totalGens++;
        for (let t = 0; t < 1000; t++) {
          const q = gen();
          assert.equal(q.options.length, 4, `G${g} D${lvl}: nema 4 opcije`);
          assert.equal(new Set(q.options.map(String)).size, 4, `G${g} D${lvl}: duplirane opcije ${JSON.stringify(q.options)}`);
          assert.ok(q.correct >= 0 && q.correct <= 3, `G${g} D${lvl}: neispravan correct`);

          const all = [q.question, ...q.options, q.hint, q.explanation].join(' | ');
          assert.ok(!/NaN|Infinity|undefined|null/.test(all), `G${g} D${lvl}: NaN/undefined u "${all}"`);
          assert.ok(!/(^|[^0-9])[-−]?1x|\b0x\b/.test(all), `G${g} D${lvl}: loš koeficijent uz x u "${all}"`);
          assert.ok(!/(^|[^a-zA-Z0-9])-\d/.test(all), `G${g} D${lvl}: ASCII minus u "${all}"`);
          assert.ok(!/\b\d+\/1\b/.test(all), `G${g} D${lvl}: razlomak sa imeniocem 1 u "${all}"`);
          assert.ok(!/\b(5|6|7|8|9|10)\s+sata\b/.test(all), `G${g} D${lvl}: gramatika 'sata' u "${all}"`);
          assert.ok(!/:\s*(\d+)\s*:\s*\1\b/.test(q.question), `G${g} D${lvl}: trivijalna proporcija "${q.question}"`);
          assert.ok(!/a − b = (\d+) i a \+ b = \1\b/.test(q.question), `G${g} D${lvl}: degenerisan sistem "${q.question}"`);
          assert.ok(!/\b(2\/4|2\/6|3\/6|4\/6|2\/8|4\/8|6\/8)\b/.test(q.question), `G${g} D${lvl}: neskraćen razlomak "${q.question}"`);

          if (q.options.some(o => /^\(/.test(o))) {
            assert.ok(q.options.every(o => /^\(/.test(o)), `G${g} D${lvl}: pokvaren format tačke ${JSON.stringify(q.options)}`);
          }
          if (q.options[q.correct].includes('π')) {
            assert.ok(q.options.every(o => o.includes('π')), `G${g} D${lvl}: opcija bez π ${JSON.stringify(q.options)}`);
          }
        }
      }
    }
  }
  assert.equal(totalGens, 120, `Očekivano 120 dinamičkih generatora, dobijeno ${totalGens}`);
});

// 6. MathFormat unit tests
check('MathFormat — složeni razlomci, mešoviti brojevi i očuvanje km/h', () => {
  const { parseTokens } = sandbox.MathFormat;
  const t1 = parseTokens('Koliko iznosi 3 2/5 + 11/24?');
  assert.ok(t1.some(t => t.type === 'mixed' && t.whole === '3' && t.num === '2' && t.den === '5'), 'Ne prepoznaje mešoviti broj 3 2/5');
  assert.ok(t1.some(t => t.type === 'fraction' && t.num === '11' && t.den === '24'), 'Ne prepoznaje razlomak 11/24');
  const t2 = parseTokens('Brzina je 75 km/h.');
  assert.ok(t2.every(t => t.type === 'text'), 'Pogrešno pretvara jedinicu km/h u razlomak');
  const t3 = parseTokens('(−3/4) : (9/8)');
  assert.equal(t3.filter(t => t.type === 'fraction').length, 2, 'Ne prepoznaje oba razlomka u zagradi');
});

// 7. GeometryDiagrams check
check('GeometryDiagrams — SVG skice koriste tematske promenljive i pokrivaju geometriju', () => {
  const { buildDiagram } = sandbox.GeometryDiagrams;
  let rendered = 0;
  for (const q of sandbox.QUESTION_BANK) {
    const diag = buildDiagram(q);
    if (diag) {
      rendered++;
      assert.ok(diag.svg.startsWith('<svg ') && diag.svg.includes('</svg>'), `Neispravan SVG za ${q.id}`);
      assert.ok(diag.svg.includes('var(--svg-'), `SVG bez tematskih promenljivih za ${q.id}`);
      assert.ok(!/fill="#fff|#ffffff|white"/i.test(diag.svg), `SVG sadrži zakucanu belu pozadinu u ${q.id}`);
    }
  }
  assert.ok(rendered >= 45, `Premalo pokrivenih geometrijskih zadataka SVG skicama (${rendered})`);
  const sqDiag = buildDiagram({ topic: 'Obim kvadrata', question: 'Ako je obim kvadrata 36 cm, kolika je dužina njegove stranice?' });
  assert.ok(sqDiag && sqDiag.caption.includes('kvadrata'), 'Obim kvadrata mora prikazati 2D skicu kvadrata, ne kvadra');
  const cubDiag = buildDiagram({ topic: 'Kvadar', question: 'Kolika je zapremina kvadra čije su ivice 2 cm, 5 cm i 7 cm?' });
  assert.ok(cubDiag && cubDiag.caption.includes('kvadra'), 'Zapremina kvadra mora prikazati 3D skicu kvadra');
});

// 8. PWA manifest & Service Worker asset integrity
check('PWA manifest.webmanifest i svi fajlovi iz sw.js keša postoje na disku', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(manifest.name && manifest.icons && manifest.icons.length >= 1, 'Manifest bez ikone');
  const sw = read('sw.js');
  const assetsMatch = sw.match(/CORE_ASSETS = \[([\s\S]*?)\];/);
  assert.ok(assetsMatch, 'CORE_ASSETS nije pronađen u sw.js');
  const paths = [...assetsMatch[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  for (const p of paths) {
    if (p === './') continue;
    const clean = p.replace(/^\.\//, '').split('?')[0];
    assert.ok(fs.existsSync(path.join(ROOT, clean)), `Fajl iz sw.js ne postoji: ${clean}`);
  }
});

console.log(`\nUkupno prošlo provera: ${passed}`);
