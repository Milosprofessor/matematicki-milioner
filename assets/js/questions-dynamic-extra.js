/* ============================================================
   Matematički milioner — Dodatni dinamički generatori (+52)
   Obezbeđuje najmanje 2 RAZLIČITE oblasti na svakom nivou (1–15)
   u svakom razredu (5–8), ukupno 120 dinamičkih generatora.
   ============================================================ */
(function () {
  const { randInt, pickOne, gcd, fmtNum, fmtXTerm, makeOptions } = window.MathQuizUtils;

  function registerExtra(grade, level, genFn) {
    const existing = window.DYNAMIC_GENERATORS[grade][level];
    if (Array.isArray(existing)) {
      existing.push(genFn);
    } else if (typeof existing === 'function') {
      window.DYNAMIC_GENERATORS[grade][level] = [existing, genFn];
    } else {
      window.DYNAMIC_GENERATORS[grade][level] = [genFn];
    }
  }

  /* ==================== 5. RAZRED (+13) ==================== */
  registerExtra(5, 1, () => {
    const r = randInt(4, 24);
    const d = 2 * r;
    return {
      id: `dyn2_5_1_${d}`, grade: 5, diff: 1, topic: 'Kružnica',
      question: `Prečnik kruga iznosi ${d} cm. Koliki je njegov poluprečnik?`,
      ...makeOptions(`${r} cm`, [`${d * 2} cm`, `${r + 2} cm`, `${r - 2 > 0 ? r - 2 : r + 4} cm`]),
      hint: 'Poluprečnik je polovina prečnika: r = d : 2.',
      explanation: `r = ${d} : 2 = ${r} cm.`
    };
  });

  registerExtra(5, 2, () => {
    const a = randInt(2, 9), b = randInt(1, 9);
    const num = a * 1000 + b * 100 + randInt(10, 89);
    const fmt = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return {
      id: `dyn2_5_2_${num}`, grade: 5, diff: 2, topic: 'Dekadni sistem',
      question: `Koju mesnu vrednost ima cifra ${a} u broju ${fmt(num)}?`,
      ...makeOptions(fmt(a * 1000), [fmt(a * 100), fmt(a * 10), fmt(a * 10000)]),
      hint: `Cifra ${a} stoji na mestu hiljada.`,
      explanation: `Na mestu hiljada cifra ${a} ima vrednost ${a} · 1.000 = ${fmt(a * 1000)}.`
    };
  });

  registerExtra(5, 4, () => {
    const a = randInt(6, 18), b = randInt(3, 12);
    const aAdj = a === b ? a + 3 : a;
    const obim = 2 * (aAdj + b);
    return {
      id: `dyn2_5_4_${aAdj}_${b}`, grade: 5, diff: 4, topic: 'Obim pravougaonika',
      question: `Koliki je obim pravougaonika čije su stranice ${aAdj} cm i ${b} cm?`,
      ...makeOptions(`${obim} cm`, [`${aAdj + b} cm`, `${aAdj * b} cm`, `${obim + 4} cm`]),
      hint: 'Formula za obim pravougaonika je O = 2 · (a + b).',
      explanation: `O = 2 · (${aAdj} + ${b}) = 2 · ${aAdj + b} = ${obim} cm.`
    };
  });

  registerExtra(5, 5, () => {
    const ari = randInt(2, 15);
    const m2 = ari * 100;
    const fmt = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return {
      id: `dyn2_5_5_${ari}`, grade: 5, diff: 5, topic: 'Merne jedinice',
      question: `Koliko kvadratnih metara ima ${ari} ara (${ari} a)?`,
      ...makeOptions(`${fmt(m2)} m²`, [`${fmt(ari * 10)} m²`, `${fmt(ari * 1000)} m²`, `${fmt(ari * 10000)} m²`]),
      hint: 'Jedan ar iznosi tačno 100 m².',
      explanation: `1 a = 100 m², pa je ${ari} a = ${ari} · 100 = ${fmt(m2)} m².`
    };
  });

  registerExtra(5, 6, () => {
    const pairs = [
      { n: 1, d: 4, dec: '0,25', w: ['0,14', '0,4', '0,5'] },
      { n: 3, d: 4, dec: '0,75', w: ['0,34', '0,65', '0,8'] },
      { n: 1, d: 8, dec: '0,125', w: ['0,18', '0,25', '0,15'] },
      { n: 3, d: 8, dec: '0,375', w: ['0,38', '0,35', '0,625'] },
      { n: 5, d: 8, dec: '0,625', w: ['0,58', '0,65', '0,75'] },
      { n: 2, d: 5, dec: '0,4', w: ['0,25', '0,2', '0,52'] },
      { n: 3, d: 5, dec: '0,6', w: ['0,35', '0,53', '0,75'] }
    ];
    const p = pickOne(pairs);
    return {
      id: `dyn2_5_6_${p.n}_${p.d}`, grade: 5, diff: 6, topic: 'Pretvaranje razlomaka',
      question: `Koji decimalni broj je jednak razlomku ${p.n}/${p.d}?`,
      ...makeOptions(p.dec, p.w),
      hint: `Podeli brojilac ${p.n} sa imeniocem ${p.d}.`,
      explanation: `${p.n} : ${p.d} = ${p.dec}.`
    };
  });

  registerExtra(5, 8, () => {
    const pairs = [
      { a: 8, b: 12, nzs: 24, w: ['4', '36', '48'] },
      { a: 12, b: 18, nzs: 36, w: ['6', '24', '72'] },
      { a: 10, b: 15, nzs: 30, w: ['5', '45', '60'] },
      { a: 9, b: 12, nzs: 36, w: ['3', '27', '54'] },
      { a: 14, b: 21, nzs: 42, w: ['7', '28', '84'] },
      { a: 15, b: 20, nzs: 60, w: ['5', '30', '120'] }
    ];
    const p = pickOne(pairs);
    return {
      id: `dyn2_5_8_${p.a}_${p.b}`, grade: 5, diff: 8, topic: 'NZS',
      question: `Koliki je najmanji zajednički sadržalac (NZS) brojeva ${p.a} i ${p.b}?`,
      ...makeOptions(String(p.nzs), p.w),
      hint: 'Potraži najmanji prirodan broj koji je deljiv i jednim i drugim brojem.',
      explanation: `Najmanji broj deljiv i sa ${p.a} i sa ${p.b} je NZS(${p.a}, ${p.b}) = ${p.nzs}.`
    };
  });

  registerExtra(5, 9, () => {
    const d1 = randInt(15, 50), m1 = randInt(35, 55);
    const d2 = randInt(10, 40), m2 = randInt(25, 50);
    const totalM = m1 + m2;
    const deg = d1 + d2 + Math.floor(totalM / 60);
    const min = totalM % 60;
    return {
      id: `dyn2_5_9_${d1}_${m1}_${d2}_${m2}`, grade: 5, diff: 9, topic: 'Uglovi u stepenima i minutima',
      question: `Koliko iznosi zbir uglova ${d1}° ${m1}' + ${d2}° ${m2}'?`,
      ...makeOptions(`${deg}° ${min}'`, [`${deg - 1}° ${min}'`, `${deg}° ${min + 10 < 60 ? min + 10 : min - 10}'`, `${d1 + d2}° ${totalM}'`]),
      hint: "Saberi minute, pa 60' pretvori u 1°.",
      explanation: `${m1}' + ${m2}' = ${totalM}' = 1° ${min}', pa je ukupno ${d1}° + ${d2}° + 1° ${min}' = ${deg}° ${min}'.`
    };
  });

  registerExtra(5, 10, () => {
    const a = randInt(4, 13);
    const obim = 4 * a;
    const area = a * a;
    return {
      id: `dyn2_5_10_${a}`, grade: 5, diff: 10, topic: 'Površina kvadrata',
      question: `Kolika je površina kvadrata čiji je obim ${obim} cm?`,
      ...makeOptions(`${area} cm²`, [`${obim} cm²`, `${a * 2} cm²`, `${area + a} cm²`]),
      hint: `Prvo iz obima odredi stranicu a = ${obim} : 4, pa izračunaj P = a · a.`,
      explanation: `a = ${obim} : 4 = ${a} cm, pa je P = ${a} · ${a} = ${area} cm².`
    };
  });

  registerExtra(5, 11, () => {
    const start = randInt(1, 5);
    const a = [start, start + 2, start + 4, start + 6];
    const b = [start + 4, start + 6, start + 8, start + 10];
    return {
      id: `dyn2_5_11_${start}`, grade: 5, diff: 11, topic: 'Skupovi — Unija',
      question: `Ako je A = {${a.join(', ')}} i B = {${b.join(', ')}}, koliko elemenata ima unija A ∪ B?`,
      ...makeOptions('6', ['4', '5', '8']),
      hint: 'Zajedničke elemente u uniji brojimo samo jednom.',
      explanation: `A ∪ B = {${[...a, b[2], b[3]].join(', ')}}, što čini ukupno 6 elemenata.`
    };
  });

  registerExtra(5, 12, () => {
    const a = randInt(5, 12);
    const area = a * a;
    const obim = 4 * a;
    return {
      id: `dyn2_5_12_${a}`, grade: 5, diff: 12, topic: 'Površina i obim kvadrata',
      question: `Površina kvadrata je ${area} cm². Koliki je njegov obim?`,
      ...makeOptions(`${obim} cm`, [`${a} cm`, `${2 * a} cm`, `${obim + 4} cm`]),
      hint: `Iz a · a = ${area} odredi stranicu a, pa pomnoži sa 4.`,
      explanation: `Stranica je a = ${a} cm (jer je ${a} · ${a} = ${area}), pa je O = 4 · ${a} = ${obim} cm.`
    };
  });

  registerExtra(5, 13, () => {
    const whole = randInt(2, 6);
    const den = pickOne([3, 4, 5, 7, 8]);
    let num = randInt(1, den - 1);
    while (gcd(num, den) > 1) num = randInt(1, den - 1);
    const imp = whole * den + num;
    return {
      id: `dyn2_5_13_${whole}_${num}_${den}`, grade: 5, diff: 13, topic: 'Mešoviti brojevi i razlomci',
      question: `Koji nepravi razlomak je jednak mešovitom broju ${whole} ${num}/${den}?`,
      ...makeOptions(`${imp}/${den}`, [`${whole * num + den}/${den}`, `${imp - 1}/${den}`, `${imp + 2}/${den}`]),
      hint: `Pomnoži ceo deo (${whole}) sa imeniocem (${den}) i dodaj brojilac (${num}).`,
      explanation: `${whole} ${num}/${den} = (${whole} · ${den} + ${num}) / ${den} = ${imp}/${den}.`
    };
  });

  registerExtra(5, 14, () => {
    const b = randInt(4, 11);
    const diff = pickOne([2, 4, 6]);
    const a = b + diff;
    const obim = 2 * (a + b);
    const area = a * b;
    return {
      id: `dyn2_5_14_${a}_${b}`, grade: 5, diff: 14, topic: 'Obim i površina pravougaonika',
      question: `Pravougaonik ima obim ${obim} cm, a jedna stranica je za ${diff} cm duža od druge. Kolika je njegova površina?`,
      ...makeOptions(`${area} cm²`, [`${area + 10} cm²`, `${(a + b) * 2} cm²`, `${a * a} cm²`]),
      hint: `Poluobim je a + b = ${a + b} cm, a razlika a − b = ${diff} cm.`,
      explanation: `a = ${a} cm i b = ${b} cm, pa je P = ${a} · ${b} = ${area} cm².`
    };
  });

  registerExtra(5, 15, () => {
    const small = randInt(12, 34);
    const diff = pickOne([6, 8, 10, 12, 14]);
    const big = small + diff;
    const sum = big + small;
    return {
      id: `dyn2_5_15_${big}_${small}`, grade: 5, diff: 15, topic: 'Zbir i razlika dva broja',
      question: `Zbir dva broja je ${sum}, a njihova razlika je ${diff}. Koji je veći od ta dva broja?`,
      ...makeOptions(String(big), [String(small), String(big - 2), String(big + 4)]),
      hint: `Veći broj dobijaš kao (${sum} + ${diff}) : 2.`,
      explanation: `Veći broj je (${sum} + ${diff}) : 2 = ${sum + diff} : 2 = ${big} (manji je ${small}).`
    };
  });

  /* ==================== 6. RAZRED (+13) ==================== */
  registerExtra(6, 1, () => {
    const quads = [
      { x: randInt(1, 7), y: randInt(1, 7), q: 'U I kvadrantu' },
      { x: -randInt(1, 7), y: randInt(1, 7), q: 'U II kvadrantu' },
      { x: -randInt(1, 7), y: -randInt(1, 7), q: 'U III kvadrantu' },
      { x: randInt(1, 7), y: -randInt(1, 7), q: 'U IV kvadrantu' }
    ];
    const p = pickOne(quads);
    const others = ['U I kvadrantu', 'U II kvadrantu', 'U III kvadrantu', 'U IV kvadrantu'].filter(o => o !== p.q);
    return {
      id: `dyn2_6_1_${p.x}_${p.y}`, grade: 6, diff: 1, topic: 'Koordinatni sistem',
      question: `U kom kvadrantu se nalazi tačka A(${fmtNum(p.x)}, ${fmtNum(p.y)})?`,
      ...makeOptions(p.q, others),
      hint: 'Proveri znake x-koordinate (levo/desno) i y-koordinate (gore/dole).',
      explanation: `Za x = ${fmtNum(p.x)} i y = ${fmtNum(p.y)} tačka leži ${p.q.toLowerCase()}.`
    };
  });

  registerExtra(6, 2, () => {
    const b = -randInt(3, 9), q = randInt(3, 11);
    const a = Math.abs(b) * q;
    const ans = -q;
    return {
      id: `dyn2_6_2_${a}_${b}`, grade: 6, diff: 2, topic: 'Deljenje celih brojeva',
      question: `Koliko iznosi ${a} : (${fmtNum(b)})?`,
      ...makeOptions(fmtNum(ans), [String(q), fmtNum(ans - 2), fmtNum(a + b)]),
      hint: 'Količnik pozitivnog i negativnog broja je negativan.',
      explanation: `${a} : ${Math.abs(b)} = ${q}, a zbog različitih znakova rezultat je ${fmtNum(ans)}.`
    };
  });

  registerExtra(6, 3, () => {
    const a = randInt(32, 74), b = randInt(35, 76);
    const ext = a + b;
    return {
      id: `dyn2_6_3_${a}_${b}`, grade: 6, diff: 3, topic: 'Spoljašnji ugao trougla',
      question: `Dva unutrašnja ugla trougla iznose ${a}° i ${b}°. Koliki je spoljašnji ugao pri trećem temenu?`,
      ...makeOptions(`${ext}°`, [`${180 - ext}°`, `${ext + 10}°`, `${ext - 10}°`]),
      hint: 'Spoljašnji ugao trougla jednak je zbiru dva nesusedna unutrašnja ugla.',
      explanation: `Spoljašnji ugao je ${a}° + ${b}° = ${ext}°.`
    };
  });

  registerExtra(6, 5, () => {
    const x = randInt(2, 8), y = -randInt(2, 8);
    return {
      id: `dyn2_6_5_${x}_${y}`, grade: 6, diff: 5, topic: 'Simetrija u koordinatnom sistemu',
      question: `Koje su koordinate tačke simetrične tački A(${x}, ${fmtNum(y)}) u odnosu na x-osu?`,
      ...makeOptions(`(${x}, ${Math.abs(y)})`, [`(−${x}, ${fmtNum(y)})`, `(−${x}, ${Math.abs(y)})`, `(${fmtNum(y)}, ${x})`]),
      hint: 'Pri simetriji u odnosu na x-osu, x ostaje isti, a y menja znak.',
      explanation: `Slika tačke (${x}, ${fmtNum(y)}) u odnosu na x-osu je (${x}, ${Math.abs(y)}).`
    };
  });

  registerExtra(6, 6, () => {
    const acute = randInt(36, 82);
    const obtuse = 180 - acute;
    return {
      id: `dyn2_6_6_${acute}`, grade: 6, diff: 6, topic: 'Uglovi na transverzali',
      question: `Dve paralelne prave presečene su transverzalom. Ako je jedan oštar ugao ${acute}°, koliki je tupi ugao u tom preseku?`,
      ...makeOptions(`${obtuse}°`, [`${acute}°`, `${obtuse - 10}°`, `${obtuse + 10}°`]),
      hint: 'Oštar i tupi ugao na transverzali su suplementni (zbir im je 180°).',
      explanation: `180° − ${acute}° = ${obtuse}°.`
    };
  });

  registerExtra(6, 7, () => {
    const m = randInt(5, 19);
    const a = 2 * m;
    return {
      id: `dyn2_6_7_${a}`, grade: 6, diff: 7, topic: 'Srednja linija trougla',
      question: `Stranica trougla iznosi ${a} cm. Kolika je dužina srednje linije trougla koja joj je paralelna?`,
      ...makeOptions(`${m} cm`, [`${a * 2} cm`, `${m + 3} cm`, `${m - 2 > 0 ? m - 2 : m + 5} cm`]),
      hint: 'Srednja linija trougla jednaka je polovini stranice kojoj je paralelna.',
      explanation: `m = ${a} : 2 = ${m} cm.`
    };
  });

  registerExtra(6, 9, () => {
    const ratios = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];
    const [r1, r2] = pickOne(ratios);
    const k = randInt(4, 11);
    const total = (r1 + r2) * k;
    const shorter = r1 * k;
    return {
      id: `dyn2_6_9_${r1}_${r2}_${k}`, grade: 6, diff: 9, topic: 'Razmera',
      question: `Dužina od ${total} cm podeljena je u razmeri ${r1} : ${r2}. Kolika je dužina kraćeg dela?`,
      ...makeOptions(`${shorter} cm`, [`${r2 * k} cm`, `${shorter + k} cm`, `${shorter - 2 > 0 ? shorter - 2 : shorter + 4} cm`]),
      hint: `Saberi delove (${r1 + r2}) i podeli ${total} cm tim zbirom da dobiješ jedan deo.`,
      explanation: `${r1 + r2}k = ${total} ⇒ k = ${k} cm. Kraći deo je ${r1} · ${k} = ${shorter} cm.`
    };
  });

  registerExtra(6, 10, () => {
    const k = randInt(4, 12);
    const total = 3 * k;
    const longer = 2 * k;
    return {
      id: `dyn2_6_10_${total}`, grade: 6, diff: 10, topic: 'Težište trougla',
      question: `Težišna duž trougla ima dužinu ${total} cm. Koliko je udaljenost težišta od temena iz kog je povučena ta duž?`,
      ...makeOptions(`${longer} cm`, [`${k} cm`, `${Math.round(total / 2)} cm`, `${longer + 2} cm`]),
      hint: 'Težište deli težišnu duž u odnosu 2 : 1 računajući od temena.',
      explanation: `2k + k = ${total} ⇒ k = ${k} cm, pa je veći deo (od temena) 2 · ${k} = ${longer} cm.`
    };
  });

  registerExtra(6, 11, () => {
    const a = randInt(7, 16), h = randInt(4, 11);
    const p = a * h;
    return {
      id: `dyn2_6_11_${a}_${h}`, grade: 6, diff: 11, topic: 'Površina paralelograma',
      question: `Kolika je površina paralelograma čija je stranica ${a} cm, a odgovarajuća visina ${h} cm?`,
      ...makeOptions(`${p} cm²`, [`${2 * (a + h)} cm²`, `${Math.round(p / 2)} cm²`, `${p + a} cm²`]),
      hint: 'Površina paralelograma je proizvod stranice i odgovarajuće visine: P = a · h.',
      explanation: `P = ${a} · ${h} = ${p} cm².`
    };
  });

  registerExtra(6, 12, () => {
    const rate = pickOne([80, 120, 150, 200]);
    const t1 = pickOne([2, 3]);
    const t2 = t1 + pickOne([2, 3]);
    const v1 = rate * t1, v2 = rate * t2;
    return {
      id: `dyn2_6_12_${rate}_${t1}_${t2}`, grade: 6, diff: 12, topic: 'Direktna proporcionalnost',
      question: `Pumpa za ${t1} sata napuni ${v1} litara vode. Koliko litara će napuniti za ${t2} sati istim tempom?`,
      ...makeOptions(`${v2} L`, [`${v2 - rate} L`, `${v2 + rate} L`, `${v1 + rate} L`]),
      hint: `Prvo odredi koliko napuni za 1 sat (${v1} : ${t1}), pa pomnoži sa ${t2}.`,
      explanation: `Za 1 sat napuni ${rate} L, pa za ${t2} sati napuni ${rate} · ${t2} = ${v2} L.`
    };
  });

  registerExtra(6, 13, () => {
    const d1 = randInt(4, 10) * 2;
    let d2 = randInt(5, 15);
    if (d2 === d1) d2 += 2;
    const area = (d1 * d2) / 2;
    return {
      id: `dyn2_6_13_${d1}_${d2}`, grade: 6, diff: 13, topic: 'Površina romba — Obrnuti zadatak',
      question: `Površina romba je ${area} cm², a jedna njegova dijagonala iznosi ${d1} cm. Kolika je druga dijagonala?`,
      ...makeOptions(`${d2} cm`, [`${Math.round(area / d1)} cm`, `${d2 + 2} cm`, `${d2 - 2 > 0 ? d2 - 2 : d2 + 4} cm`]),
      hint: `Uvrsti u P = (d₁ · d₂) / 2, pa je d₂ = (2 · ${area}) : ${d1}.`,
      explanation: `d₂ = (2 · ${area}) : ${d1} = ${2 * area} : ${d1} = ${d2} cm.`
    };
  });

  registerExtra(6, 14, () => {
    const b = randInt(3, 9) * 2;
    const cx = randInt(1, b - 1);
    const h = randInt(3, 9);
    const area = (b * h) / 2;
    return {
      id: `dyn2_6_14_${b}_${h}`, grade: 6, diff: 14, topic: 'Koordinatni sistem — Površina',
      question: `Kolika je površina trougla sa temenima A(0, 0), B(${b}, 0) i C(${cx}, ${h})?`,
      ...makeOptions(String(area), [String(b * h), String(area + 4), String(b + h)]),
      hint: `Osnovica AB ima dužinu ${b}, a visina trougla je y-koordinata tačke C (${h}).`,
      explanation: `P = (${b} · ${h}) / 2 = ${area}.`
    };
  });

  registerExtra(6, 15, () => {
    const d1 = randInt(4, 10) * 2, d2 = randInt(5, 13);
    const area = (d1 * d2) / 2;
    return {
      id: `dyn2_6_15_${d1}_${d2}`, grade: 6, diff: 15, topic: 'Površina romba',
      question: `Kolika je površina romba čije su dijagonale ${d1} cm i ${d2} cm?`,
      ...makeOptions(`${area} cm²`, [`${d1 * d2} cm²`, `${2 * (d1 + d2)} cm²`, `${area + 10} cm²`]),
      hint: 'Formula za površinu romba preko dijagonala je P = (d₁ · d₂) / 2.',
      explanation: `P = (${d1} · ${d2}) / 2 = ${area} cm².`
    };
  });

  /* ==================== 7. RAZRED (+13) ==================== */
  registerExtra(7, 1, () => {
    const base = randInt(3, 12), exp = pickOne([2, 3]);
    const b2 = randInt(2, 5);
    const ans = 1 + Math.pow(b2, exp);
    return {
      id: `dyn2_7_1_${base}_${b2}_${exp}`, grade: 7, diff: 1, topic: 'Stepeni',
      question: `Koliko iznosi ${base}⁰ + ${b2}${exp === 2 ? '²' : '³'}?`,
      ...makeOptions(String(ans), [String(ans - 1), String(base + Math.pow(b2, exp)), String(1 + b2 * exp)]),
      hint: 'Svaki broj različit od nule na nulti stepen jednak je 1.',
      explanation: `${base}⁰ = 1 i ${b2}${exp === 2 ? '²' : '³'} = ${Math.pow(b2, exp)}, pa je zbir ${ans}.`
    };
  });

  registerExtra(7, 2, () => {
    const lo = randInt(3, 11), spread = randInt(12, 26);
    const hi = lo + spread;
    const mid1 = lo + 4, mid2 = lo + 8, mid3 = hi - 3;
    return {
      id: `dyn2_7_2_${lo}_${hi}`, grade: 7, diff: 2, topic: 'Statistika — Opseg',
      question: `Koliki je opseg (razlika najveće i najmanje vrednosti) skupa podataka: ${mid1}, ${hi}, ${lo}, ${mid3}, ${mid2}?`,
      ...makeOptions(String(spread), [String(hi), String(spread - 3), String(spread + 4)]),
      hint: 'Opseg je razlika najvećeg i najmanjeg broja u skupu podataka.',
      explanation: `Najveći broj je ${hi}, najmanji ${lo}, pa je opseg ${hi} − ${lo} = ${spread}.`
    };
  });

  registerExtra(7, 3, () => {
    const c = pickOne([2, 3, 4, 5]);
    const a = pickOne([2, 3]), b = pickOne([3, 5, 7]);
    const bAdj = b === a ? b + 2 : b;
    return {
      id: `dyn2_7_3_${c}_${a}_${bAdj}`, grade: 7, diff: 3, topic: 'Rastavljanje na činioce',
      question: `Izvlačenjem zajedničkog činioca rastavi izraz: ${c * a}x² − ${c * bAdj}x.`,
      ...makeOptions(
        `${c}x(${a}x − ${bAdj})`,
        [`${c}(${a}x² − ${bAdj})`, `${c}x(${a}x + ${bAdj})`, `${c * a}x(x − ${bAdj})`]
      ),
      hint: `Izvuci zajednički činilac ${c}x ispred zagrade.`,
      explanation: `${c * a}x² − ${c * bAdj}x = ${c}x(${a}x − ${bAdj}).`
    };
  });

  registerExtra(7, 4, () => {
    const m = randInt(6, 18);
    const arr = [m + 5, m - 4, m, m + 2, m - 2];
    return {
      id: `dyn2_7_4_${m}`, grade: 7, diff: 4, topic: 'Statistika — Medijana',
      question: `Dat je niz brojeva: ${arr.join(', ')}. Kolika je medijana ovog niza?`,
      ...makeOptions(String(m), [String(m - 2), String(m + 2), String(m + 5)]),
      hint: 'Poređaj brojeve od najmanjeg ka najvećem i uzmi srednji (treći) broj.',
      explanation: `U uređenom nizu ${m - 4}, ${m - 2}, ${m}, ${m + 2}, ${m + 5} srednji član je ${m}.`
    };
  });

  registerExtra(7, 5, () => {
    const a = randInt(4, 9), b = randInt(1, a - 2);
    const mid = a - b, prod = a * b;
    return {
      id: `dyn2_7_5_${a}_${b}`, grade: 7, diff: 5, topic: 'Množenje polinoma',
      question: `Pomnoži binome: (x + ${a})(x − ${b}).`,
      ...makeOptions(
        `x² + ${fmtXTerm(mid)} − ${prod}`,
        [`x² − ${prod}`, `x² − ${fmtXTerm(mid)} − ${prod}`, `x² + ${fmtXTerm(a + b)} − ${prod}`]
      ),
      hint: 'Pomnoži svaki član prvog binoma svakim članom drugog, pa sredi članove uz x.',
      explanation: `x² − ${fmtXTerm(b)} + ${a}x − ${prod} = x² + ${fmtXTerm(mid)} − ${prod}.`
    };
  });

  registerExtra(7, 7, () => {
    const h1 = pickOne([2, 3]), s1 = pickOne([1, 2]);
    const s1Adj = s1 === h1 ? 1 : s1;
    const k = randInt(3, 7);
    const s2 = s1Adj * k, h2 = h1 * k;
    return {
      id: `dyn2_7_7_${h1}_${s1Adj}_${k}`, grade: 7, diff: 7, topic: 'Sličnost — Primena',
      question: `Štap visok ${h1} m baca senku od ${s1Adj} m. Kolika je visina drveta čija je senka u istom trenutku ${s2} m?`,
      ...makeOptions(`${h2} m`, [`${h2 + 2} m`, `${h2 - 2} m`, `${s2 + h1} m`]),
      hint: `Postavi proporciju: h : ${s2} = ${h1} : ${s1Adj}.`,
      explanation: `Senka drveta je ${k} puta duža, pa je i visina ${k} · ${h1} = ${h2} m.`
    };
  });

  registerExtra(7, 8, () => {
    const n = pickOne([6, 8, 9, 10, 12, 15, 18]);
    const ext = 360 / n;
    return {
      id: `dyn2_7_8_${n}`, grade: 7, diff: 8, topic: 'Mnogougao — Spoljašnji ugao',
      question: `Koliki je jedan spoljašnji ugao pravilnog ${n}-ougla?`,
      ...makeOptions(`${ext}°`, [`${180 - ext}°`, `${ext + 10}°`, `${ext * 2}°`]),
      hint: 'Podeli zbir spoljašnjih uglova (360°) brojem stranica.',
      explanation: `β = 360° : ${n} = ${ext}°.`
    };
  });

  registerExtra(7, 9, () => {
    const m = randInt(2, 4), n = randInt(3, 5);
    const p = randInt(2, m * n - 2);
    const ans = m * n - p;
    const sup = v => String(v).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
    return {
      id: `dyn2_7_9_${m}_${n}_${p}`, grade: 7, diff: 9, topic: 'Stepeni',
      question: `Pojednostavi izraz: (a${sup(m)})${sup(n)} : a${sup(p)}.`,
      ...makeOptions(`a${sup(ans)}`, [`a${sup(m + n - p > 0 ? m + n - p : ans + 2)}`, `a${sup(m * n + p)}`, `a${sup(ans + 3)}`]),
      hint: 'Pri stepenovanju stepena izložioci se množe, a pri deljenju oduzimaju.',
      explanation: `(a${sup(m)})${sup(n)} : a${sup(p)} = a${sup(m * n)} : a${sup(p)} = a${sup(ans)}.`
    };
  });

  registerExtra(7, 11, () => {
    const r = randInt(4, 12);
    const area = r * r;
    const circ = 2 * r;
    return {
      id: `dyn2_7_11_${r}`, grade: 7, diff: 11, topic: 'Krug — Obrnuti zadatak',
      question: `Površina kruga iznosi ${area}π cm². Koliki je njegov obim?`,
      ...makeOptions(`${circ}π cm`, [`${r}π cm`, `${area}π cm`, `${circ + 4}π cm`]),
      hint: `Iz r²π = ${area}π odredi r, pa izračunaj O = 2rπ.`,
      explanation: `r = √${area} = ${r} cm, pa je obim O = 2 · ${r} · π = ${circ}π cm.`
    };
  });

  registerExtra(7, 12, () => {
    const r = randInt(2, 6), R = r + randInt(2, 5);
    const area = R * R - r * r;
    return {
      id: `dyn2_7_12_${R}_${r}`, grade: 7, diff: 12, topic: 'Kružni prsten',
      question: `Kolika je površina kružnog prstena ako su poluprečnici krugova R = ${R} cm i r = ${r} cm?`,
      ...makeOptions(`${area}π cm²`, [`${(R - r) * (R - r)}π cm²`, `${R * R + r * r}π cm²`, `${R - r}π cm²`]),
      hint: 'Površina kružnog prstena je P = (R² − r²)π.',
      explanation: `P = (${R}² − ${r}²)π = (${R * R} − ${r * r})π = ${area}π cm².`
    };
  });

  registerExtra(7, 13, () => {
    const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
    const [h1, h2, a] = pickOne(triples);
    const d1 = 2 * h1, d2 = 2 * h2, obim = 4 * a;
    return {
      id: `dyn2_7_13_${d1}_${d2}`, grade: 7, diff: 13, topic: 'Pitagora — Romb',
      question: `Dijagonale romba su ${d1} cm i ${d2} cm. Koliki je obim tog romba?`,
      ...makeOptions(`${obim} cm`, [`${d1 + d2} cm`, `${2 * a} cm`, `${obim + 8} cm`]),
      hint: `Polovine dijagonala (${h1} cm i ${h2} cm) grade pravougli trougao sa stranicom romba.`,
      explanation: `a = √(${h1}² + ${h2}²) = ${a} cm, pa je O = 4 · ${a} = ${obim} cm.`
    };
  });

  registerExtra(7, 14, () => {
    const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
    const [x, h, c] = pickOne(triples);
    const b = randInt(6, 14);
    const a = b + 2 * x;
    return {
      id: `dyn2_7_14_${a}_${b}_${c}`, grade: 7, diff: 14, topic: 'Jednakokraki trapez — Pitagora',
      question: `Osnovice jednakokrakog trapeza su ${a} cm i ${b} cm, a krak iznosi ${c} cm. Kolika je visina trapeza?`,
      ...makeOptions(`${h} cm`, [`${x} cm`, `${c - x === h ? h + 2 : c - x} cm`, `${h + 3} cm`]),
      hint: `Prvo izračunaj odsečak x = (${a} − ${b}) / 2, pa Pitagorom visinu h = √(${c}² − x²).`,
      explanation: `x = (${a} − ${b}) / 2 = ${x} cm ⇒ h = √(${c}² − ${x}²) = ${h} cm.`
    };
  });

  registerExtra(7, 15, () => {
    const r = pickOne([4, 6, 8, 10, 12]);
    const obim = 2 * r;
    const area = (r * r) / 4;
    return {
      id: `dyn2_7_15_${r}`, grade: 7, diff: 15, topic: 'Kružni isečak — Mala matura',
      question: `Obim kruga je ${obim}π cm. Kolika je površina kružnog isečka tog kruga za centralni ugao od 90°?`,
      ...makeOptions(`${area}π cm²`, [`${r * r}π cm²`, `${area * 2}π cm²`, `${obim === area ? area + 4 : obim}π cm²`]),
      hint: `Iz 2rπ = ${obim}π nađi r, a ugao 90° predstavlja 1/4 kruga.`,
      explanation: `r = ${r} cm ⇒ P(kruga) = ${r * r}π cm² ⇒ P(isečka) = ${r * r}π : 4 = ${area}π cm².`
    };
  });

  /* ==================== 8. RAZRED (+13) ==================== */
  registerExtra(8, 1, () => {
    const k = randInt(2, 5), n = randInt(2, 9), x = -randInt(1, 4);
    const y = k * x + n;
    return {
      id: `dyn2_8_1_${k}_${n}_${x}`, grade: 8, diff: 1, topic: 'Vrednost linearne funkcije',
      question: `Za funkciju y = ${k}x + ${n}, kolika je vrednost y kada je x = ${fmtNum(x)}?`,
      ...makeOptions(fmtNum(y), [fmtNum(k * Math.abs(x) + n), fmtNum(y + 4), fmtNum(y - 3)]),
      hint: `Uvrsti x = ${fmtNum(x)} u formulu y = ${k} · (${fmtNum(x)}) + ${n}.`,
      explanation: `y = ${k} · (${fmtNum(x)}) + ${n} = ${fmtNum(k * x)} + ${n} = ${fmtNum(y)}.`
    };
  });

  registerExtra(8, 2, () => {
    const a = randInt(2, 5), b = randInt(3, 6), c = randInt(4, 8);
    const v = a * b * c;
    return {
      id: `dyn2_8_2_${a}_${b}_${c}`, grade: 8, diff: 2, topic: 'Zapremina kvadra',
      question: `Kolika je zapremina kvadra čije su ivice ${a} cm, ${b} cm i ${c} cm?`,
      ...makeOptions(`${v} cm³`, [`${2 * (a * b + b * c + a * c)} cm³`, `${a * b} cm³`, `${v + a * b} cm³`]),
      hint: 'Zapremina kvadra je proizvod sve tri ivice: V = a · b · c.',
      explanation: `V = ${a} · ${b} · ${c} = ${v} cm³.`
    };
  });

  registerExtra(8, 3, () => {
    const k = pickOne([-4, -3, -2, 2, 3, 4]);
    let n = randInt(2, 9);
    while (n === Math.abs(k)) n = randInt(2, 9);
    return {
      id: `dyn2_8_3_${k}_${n}`, grade: 8, diff: 3, topic: 'Presek sa y-osom',
      question: `U kojoj tački prava y = ${fmtNum(k)}x + ${n} seče y-osu?`,
      ...makeOptions(`(0, ${n})`, [`(${n}, 0)`, `(0, ${fmtNum(k)})`, `(0, −${n})`]),
      hint: 'Na y-osi uvek važi x = 0.',
      explanation: `Za x = 0 dobijamo y = ${n}, pa je tačka preseka (0, ${n}).`
    };
  });

  registerExtra(8, 4, () => {
    const sets = [
      { r: 3, b: 4, g: 5, ans: '1/4', w: ['1/3', '3/9', '5/12'] },
      { r: 4, b: 5, g: 3, ans: '1/3', w: ['1/4', '5/12', '1/2'] },
      { r: 5, b: 3, g: 2, ans: '1/2', w: ['1/3', '3/10', '2/5'] },
      { r: 6, b: 4, g: 5, ans: '2/5', w: ['1/3', '3/5', '4/15'] }
    ];
    const s = pickOne(sets);
    const tot = s.r + s.b + s.g;
    return {
      id: `dyn2_8_4_${s.r}_${s.b}_${s.g}`, grade: 8, diff: 4, topic: 'Verovatnoća',
      question: `U kutiji su ${s.r} crvene, ${s.b} plave i ${s.g} zelene kuglice. Kolika je verovatnoća da izvučena kuglica bude crvena?`,
      ...makeOptions(s.ans, s.w),
      hint: `Podeli broj crvenih (${s.r}) ukupnim brojem kuglica (${tot}) i skrati razlomak.`,
      explanation: `P = ${s.r}/${tot} = ${s.ans}.`
    };
  });

  registerExtra(8, 5, () => {
    const a = randInt(3, 9), h = randInt(5, 12);
    const m = 3 * a * h;
    return {
      id: `dyn2_8_5_${a}_${h}`, grade: 8, diff: 5, topic: 'Pravilna trostrana prizma',
      question: `Kolika je površina omotača pravilne trostrane prizme osnovne ivice ${a} cm i visine ${h} cm?`,
      ...makeOptions(`${m} cm²`, [`${a * h} cm²`, `${2 * a * h} cm²`, `${6 * a * h} cm²`]),
      hint: 'Omotač čine 3 podudarna pravougaonika: M = 3 · a · H.',
      explanation: `M = 3 · ${a} · ${h} = ${m} cm².`
    };
  });

  registerExtra(8, 7, () => {
    const k = randInt(2, 4);
    return {
      id: `dyn2_8_7_${k}`, grade: 8, diff: 7, topic: 'Sličnost tela',
      question: `Dve lopte su slične sa koeficijentom sličnosti k = ${k}. U kom odnosu su njihove zapremine?`,
      ...makeOptions(`${k * k * k} : 1`, [`${k} : 1`, `${k * k} : 1`, `${3 * k} : 1`]),
      hint: 'Odnos zapremina sličnih tela jednak je trećem stepenu koeficijenta sličnosti (k³).',
      explanation: `V₁ : V₂ = k³ = ${k}³ = ${k * k * k} : 1.`
    };
  });

  registerExtra(8, 8, () => {
    const vCone = randInt(5, 20) * 5;
    const vCyl = vCone * 3;
    return {
      id: `dyn2_8_8_${vCyl}`, grade: 8, diff: 8, topic: 'Obrtna tela — Valjak i kupa',
      question: `Valjak i kupa imaju jednake osnove i jednake visine. Ako je zapremina valjka ${vCyl} cm³, kolika je zapremina kupe?`,
      ...makeOptions(`${vCone} cm³`, [`${Math.round(vCyl / 2)} cm³`, `${vCyl * 3} cm³`, `${vCone + 10} cm³`]),
      hint: 'Zapremina kupe jednaka je jednoj trećini zapremine valjka iste baze i visine.',
      explanation: `V(kupe) = ${vCyl} : 3 = ${vCone} cm³.`
    };
  });

  registerExtra(8, 9, () => {
    const x0 = randInt(2, 6), k = randInt(2, 4);
    const n = k * x0;
    const area = (x0 * n) / 2;
    return {
      id: `dyn2_8_9_${k}_${x0}`, grade: 8, diff: 9, topic: 'Linearna funkcija — Mala matura',
      question: `Kolika je površina trougla koji grafik funkcije y = −${k}x + ${n} zaklapa sa koordinatnim osama?`,
      ...makeOptions(String(area), [String(x0 * n), String(x0 + n), String(area + k)]),
      hint: `Nađi preseke sa osama: (${x0}, 0) i (0, ${n}), pa primeni P = (a · b) / 2.`,
      explanation: `Katete su ${x0} i ${n}, pa je P = (${x0} · ${n}) / 2 = ${area}.`
    };
  });

  registerExtra(8, 11, () => {
    const r = randInt(2, 6), h = randInt(4, 9);
    const m = 2 * r * h;
    const v = r * r * h;
    const w1 = m === v ? v + 10 : m;
    return {
      id: `dyn2_8_11_${r}_${h}`, grade: 8, diff: 11, topic: 'Valjak — Obrnuti zadatak',
      question: `Površina omotača valjka je ${m}π cm², a njegova visina ${h} cm. Kolika je zapremina tog valjka?`,
      ...makeOptions(`${v}π cm³`, [`${w1}π cm³`, `${v * 2}π cm³`, `${r * h}π cm³`]),
      hint: `Iz M = 2rπH = ${m}π odredi r, pa izračunaj V = r²πH.`,
      explanation: `r = ${m} : (2 · ${h}) = ${r} cm ⇒ V = ${r}² · π · ${h} = ${v}π cm³.`
    };
  });

  registerExtra(8, 12, () => {
    const a = randInt(3, 8), h = randInt(5, 12);
    const m = 6 * a * h;
    return {
      id: `dyn2_8_12_${a}_${h}`, grade: 8, diff: 12, topic: 'Pravilna šestostrana prizma',
      question: `Osnovna ivica pravilne šestostrane prizme je ${a} cm, a visina ${h} cm. Kolika je površina njenog omotača?`,
      ...makeOptions(`${m} cm²`, [`${3 * a * h} cm²`, `${4 * a * h} cm²`, `${m + 20} cm²`]),
      hint: 'Omotač pravilne šestostrane prizme je M = 6 · a · H.',
      explanation: `O = 6 · ${a} = ${6 * a} cm, pa je M = ${6 * a} · ${h} = ${m} cm².`
    };
  });

  registerExtra(8, 13, () => {
    const r = randInt(3, 8), s = randInt(r + 2, 14);
    const m = r * s;
    return {
      id: `dyn2_8_13_${r}_${s}`, grade: 8, diff: 13, topic: 'Omotač kupe',
      question: `Kolika je površina omotača prave kupe poluprečnika ${r} cm i izvodnice ${s} cm?`,
      ...makeOptions(`${m}π cm²`, [`${2 * m}π cm²`, `${r * r}π cm²`, `${m + r * r}π cm²`]),
      hint: 'Formula za površinu omotača kupe je M = r · π · s.',
      explanation: `M = ${r} · π · ${s} = ${m}π cm².`
    };
  });

  registerExtra(8, 14, () => {
    const b = pickOne([12, 15, 18, 20, 24]), h = randInt(5, 12);
    const v = b * h;
    return {
      id: `dyn2_8_14_${b}_${h}`, grade: 8, diff: 14, topic: 'Prizma — Obrnuti zadatak',
      question: `Zapremina prave prizme je ${v} cm³, a površina njene osnove ${b} cm². Kolika je visina prizme?`,
      ...makeOptions(`${h} cm`, [`${h + 2} cm`, `${h - 2 > 0 ? h - 2 : h + 4} cm`, `${Math.round(v / 2)} cm`]),
      hint: 'Iz V = B · H sledi H = V : B.',
      explanation: `H = ${v} : ${b} = ${h} cm.`
    };
  });

  registerExtra(8, 15, () => {
    const x = randInt(2, 6), y = randInt(3, 11);
    const k1 = randInt(2, 3);
    const n1 = y - k1 * x;
    const n2 = y + x;
    const eq1 = n1 === 0 ? `y = ${k1}x` : (n1 > 0 ? `y = ${k1}x + ${n1}` : `y = ${k1}x − ${Math.abs(n1)}`);
    return {
      id: `dyn2_8_15_${k1}_${x}_${y}`, grade: 8, diff: 15, topic: 'Presek dve prave',
      question: `U kojoj tački se seku prave ${eq1} i y = −x + ${n2}?`,
      ...makeOptions(`(${x}, ${y})`, [`(${y}, ${x})`, `(${x + 1}, ${y})`, `(${x}, ${y - 2})`]),
      hint: `Izjednači desne strane jednačina da dobiješ x, pa izračunaj y = −x + ${n2}.`,
      explanation: `${k1 + 1}x = ${n2 - n1} ⇒ x = ${x}, a y = −${x} + ${n2} = ${y}. Presek je (${x}, ${y}).`
    };
  });
})();
