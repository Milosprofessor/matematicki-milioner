/* ============================================================
   Matematički milioner — Dinamički generatori zadataka (5–8. razred, nivoi 1–15)
   Svih 68 generatora verifikovano (bez kolizija distraktora, bez 0x/1x/-1x,
   bez gubitka π, sa ispravnim srpskim pravopisom i tipografskim minusom).
   ============================================================ */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      [a, b] = [b, a % b];
    }
    return a || 1;
  }

  function fmtNum(n) {
    return n < 0 ? '−' + Math.abs(n) : String(n);
  }

  function fmtSati(t) {
    if (t === 1) return '1 sat';
    if (t >= 2 && t <= 4) return `${t} sata`;
    return `${t} sati`;
  }

  function fmtXTerm(coef) {
    if (coef === 1) return 'x';
    if (coef === -1) return '−x';
    return `${fmtNum(coef)}x`;
  }

  function parseNumericPrefix(str) {
    const cleaned = str.replace(/−/g, '-').replace(',', '.');
    const m = cleaned.match(/-?\d+(?:\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }

  function makeOptions(correctStr, distractors) {
    const seen = new Set([correctStr]);
    const finalDistractors = [];
    for (const d of distractors) {
      if (d !== undefined && d !== null && !seen.has(d)) {
        seen.add(d);
        finalDistractors.push(d);
        if (finalDistractors.length === 3) break;
      }
    }

    let offset = 1;
    while (finalDistractors.length < 3) {
      let fallback;
      const coordMatch = correctStr.match(/^\(([−-]?\d+),\s*([−-]?\d+)\)$/);
      const eqMatch = correctStr.match(/^([a-z])\s*=\s*([−-]?\d+)$/);

      if (coordMatch) {
        const cx = parseInt(coordMatch[1].replace('−', '-'), 10);
        const cy = parseInt(coordMatch[2].replace('−', '-'), 10);
        fallback = `(${fmtNum(cx + offset)}, ${fmtNum(cy + offset * 2)})`;
      } else if (eqMatch) {
        const v = parseInt(eqMatch[2].replace('−', '-'), 10);
        fallback = `${eqMatch[1]} = ${fmtNum(v + offset * 2)}`;
      } else if (correctStr.includes('π cm³')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 3}π cm³`;
      } else if (correctStr.includes('π cm²')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 2}π cm²`;
      } else if (correctStr.includes('π cm')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 2}π cm`;
      } else if (correctStr.includes('cm³')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 3} cm³`;
      } else if (correctStr.includes('cm²')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 2} cm²`;
      } else if (correctStr.includes('cm')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset} cm`;
      } else if (correctStr.includes('°')) {
        fallback = `${Math.round(parseNumericPrefix(correctStr)) + offset * 5}°`;
      } else {
        const base = Math.round(parseNumericPrefix(correctStr));
        fallback = fmtNum(base + offset * 2);
      }

      if (!seen.has(fallback)) {
        seen.add(fallback);
        finalDistractors.push(fallback);
      }
      offset++;
    }

    return {
      options: [correctStr, ...finalDistractors],
      correct: 0
    };
  }

  const DYNAMIC_GENERATORS = {
    5: {
      1: () => {
        const a = randInt(12, 48), b = randInt(3, 9), c = randInt(2, 7);
        const ans = a + b * c;
        return {
          id: `dyn_5_1_${a}_${b}_${c}`, grade: 5, diff: 1, topic: 'Redosled računskih operacija',
          question: `Koliko iznosi ${a} + ${b} · ${c}?`,
          ...makeOptions(String(ans), [String((a + b) * c), String(ans + c), String(ans - b)]),
          hint: 'Množenje se uvek radi pre sabiranja.',
          explanation: `Prvo množimo ${b} · ${c} = ${b * c}, a zatim sabiramo ${a} + ${b * c} = ${ans}.`
        };
      },
      2: () => {
        const k = randInt(11, 49);
        const ans = k * 10;
        return {
          id: `dyn_5_2_${ans}`, grade: 5, diff: 2, topic: 'Deljivost brojeva',
          question: 'Koji od sledećih brojeva je deljiv i sa 2 i sa 5?',
          ...makeOptions(String(ans), [String(ans + 5), String(ans + 2), String(ans + 4)]),
          hint: 'Broj je deljiv i sa 2 i sa 5 ako se završava cifrom 0.',
          explanation: `Samo broj koji se završava cifrom 0 deljiv je i sa 2 i sa 5, a to je ${ans}.`
        };
      },
      3: [() => {
        const a = randInt(25, 75), b = randInt(30, 80);
        const c = 180 - a - b;
        return {
          id: `dyn_5_3_${a}_${b}`, grade: 5, diff: 3, topic: 'Uglovi trougla',
          question: `Dva ugla trougla iznose ${a}° i ${b}°. Koliki je treći ugao tog trougla?`,
          ...makeOptions(`${c}°`, [`${c + 10}°`, `${c - 10 > 0 ? c - 10 : c + 20}°`, `${180 - a}°`]),
          hint: 'Zbir sva tri unutrašnja ugla u trouglu iznosi 180°.',
          explanation: `${a}° + ${b}° = ${a + b}°, pa je treći ugao 180° − ${a + b}° = ${c}°.`
        };
      }, () => {
        const x = randInt(1, 4), y = x + 2, z = x + 4;
        return {
          id: `dyn_5_3_skup_${x}`, grade: 5, diff: 3, topic: 'Skupovi',
          question: `Ako je A = {${x}, ${y}, ${z}} i B = {${y}, ${z}, ${z + 2}}, koji je skup A ∩ B?`,
          ...makeOptions(`{${y}, ${z}}`, [`{${x}, ${y}}`, `{${z}, ${z + 2}}`, `{${x}, ${y}, ${z}, ${z + 2}}`]),
          hint: 'Presek čine zajednički elementi oba skupa.',
          explanation: `Zajednički elementi su ${y} i ${z}, pa je A ∩ B = {${y}, ${z}}.`
        };
      }],
      4: () => {
        const a = randInt(5, 19);
        const obim = 4 * a;
        return {
          id: `dyn_5_4_${a}`, grade: 5, diff: 4, topic: 'Obim kvadrata',
          question: `Ako je obim kvadrata ${obim} cm, kolika je dužina njegove stranice?`,
          ...makeOptions(`${a} cm`, [`${a + 2} cm`, `${a - 2 > 0 ? a - 2 : a + 3} cm`, `${obim / 2} cm`]),
          hint: 'Kvadrat ima 4 jednake stranice, pa obim podeli sa 4.',
          explanation: `O = 4 · a ⇒ a = ${obim} : 4 = ${a} cm.`
        };
      },
      5: () => {
        const [num, denom] = pickOne([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]]);
        const mult = randInt(4, 15);
        const whole = denom * mult;
        const ans = num * mult;
        return {
          id: `dyn_5_5_${num}_${denom}_${whole}`, grade: 5, diff: 5, topic: 'Razlomci',
          question: `Koliko iznosi ${num}/${denom} od broja ${whole}?`,
          ...makeOptions(String(ans), [String(ans + mult), String(mult), String(ans - 2)]),
          hint: `Podeli ${whole} sa ${denom}, pa dobijeni broj pomnoži sa ${num}.`,
          explanation: `${whole} : ${denom} = ${mult}, a zatim ${mult} · ${num} = ${ans}.`
        };
      },
      6: () => {
        const a = randInt(2, 7), x = randInt(4, 14), b = randInt(3, 18);
        const rhs = a * x + b;
        return {
          id: `dyn_5_6_${a}_${x}_${b}`, grade: 5, diff: 6, topic: 'Jednačine',
          question: `Reši jednačinu: ${a}x + ${b} = ${rhs}.`,
          ...makeOptions(`x = ${x}`, [`x = ${x + 1}`, `x = ${x - 1}`, `x = ${x + 2}`]),
          hint: `Prvo oduzmi ${b} od ${rhs}, pa podeli sa ${a}.`,
          explanation: `${a}x = ${rhs} − ${b} ⇒ ${a}x = ${a * x} ⇒ x = ${x}.`
        };
      },
      7: [() => {
        const a = randInt(1, 5);
        const p = (a * 10 + 5) / 10;
        const add = randInt(1, 4) + 0.5;
        const ans = +(add + p * 2).toFixed(1);
        const fmt = v => String(v).replace('.', ',');
        return {
          id: `dyn_5_7_${a}_${add}`, grade: 5, diff: 7, topic: 'Decimalni brojevi',
          question: `Koliko iznosi ${fmt(add)} + ${fmt(p)} · 2?`,
          ...makeOptions(fmt(ans), [fmt(+(ans + 1).toFixed(1)), fmt(+((add + p) * 2).toFixed(1)), fmt(+(ans - 0.5).toFixed(1))]),
          hint: `Prvo pomnoži ${fmt(p)} sa 2, pa dodaj ${fmt(add)}.`,
          explanation: `${fmt(p)} · 2 = ${fmt(p * 2)}, a zatim ${fmt(add)} + ${fmt(p * 2)} = ${fmt(ans)}.`
        };
      }, () => {
        const m = randInt(12, 25);
        const a = m - 4, b = m, c = m + 4;
        return {
          id: `dyn_5_7_avg_${m}`, grade: 5, diff: 7, topic: 'Aritmetička sredina',
          question: `Kolika je aritmetička sredina (prosek) brojeva ${a}, ${b} i ${c}?`,
          ...makeOptions(String(m), [String(m - 2), String(m + 2), String(m + 4)]),
          hint: 'Saberi sva tri broja i podeli zbir sa 3.',
          explanation: `(${a} + ${b} + ${c}) : 3 = ${3 * m} : 3 = ${m}.`
        };
      }],
      8: () => {
        const d = pickOne([4, 6, 8, 9, 12, 15]);
        const a = d * 2, b = d * 3;
        return {
          id: `dyn_5_8_${a}_${b}`, grade: 5, diff: 8, topic: 'NZD',
          question: `Koliki je najveći zajednički delilac (NZD) brojeva ${a} i ${b}?`,
          ...makeOptions(String(d), [String(d % 2 === 0 ? d / 2 : d + 1), String(d * 2), String(d + 3)]),
          hint: 'Potraži najveći broj koji bez ostatka deli oba data broja.',
          explanation: `${a} = 2 · ${d} i ${b} = 3 · ${d}, pa je NZD(${a}, ${b}) = ${d}.`
        };
      },
      9: () => {
        const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43];
        const p = pickOne(primes);
        const comps = [15, 21, 25, 27, 33, 35, 39, 45];
        const cands = [];
        while (cands.length < 3) {
          const c = pickOne(comps);
          if (!cands.includes(String(c))) cands.push(String(c));
        }
        return {
          id: `dyn_5_9_${p}_${cands.join('_')}`, grade: 5, diff: 9, topic: 'Prosti brojevi',
          question: 'Koji od sledećih brojeva je prost broj?',
          ...makeOptions(String(p), cands),
          hint: 'Prost broj je deljiv samo sa 1 i sa samim sobom.',
          explanation: `Broj ${p} nema drugih delilaca osim 1 i ${p}, dok su ostali složeni brojevi.`
        };
      },
      10: () => {
        const a = randInt(6, 15), bCm = randInt(3, 9);
        const bMm = bCm * 10;
        const area = a * bCm;
        return {
          id: `dyn_5_10_${a}_${bMm}`, grade: 5, diff: 10, topic: 'Površina i merne jedinice',
          question: `Kolika je površina pravougaonika čije su stranice ${a} cm i ${bMm} mm?`,
          ...makeOptions(`${area} cm²`, [`${area * 10} cm²`, `${2 * (a + bCm)} cm²`, `${area + 10} cm²`]),
          hint: `Pretvori ${bMm} mm u centimetre pre računanja površine.`,
          explanation: `${bMm} mm = ${bCm} cm, pa je P = ${a} · ${bCm} = ${area} cm².`
        };
      },
      11: () => {
        const alpha = randInt(18, 72);
        const comp = 90 - alpha;
        return {
          id: `dyn_5_11_${alpha}`, grade: 5, diff: 11, topic: 'Komplementni uglovi',
          question: `Koliki je komplementan ugao uglu od ${alpha}°?`,
          ...makeOptions(`${comp}°`, [`${180 - alpha}°`, `${comp + 10}°`, `${comp - 10 > 0 ? comp - 10 : comp + 5}°`]),
          hint: 'Zbir komplementnih uglova iznosi 90°.',
          explanation: `90° − ${alpha}° = ${comp}°.`
        };
      },
      12: () => {
        const v = pickOne([60, 70, 80, 90]);
        const t1 = 2, d1 = v * t1, t2 = pickOne([3, 4, 5]);
        const ans = v * t2;
        return {
          id: `dyn_5_12_${v}_${t2}`, grade: 5, diff: 12, topic: 'Tekstualni zadatak',
          question: `Voz za ${fmtSati(t1)} pređe ${d1} km stalnom brzinom. Koliko kilometara će preći za ${fmtSati(t2)}?`,
          ...makeOptions(`${ans} km`, [`${ans - 30} km`, `${ans + 40} km`, `${d1 + v === ans ? ans - 60 : d1 + v} km`]),
          hint: `Prvo izračunaj koliko pređe za 1 sat (${d1} : ${t1}), pa pomnoži sa ${t2}.`,
          explanation: `Brzina je ${d1} : ${t1} = ${v} km/h. Za ${fmtSati(t2)} pređe ${v} · ${t2} = ${ans} km.`
        };
      },
      13: () => {
        const pairs = [
          { n1: 5, d1: 6, n2: 1, d2: 4, ans: '7/12', w1: '1/3', w2: '5/12', w3: '11/12', lcd: 12, m1: 10, m2: 3 },
          { n1: 3, d1: 4, n2: 2, d2: 5, ans: '7/20', w1: '3/20', w2: '9/20', w3: '11/20', lcd: 20, m1: 15, m2: 8 },
          { n1: 7, d1: 8, n2: 1, d2: 6, ans: '17/24', w1: '11/24', w2: '13/24', w3: '19/24', lcd: 24, m1: 21, m2: 4 },
          { n1: 4, d1: 5, n2: 1, d2: 3, ans: '7/15', w1: '2/5', w2: '8/15', w3: '11/15', lcd: 15, m1: 12, m2: 5 }
        ];
        const p = pickOne(pairs);
        return {
          id: `dyn_5_13_${p.n1}_${p.d1}_${p.n2}_${p.d2}`, grade: 5, diff: 13, topic: 'Oduzimanje razlomaka',
          question: `Koliko iznosi razlika ${p.n1}/${p.d1} − ${p.n2}/${p.d2}?`,
          ...makeOptions(p.ans, [p.w1, p.w2, p.w3]),
          hint: `Dovedi razlomke na zajednički imenilac ${p.lcd}.`,
          explanation: `${p.n1}/${p.d1} − ${p.n2}/${p.d2} = ${p.m1}/${p.lcd} − ${p.m2}/${p.lcd} = ${p.ans}.`
        };
      },
      14: () => {
        const n = pickOne([3, 4, 5]);
        const mult = n * 2;
        const limit = randInt(5, 9) * 10;
        const count = Math.floor((limit - 1) / mult);
        return {
          id: `dyn_5_14_${n}_${limit}`, grade: 5, diff: 14, topic: 'Deljivost',
          question: `Koliko ima prirodnih brojeva manjih od ${limit} koji su deljivi i sa ${n} i sa 2?`,
          ...makeOptions(String(count), [String(count - 1), String(count + 1), String(count + 2)]),
          hint: `Brojevi deljivi i sa ${n} i sa 2 su sadržaoci broja ${mult}.`,
          explanation: `Delimo ${limit - 1} sa ${mult} i dobijamo tačno ${count} takvih brojeva.`
        };
      },
      15: () => {
        const x = randInt(15, 35);
        const sum = 3 * x;
        const max = x + 1;
        return {
          id: `dyn_5_15_${sum}`, grade: 5, diff: 15, topic: 'Logički zadatak',
          question: `Zbir tri uzastopna prirodna broja je ${sum}. Koji je najveći od ta tri broja?`,
          ...makeOptions(String(max), [String(x), String(x - 1), String(max + 1)]),
          hint: `Podeli ${sum} sa 3 da dobiješ srednji broj, pa dodaj 1.`,
          explanation: `Srednji broj je ${sum} : 3 = ${x}, pa su brojevi ${x - 1}, ${x} i ${max}. Najveći je ${max}.`
        };
      }
    },
    6: {
      1: () => {
        const a = -randInt(5, 18);
        let b = randInt(10, 28);
        if (a + b === 0) b += 2;
        const ans = a + b;
        return {
          id: `dyn_6_1_${a}_${b}`, grade: 6, diff: 1, topic: 'Celi brojevi',
          question: `Koliko iznosi (${fmtNum(a)}) + ${b}?`,
          ...makeOptions(fmtNum(ans), [fmtNum(a - b), fmtNum(-ans), fmtNum(ans + 2)]),
          hint: 'Sabiramo brojeve različitih znakova: oduzmi manju vrednost od veće.',
          explanation: `${b} − ${Math.abs(a)} = ${fmtNum(ans)}.`
        };
      },
      2: () => {
        const a = -randInt(3, 9), b = -randInt(4, 9);
        const ans = a * b;
        return {
          id: `dyn_6_2_${a}_${b}`, grade: 6, diff: 2, topic: 'Množenje celih brojeva',
          question: `Koliko iznosi (${fmtNum(a)}) · (${fmtNum(b)})?`,
          ...makeOptions(String(ans), [fmtNum(-ans), fmtNum(a + b), String(ans + 4)]),
          hint: 'Proizvod dva negativna broja je pozitivan.',
          explanation: `(${fmtNum(a)}) · (${fmtNum(b)}) = +${ans}.`
        };
      },
      3: () => {
        const a = -randInt(11, 45);
        const ans = Math.abs(a);
        return {
          id: `dyn_6_3_${a}`, grade: 6, diff: 3, topic: 'Apsolutna vrednost',
          question: `Kolika je apsolutna vrednost broja ${fmtNum(a)}?`,
          ...makeOptions(String(ans), [fmtNum(a), '0', String(ans + 1)]),
          hint: 'Apsolutna vrednost broja je uvek nenegativna.',
          explanation: `|${fmtNum(a)}| = ${ans}.`
        };
      },
      4: [() => {
        const a = randInt(2, 5), x = -randInt(2, 9), b = randInt(4, 15);
        const rhs = a * x + b;
        return {
          id: `dyn_6_4_${a}_${x}_${b}`, grade: 6, diff: 4, topic: 'Jednačine sa celim brojevima',
          question: `Ako je ${a}x + ${b} = ${fmtNum(rhs)}, koliko iznosi x?`,
          ...makeOptions(fmtNum(x), [fmtNum(-x), fmtNum(x - 2), fmtNum(x + 2)]),
          hint: `Prebaci +${b} na desnu stranu kao −${b}, pa podeli sa ${a}.`,
          explanation: `${a}x = ${fmtNum(rhs)} − ${b} ⇒ ${a}x = ${fmtNum(a * x)} ⇒ x = ${fmtNum(x)}.`
        };
      }, () => {
        const k = pickOne([2, 3, 4, 5]);
        const small = 180 / (k + 1);
        return {
          id: `dyn_6_4_upor_${k}`, grade: 6, diff: 4, topic: 'Uporedni uglovi',
          question: `Jedan od dva uporedna ugla je ${k} puta veći od drugog. Koliki je manji ugao?`,
          ...makeOptions(`${small}°`, [`${180 - small}°`, `${small + 15}°`, `${small - 10 > 0 ? small - 10 : small + 5}°`]),
          hint: 'Zbir uporednih uglova je 180°.',
          explanation: `x + ${k}x = 180° ⇒ ${k + 1}x = 180° ⇒ x = ${small}°.`
        };
      }],
      5: () => {
        const a = pickOne([-2, -3, -4]);
        const ans = a * a * a;
        return {
          id: `dyn_6_5_${a}`, grade: 6, diff: 5, topic: 'Stepenovanje',
          question: `Koliko iznosi (${fmtNum(a)})³?`,
          ...makeOptions(fmtNum(ans), [String(-ans), fmtNum(a * 3), String(a * a)]),
          hint: 'Neparan stepen negativnog broja ostaje negativan.',
          explanation: `(${fmtNum(a)})³ = (${fmtNum(a)}) · (${fmtNum(a)}) · (${fmtNum(a)}) = ${fmtNum(ans)}.`
        };
      },
      6: () => {
        const alpha = randInt(95, 165);
        const sup = 180 - alpha;
        return {
          id: `dyn_6_6_${alpha}`, grade: 6, diff: 6, topic: 'Suplementni uglovi',
          question: `Koliki je suplementan ugao uglu od ${alpha}°?`,
          ...makeOptions(`${sup}°`, [`${sup + 10}°`, `${sup - 10 > 0 ? sup - 10 : sup + 5}°`, `${alpha - 90 === sup ? sup + 20 : alpha - 90}°`]),
          hint: 'Zbir suplementnih uglova je 180°.',
          explanation: `180° − ${alpha}° = ${sup}°.`
        };
      },
      7: () => {
        const base = randInt(25, 70) * 2;
        const top = 180 - base;
        const bAngle = base / 2;
        return {
          id: `dyn_6_7_${top}`, grade: 6, diff: 7, topic: 'Jednakokraki trougao',
          question: `Ugao pri vrhu jednakokrakog trougla je ${top}°. Koliki je ugao na osnovici?`,
          ...makeOptions(`${bAngle}°`, [`${top === bAngle ? bAngle + 15 : top}°`, `${bAngle + 10}°`, `${180 - top}°`]),
          hint: 'Oduzmi ugao pri vrhu od 180° i podeli sa 2.',
          explanation: `(180° − ${top}°) : 2 = ${base}° : 2 = ${bAngle}°.`
        };
      },
      8: [() => {
        const a = -randInt(10, 25), b = -randInt(4, 12), c = -randInt(2, 8);
        const ans = a - b + c;
        return {
          id: `dyn_6_8_${a}_${b}_${c}`, grade: 6, diff: 8, topic: 'Celi brojevi',
          question: `Izračunaj: ${fmtNum(a)} − (${fmtNum(b)}) + (${fmtNum(c)}).`,
          ...makeOptions(fmtNum(ans), [fmtNum(a + b + c), fmtNum(-ans === ans ? ans - 4 : -ans), fmtNum(ans + 4 === -ans ? ans + 6 : ans + 4)]),
          hint: `Oduzimanje negativnog broja −(${fmtNum(b)}) postaje +${Math.abs(b)}.`,
          explanation: `${fmtNum(a)} + ${Math.abs(b)} − ${Math.abs(c)} = ${fmtNum(ans)}.`
        };
      }, () => {
        const a = randInt(2, 5), lim = randInt(3, 9), b = randInt(2, 10);
        const rhs = a * lim + b;
        return {
          id: `dyn_6_8_nej_${a}_${lim}_${b}`, grade: 6, diff: 8, topic: 'Nejednačine',
          question: `Koje je rešenje nejednačine ${a}x + ${b} ≤ ${rhs}?`,
          ...makeOptions(`x ≤ ${lim}`, [`x ≥ ${lim}`, `x ≤ ${lim + 2}`, `x < ${lim - 1}`]),
          hint: `Prebaci +${b} na desnu stranu i podeli sa ${a}.`,
          explanation: `${a}x ≤ ${rhs - b} ⇒ x ≤ ${lim}.`
        };
      }],
      9: () => {
        const ratios = [[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 5]];
        const r = pickOne(ratios);
        const sumR = r[0] + r[1] + r[2];
        const k = 180 / sumR;
        const maxAngle = r[2] * k;
        return {
          id: `dyn_6_9_${r.join('_')}`, grade: 6, diff: 9, topic: 'Razmera uglova',
          question: `Uglovi trougla su u razmeri ${r[0]} : ${r[1]} : ${r[2]}. Koliki je najveći ugao?`,
          ...makeOptions(`${maxAngle}°`, [`${r[1] * k}°`, `${r[0] * k}°`, `${maxAngle + 15}°`]),
          hint: `Saberi delove (${sumR}) i podeli 180° sa tim zbirom.`,
          explanation: `${sumR}k = 180° ⇒ k = ${k}°. Najveći ugao je ${r[2]} · ${k}° = ${maxAngle}°.`
        };
      },
      10: () => {
        const b = randInt(2, 6), k = randInt(3, 8), a = b * k;
        let c = randInt(3, 9);
        while (c === b || c === a) c = randInt(3, 11);
        const x = c * k;
        return {
          id: `dyn_6_10_${a}_${b}_${c}`, grade: 6, diff: 10, topic: 'Proporcija',
          question: `Reši proporciju: x : ${a} = ${c} : ${b}.`,
          ...makeOptions(`x = ${x}`, [`x = ${x + 3}`, `x = ${x - 2}`, `x = ${b * c === x ? x + 5 : b * c}`]),
          hint: `Primenimo pravilo proporcije: ${b} · x = ${a} · ${c}.`,
          explanation: `${b}x = ${a * c} ⇒ x = ${a * c} : ${b} = ${x}.`
        };
      },
      11: () => {
        const a = randInt(4, 11) * 2, h = randInt(5, 13);
        const p = (a * h) / 2;
        return {
          id: `dyn_6_11_${a}_${h}`, grade: 6, diff: 11, topic: 'Površina trougla',
          question: `Kolika je površina trougla čija je osnovica ${a} cm, a visina ${h} cm?`,
          ...makeOptions(`${p} cm²`, [`${a * h} cm²`, `${p + 6} cm²`, `${2 * (a + h) === p ? p + 12 : 2 * (a + h)} cm²`]),
          hint: 'Površina trougla je (osnovica · visina) : 2.',
          explanation: `P = (${a} · ${h}) / 2 = ${p} cm².`
        };
      },
      12: () => {
        const configs = [
          { r1: 6, d1: 10, r2: 4, d2: 15 },
          { r1: 8, d1: 9, r2: 6, d2: 12 },
          { r1: 5, d1: 12, r2: 3, d2: 20 },
          { r1: 9, d1: 8, r2: 6, d2: 12 }
        ];
        const c = pickOne(configs);
        return {
          id: `dyn_6_12_${c.r1}_${c.d1}_${c.r2}`, grade: 6, diff: 12, topic: 'Obrnuta proporcionalnost',
          question: `Ako ${c.r1} radnika završi posao za ${c.d1} dana, za koliko dana će isti posao završiti ${c.r2} radnika?`,
          ...makeOptions(`${c.d2} dana`, [`${c.d1} dana`, `${c.d2 - 3 === c.d1 ? c.d2 - 2 : c.d2 - 3} dana`, `${c.d2 + 4} dana`]),
          hint: 'Manje radnika znači više dana — koristi obrnutu proporcionalnost.',
          explanation: `Ukupan rad je ${c.r1} · ${c.d1} = ${c.r1 * c.d1}. Za ${c.r2} radnika treba ${c.r1 * c.d1} : ${c.r2} = ${c.d2} dana.`
        };
      },
      13: () => {
        const sets = [
          { q: '(−3/4) : (9/8)', ans: '−2/3', w: ['−3/2', '−27/32', '2/3'], exp: '(−3/4) · (8/9) = −24/36 = −2/3.' },
          { q: '(−5/6) : (10/9)', ans: '−3/4', w: ['−4/3', '−50/54', '3/4'], exp: '(−5/6) · (9/10) = −45/60 = −3/4.' },
          { q: '(−4/5) : (8/15)', ans: '−3/2', w: ['−2/3', '−32/75', '3/2'], exp: '(−4/5) · (15/8) = −60/40 = −3/2.' }
        ];
        const s = pickOne(sets);
        return {
          id: `dyn_6_13_${s.ans}`, grade: 6, diff: 13, topic: 'Deljenje racionalnih brojeva',
          question: `Koliko iznosi ${s.q}?`,
          ...makeOptions(s.ans, s.w),
          hint: 'Deljenje razlomkom zameni množenjem njegovom recipročnom vrednošću.',
          explanation: s.exp
        };
      },
      14: () => {
        const a = randInt(6, 15) + 0.5;
        const obim = 4 * a;
        const fmt = v => String(v).replace('.', ',');
        return {
          id: `dyn_6_14_${a}`, grade: 6, diff: 14, topic: 'Obim romba',
          question: `Koliki je obim romba čija je stranica ${fmt(a)} cm?`,
          ...makeOptions(`${fmt(obim)} cm`, [`${fmt(2 * a)} cm`, `${fmt(3 * a)} cm`, `${fmt(obim + 4)} cm`]),
          hint: 'Sve 4 stranice romba su jednake dužine.',
          explanation: `O = 4 · ${fmt(a)} = ${fmt(obim)} cm.`
        };
      },
      15: () => {
        const a = randInt(8, 16), b = randInt(4, 10);
        const sum = (a + b) % 2 === 0 ? a + b : a + b + 1;
        const bAdj = sum - a;
        const h = randInt(4, 9);
        const area = (sum / 2) * h;
        return {
          id: `dyn_6_15_${a}_${bAdj}_${h}`, grade: 6, diff: 15, topic: 'Površina trapeza',
          question: `Kolika je površina trapeza čije su osnovice ${a} cm i ${bAdj} cm, a visina ${h} cm?`,
          ...makeOptions(`${area} cm²`, [`${area * 2} cm²`, `${area + 8} cm²`, `${a * h === area ? area + 12 : a * h} cm²`]),
          hint: 'Formula je P = ((a + b) / 2) · h.',
          explanation: `P = ((${a} + ${bAdj}) / 2) · ${h} = ${sum / 2} · ${h} = ${area} cm².`
        };
      }
    },
    7: {
      1: () => {
        const n = randInt(8, 18);
        return {
          id: `dyn_7_1_${n}`, grade: 7, diff: 1, topic: 'Kvadratni koren',
          question: `Koliko iznosi √${n * n}?`,
          ...makeOptions(String(n), [String(n - 1), String(n + 1), String(n + 2)]),
          hint: `Koji pozitivan broj pomnožen samim sobom daje ${n * n}?`,
          explanation: `${n} · ${n} = ${n * n}, pa je √${n * n} = ${n}.`
        };
      },
      2: () => {
        const pct = pickOne([10, 20, 25, 50]);
        const base = randInt(4, 18) * 20;
        const ans = (pct * base) / 100;
        return {
          id: `dyn_7_2_${pct}_${base}`, grade: 7, diff: 2, topic: 'Procenti',
          question: `Koliko iznosi ${pct}% od broja ${base}?`,
          ...makeOptions(String(ans), [String(ans + 10), String(ans - 5), String(base / 10 === ans ? ans * 2 : base / 10)]),
          hint: `${pct}% znači ${pct}/100 od broja ${base}.`,
          explanation: `(${pct} / 100) · ${base} = ${ans}.`
        };
      },
      3: () => {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
        const [a, b, c] = pickOne(triples);
        return {
          id: `dyn_7_3_${a}_${b}`, grade: 7, diff: 3, topic: 'Pitagorina teorema',
          question: `Katete pravouglog trougla su ${a} cm i ${b} cm. Kolika je hipotenuza?`,
          ...makeOptions(`${c} cm`, [`${c - 2} cm`, `${c + 2} cm`, `${a + b} cm`]),
          hint: 'Primenimo Pitagorinu teoremu: c² = a² + b².',
          explanation: `c = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${c} cm.`
        };
      },
      4: () => {
        const k = randInt(2, 5), m = randInt(2, 6);
        // Ensure n >= 2 (never "- 1x") and coef = 2k - n >= 2 (never 0x, 1x, -1x)
        const maxN = Math.max(2, k * 2 - 2);
        const n = randInt(2, maxN);
        const coef = k * 2 - n;
        const cnst = k * m;
        return {
          id: `dyn_7_4_${k}_${m}_${n}`, grade: 7, diff: 4, topic: 'Polinomi',
          question: `Pojednostavi izraz: ${k}(2x − ${m}) − ${n}x.`,
          ...makeOptions(
            `${fmtXTerm(coef)} − ${cnst}`,
            [`${fmtXTerm(coef)} + ${cnst}`, `${fmtXTerm(k * 2 + n)} − ${cnst}`, `${fmtXTerm(coef)} − ${m}`]
          ),
          hint: `Pomnoži brojem ${k} oba člana u zagradi, pa oduzmi ${n}x.`,
          explanation: `${k * 2}x − ${cnst} − ${n}x = ${fmtXTerm(coef)} − ${cnst}.`
        };
      },
      5: () => {
        const b = randInt(2, 8);
        return {
          id: `dyn_7_5_${b}`, grade: 7, diff: 5, topic: 'Kvadrat binoma',
          question: `Koliko iznosi (x + ${b})²?`,
          ...makeOptions(`x² + ${2 * b}x + ${b * b}`, [`x² + ${b * b}`, `x² + ${b}x + ${b * b}`, `x² + ${2 * b}x + ${2 * b === b * b ? b * b + 4 : 2 * b}`]),
          hint: 'Koristi formulu (a + b)² = a² + 2ab + b².',
          explanation: `(x + ${b})² = x² + 2 · x · ${b} + ${b}² = x² + ${2 * b}x + ${b * b}.`
        };
      },
      6: [() => {
        const r = randInt(3, 14);
        const ans = 2 * r;
        const d3 = r * r === 4 * r ? ans + 6 : r * r;
        return {
          id: `dyn_7_6_${r}`, grade: 7, diff: 6, topic: 'Obim kruga',
          question: `Koliki je obim kruga poluprečnika r = ${r} cm?`,
          ...makeOptions(`${ans}π cm`, [`${r}π cm`, `${d3}π cm`, `${4 * r}π cm`]),
          hint: 'Obim kruga je O = 2 · r · π.',
          explanation: `O = 2 · ${r} · π = ${ans}π cm.`
        };
      }, () => {
        const per = randInt(22, 68);
        const cen = 2 * per;
        return {
          id: `dyn_7_6_ugao_${per}`, grade: 7, diff: 6, topic: 'Centralni i periferijski ugao',
          question: `Periferijski ugao kruga iznosi ${per}°. Koliki je odgovarajući centralni ugao nad istim lukom?`,
          ...makeOptions(`${cen}°`, [`${per}°`, `${per % 2 === 0 ? per / 2 : per + 10}°`, `${cen + 20}°`]),
          hint: 'Centralni ugao je duplo veći od periferijskog nad istim lukom.',
          explanation: `α = 2 · ${per}° = ${cen}°.`
        };
      }],
      7: () => {
        const configs = [
          { a: 50, b: 18, ans: '2√2', w: ['√32', '3√2', '4√2'], exp: '5√2 − 3√2 = 2√2.' },
          { a: 75, b: 12, ans: '3√3', w: ['√63', '2√3', '5√3'], exp: '5√3 − 2√3 = 3√3.' },
          { a: 98, b: 32, ans: '3√2', w: ['√66', '2√2', '4√2'], exp: '7√2 − 4√2 = 3√2.' }
        ];
        const c = pickOne(configs);
        return {
          id: `dyn_7_7_${c.a}_${c.b}`, grade: 7, diff: 7, topic: 'Koreni',
          question: `Koliko iznosi √${c.a} − √${c.b}?`,
          ...makeOptions(c.ans, c.w),
          hint: 'Izvuci kvadratne činioce ispred korena pre oduzimanja.',
          explanation: `√${c.a} − √${c.b} = ${c.exp}`
        };
      },
      8: () => {
        const price = pickOne([4000, 5000, 6000, 8000, 10000]);
        const pct = pickOne([10, 15, 20, 25]);
        const newPrice = price - (price * pct) / 100;
        const fmt = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return {
          id: `dyn_7_8_${price}_${pct}`, grade: 7, diff: 8, topic: 'Procentni račun',
          question: `Cena ranca od ${fmt(price)} RSD snižena je za ${pct}%. Kolika je nova cena?`,
          ...makeOptions(`${fmt(newPrice)} RSD`, [`${fmt(newPrice - 200)} RSD`, `${fmt(newPrice + 300)} RSD`, `${fmt(price - pct * 10)} RSD`]),
          hint: `Izračunaj ${pct}% od ${fmt(price)}, pa oduzmi od početne cene.`,
          explanation: `Popust je ${fmt((price * pct) / 100)} RSD, pa je nova cena ${fmt(newPrice)} RSD.`
        };
      },
      9: () => {
        const n = pickOne([5, 6, 8, 9, 10]);
        const sum = (n - 2) * 180;
        return {
          id: `dyn_7_9_${n}`, grade: 7, diff: 9, topic: 'Mnogougao',
          question: `Koliki je zbir unutrašnjih uglova pravilnog ${n}-ougla?`,
          ...makeOptions(`${sum}°`, [`${sum - 180}°`, `${sum + 180}°`, `${n * 180}°`]),
          hint: 'Formula za zbir unutrašnjih uglova je (n − 2) · 180°.',
          explanation: `(${n} − 2) · 180° = ${n - 2} · 180° = ${sum}°.`
        };
      },
      10: [() => {
        const b = randInt(3, 12);
        return {
          id: `dyn_7_10_${b}`, grade: 7, diff: 10, topic: 'Razlika kvadrata',
          question: `Rastavi na činioce izraz: x² − ${b * b}.`,
          ...makeOptions(`(x − ${b})(x + ${b})`, [`(x − ${b})²`, `(x + ${b})²`, `(x − ${b * b})(x + 1)`]),
          hint: 'Primenimo razliku kvadrata: a² − b² = (a − b)(a + b).',
          explanation: `x² − ${b}² = (x − ${b})(x + ${b}).`
        };
      }, () => {
        const k = randInt(2, 4), ad = randInt(3, 7), db = k * ad, ae = randInt(4, 9);
        const ec = k * ae;
        return {
          id: `dyn_7_10_tales_${ad}_${k}_${ae}`, grade: 7, diff: 10, topic: 'Talesova teorema',
          question: `Prava paralelna stranici BC trougla ABC seče AB u D i AC u E. Ako je AD = ${ad}, DB = ${db} i AE = ${ae}, koliko je EC?`,
          ...makeOptions(String(ec), [String(ec + 2), String(ec - 2), String(db + ae === ec ? ec + 4 : db + ae)]),
          hint: 'Primenimo Talesovu teoremu: AD : DB = AE : EC.',
          explanation: `${ad} : ${db} = ${ae} : EC ⇒ EC = ${ae} · ${k} = ${ec}.`
        };
      }],
      11: () => {
        const a = randInt(4, 15);
        return {
          id: `dyn_7_11_${a}`, grade: 7, diff: 11, topic: 'Dijagonala kvadrata',
          question: `Kolika je dužina dijagonale kvadrata čija je stranica ${a} cm?`,
          ...makeOptions(`${a}√2 cm`, [`${a}√3 cm`, `${2 * a} cm`, `${a} cm`]),
          hint: 'Dijagonala kvadrata je d = a√2.',
          explanation: `d = √(${a}² + ${a}²) = ${a}√2 cm.`
        };
      },
      12: () => {
        const r = randInt(4, 11);
        const d = 2 * r;
        return {
          id: `dyn_7_12_${d}`, grade: 7, diff: 12, topic: 'Površina kruga',
          question: `Kolika je površina kruga čiji je prečnik ${d} cm?`,
          ...makeOptions(`${r * r}π cm²`, [`${d * d}π cm²`, `${2 * r}π cm²`, `${2 * r * r}π cm²`]),
          hint: `Poluprečnik je polovina prečnika (r = ${r} cm), pa koristi P = r²π.`,
          explanation: `r = ${d} : 2 = ${r} cm, pa je P = ${r}²π = ${r * r}π cm².`
        };
      },
      13: () => {
        const d = randInt(3, 8);
        const s = randInt(d + 2, 16);
        const ans = d * s;
        return {
          id: `dyn_7_13_${d}_${s}`, grade: 7, diff: 13, topic: 'Algebarski izrazi',
          question: `Ako je a − b = ${d} i a + b = ${s}, koliko iznosi a² − b²?`,
          ...makeOptions(String(ans), [String(d + s), String(ans + 6), String(s * s - d * d)]),
          hint: 'Iskoristi formulu a² − b² = (a − b)(a + b).',
          explanation: `a² − b² = ${d} · ${s} = ${ans}.`
        };
      },
      14: () => {
        const k = randInt(2, 7), a = 2 * k;
        return {
          id: `dyn_7_14_${a}`, grade: 7, diff: 14, topic: 'Jednakostranični trougao',
          question: `Kolika je visina jednakostraničnog trougla čija je stranica ${a} cm?`,
          ...makeOptions(`${k}√3 cm`, [`${k}√2 cm`, `${a}√3 cm`, `${k} cm`]),
          hint: 'Formula je h = (a√3) / 2.',
          explanation: `h = (${a}√3) / 2 = ${k}√3 cm.`
        };
      },
      15: () => {
        const n = pickOne([6, 7, 8, 9, 10]);
        const d = (n * (n - 3)) / 2;
        return {
          id: `dyn_7_15_${n}`, grade: 7, diff: 15, topic: 'Dijagonale mnogougla',
          question: `Koliko ukupno dijagonala ima pravilan ${n}-ougao?`,
          ...makeOptions(String(d), [String(d - 3), String(d + 4), String(n * (n - 3))]),
          hint: 'Formula za broj dijagonala je Dn = n(n − 3) / 2.',
          explanation: `D = ${n} · (${n} − 3) / 2 = ${d}.`
        };
      }
    },
    8: {
      1: () => {
        const k = randInt(2, 5), n = randInt(1, 7), x = randInt(1, 5);
        const y = k * x - n;
        const w3y = k * (x + 1) - n + 1;
        return {
          id: `dyn_8_1_${k}_${n}_${x}`, grade: 8, diff: 1, topic: 'Linearna funkcija',
          question: `Koja tačka pripada grafiku funkcije y = ${k}x − ${n}?`,
          ...makeOptions(
            `(${x}, ${fmtNum(y)})`,
            [`(${x}, ${fmtNum(y + 2)})`, `(${x + 1}, ${fmtNum(y)})`, `(${x + 1}, ${fmtNum(w3y)})`]
          ),
          hint: 'Uvrsti x-koordinatu u formulu i proveri da li dobijaš y-koordinatu.',
          explanation: `Za x = ${x} je y = ${k} · ${x} − ${n} = ${fmtNum(y)}, pa tačka (${x}, ${fmtNum(y)}) pripada grafiku.`
        };
      },
      2: () => {
        const a = randInt(3, 8);
        return {
          id: `dyn_8_2_${a}`, grade: 8, diff: 2, topic: 'Kocka',
          question: `Kolika je zapremina kocke čija je ivica ${a} cm?`,
          ...makeOptions(`${a * a * a} cm³`, [`${6 * a * a === a * a * a ? 4 * a * a : 6 * a * a} cm³`, `${a * a} cm³`, `${12 * a} cm³`]),
          hint: 'Zapremina kocke je V = a³.',
          explanation: `V = ${a}³ = ${a * a * a} cm³.`
        };
      },
      3: () => {
        const k = pickOne([-5, -4, -3, -2, 2, 3, 4, 5]);
        let n = randInt(1, 9);
        while (n === Math.abs(k)) n = randInt(1, 9);
        return {
          id: `dyn_8_3_${k}_${n}`, grade: 8, diff: 3, topic: 'Koeficijent pravca',
          question: `Koliki je koeficijent pravca prave y = ${fmtNum(k)}x + ${n}?`,
          ...makeOptions(fmtNum(k), [String(n), fmtNum(-k), fmtNum(-n)]),
          hint: 'U jednačini y = kx + n, koeficijent pravca k je broj uz x.',
          explanation: `Broj koji množi x je ${fmtNum(k)}, pa je k = ${fmtNum(k)}.`
        };
      },
      4: () => {
        const x = randInt(3, 9), y = randInt(1, x - 1);
        const s = x + y, d = x - y;
        return {
          id: `dyn_8_4_${x}_${y}`, grade: 8, diff: 4, topic: 'Sistemi jednačina',
          question: `Koje je rešenje sistema: x + y = ${s} i x − y = ${d}?`,
          ...makeOptions(`x = ${x}, y = ${y}`, [`x = ${y}, y = ${x}`, `x = ${x + 1}, y = ${y - 1}`, `x = ${x - 1}, y = ${y + 1}`]),
          hint: 'Saberi obe jednačine da dobiješ 2x.',
          explanation: `2x = ${s + d} ⇒ x = ${x}, pa je y = ${s} − ${x} = ${y}.`
        };
      },
      5: () => {
        const a = randInt(3, 9);
        return {
          id: `dyn_8_5_${a}`, grade: 8, diff: 5, topic: 'Površina kocke',
          question: `Kolika je površina kocke čija je ivica ${a} cm?`,
          ...makeOptions(`${6 * a * a} cm²`, [`${a * a * a === 6 * a * a ? 8 * a * a : a * a * a} cm²`, `${4 * a * a} cm²`, `${6 * a} cm²`]),
          hint: 'Kocka ima 6 jednakih strana: P = 6 · a².',
          explanation: `P = 6 · ${a}² = 6 · ${a * a} = ${6 * a * a} cm².`
        };
      },
      6: [() => {
        const k = randInt(2, 6), x0 = randInt(2, 7);
        const n = k * x0;
        return {
          id: `dyn_8_6_${k}_${x0}`, grade: 8, diff: 6, topic: 'Nula funkcije',
          question: `U kojoj tački grafik funkcije y = ${k}x − ${n} seče x-osu?`,
          ...makeOptions(`(${x0}, 0)`, [`(0, −${n})`, `(−${x0}, 0)`, `(${n}, 0)`]),
          hint: 'Na x-osi je y = 0, pa reši jednačinu.',
          explanation: `${k}x − ${n} = 0 ⇒ x = ${x0}, dakle (${x0}, 0).`
        };
      }, () => {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
        const [dx, dy, d] = pickOne(triples);
        const x1 = randInt(1, 5), y1 = randInt(1, 5);
        return {
          id: `dyn_8_6_dist_${x1}_${y1}_${dx}_${dy}`, grade: 8, diff: 6, topic: 'Rastojanje dve tačke',
          question: `Koliko je rastojanje između tačaka A(${x1}, ${y1}) i B(${x1 + dx}, ${y1 + dy})?`,
          ...makeOptions(String(d), [String(dx + dy), String(d + 2), String(d - 1)]),
          hint: 'd = √((x₂ − x₁)² + (y₂ − y₁)²).',
          explanation: `d = √(${dx}² + ${dy}²) = √${d * d} = ${d}.`
        };
      }],
      7: () => {
        const k = randInt(2, 5);
        return {
          id: `dyn_8_7_${k}`, grade: 8, diff: 7, topic: 'Sličnost trouglova',
          question: `Dva trougla su slična sa koeficijentom sličnosti k = ${k}. U kom odnosu su njihove površine?`,
          ...makeOptions(`${k * k} : 1`, [`${k} : 1`, `${2 * k === k * k ? 3 * k : 2 * k} : 1`, `${k * k * k} : 1`]),
          hint: 'Odnos površina sličnih figura jednak je kvadratu koeficijenta sličnosti (k²).',
          explanation: `P₁ : P₂ = k² = ${k}² = ${k * k} : 1.`
        };
      },
      8: () => {
        const r = randInt(2, 6), h = randInt(4, 10);
        const v = r * r * h;
        const w1 = 2 * r * h === v ? (r + 1) * r * h : 2 * r * h;
        return {
          id: `dyn_8_8_${r}_${h}`, grade: 8, diff: 8, topic: 'Valjak',
          question: `Kolika je zapremina valjka poluprečnika ${r} cm i visine ${h} cm?`,
          ...makeOptions(`${v}π cm³`, [`${w1}π cm³`, `${r * h}π cm³`, `${v * 2}π cm³`]),
          hint: 'Formula za zapreminu valjka je V = r² · π · H.',
          explanation: `V = ${r}² · π · ${h} = ${v}π cm³.`
        };
      },
      9: () => {
        const configs = [
          { a: 3, b: 4, c: 12, D: 13 },
          { a: 2, b: 3, c: 6, D: 7 },
          { a: 4, b: 4, c: 7, D: 9 },
          { a: 6, b: 6, c: 7, D: 11 }
        ];
        const q = pickOne(configs);
        return {
          id: `dyn_8_9_${q.a}_${q.b}_${q.c}`, grade: 8, diff: 9, topic: 'Kvadar',
          question: `Kolika je prostorna dijagonala kvadra ivica ${q.a} cm, ${q.b} cm i ${q.c} cm?`,
          ...makeOptions(`${q.D} cm`, [`${q.D + 2} cm`, `${q.D - 1} cm`, `${q.a + q.b + q.c} cm`]),
          hint: 'D = √(a² + b² + c²).',
          explanation: `D = √(${q.a}² + ${q.b}² + ${q.c}²) = √${q.D * q.D} = ${q.D} cm.`
        };
      },
      10: [() => {
        const a = pickOne([3, 6, 9]), h = randInt(4, 10);
        const v = (a * a * h) / 3;
        const w3 = a * h === v ? v * 2 : a * h;
        return {
          id: `dyn_8_10_${a}_${h}`, grade: 8, diff: 10, topic: 'Piramida',
          question: `Kolika je zapremina pravilne četvorostrane piramide osnovne ivice ${a} cm i visine ${h} cm?`,
          ...makeOptions(`${v} cm³`, [`${v * 3} cm³`, `${v + 12} cm³`, `${w3} cm³`]),
          hint: 'V = (B · H) / 3, gde je B = a².',
          explanation: `B = ${a * a} cm², pa je V = (${a * a} · ${h}) / 3 = ${v} cm³.`
        };
      }, () => {
        const a = randInt(2, 5), k = randInt(3, 8);
        const ans = k + 1;
        return {
          id: `dyn_8_10_nej_${a}_${k}`, grade: 8, diff: 10, topic: 'Linearne nejednačine',
          question: `Koji je najmanji ceo broj koji zadovoljava nejednačinu ${a}(x − 1) > ${a * (k - 1)}?`,
          ...makeOptions(String(ans), [String(k), String(ans + 1), String(k - 1)]),
          hint: `Podeli obe strane sa ${a}, pa dodaj 1.`,
          explanation: `x − 1 > ${k - 1} ⇒ x > ${k}. Najmanji ceo broj veći od ${k} je ${ans}.`
        };
      }],
      11: () => {
        const k = pickOne([-4, -3, 2, 3, 4, 6]);
        let n = randInt(2, 9);
        while (n === Math.abs(k) || n === 5) n = randInt(2, 9);
        return {
          id: `dyn_8_11_${k}_${n}`, grade: 8, diff: 11, topic: 'Paralelne prave',
          question: `Za koje k je prava y = kx + ${n} paralelna pravoj y = ${fmtNum(k)}x − 5?`,
          ...makeOptions(`k = ${fmtNum(k)}`, [`k = ${fmtNum(-k)}`, `k = ${n}`, 'k = −5']),
          hint: 'Paralelne prave imaju isti koeficijent pravca.',
          explanation: `Prave su paralelne kada su im nagibi jednaki, dakle k = ${fmtNum(k)}.`
        };
      },
      12: () => {
        const r = randInt(2, 7);
        const w3 = 4 * r === 2 * r * r ? 3 * r * r : 4 * r;
        return {
          id: `dyn_8_12_${r}`, grade: 8, diff: 12, topic: 'Lopta',
          question: `Kolika je površina lopte poluprečnika ${r} cm?`,
          ...makeOptions(`${4 * r * r}π cm²`, [`${r * r}π cm²`, `${2 * r * r}π cm²`, `${w3}π cm²`]),
          hint: 'Površina lopte je P = 4 · r² · π.',
          explanation: `P = 4 · ${r}² · π = ${4 * r * r}π cm².`
        };
      },
      13: () => {
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
        const [r, h, s] = pickOne(triples);
        return {
          id: `dyn_8_13_${r}_${s}`, grade: 8, diff: 13, topic: 'Kupa',
          question: `Izvodnica kupe je ${s} cm, a poluprečnik osnove ${r} cm. Kolika je visina kupe?`,
          ...makeOptions(`${h} cm`, [`${s - r === h ? h + 4 : s - r} cm`, `${h + 2} cm`, `${h - 1} cm`]),
          hint: 'Primenimo Pitagorinu teoremu: H = √(s² − r²).',
          explanation: `H = √(${s}² − ${r}²) = √${h * h} = ${h} cm.`
        };
      },
      14: () => {
        const r = pickOne([3, 6, 9]), h = randInt(5, 11);
        const v = (r * r * h) / 3;
        const w2 = r * h === v ? v * 2 : r * h;
        return {
          id: `dyn_8_14_${r}_${h}`, grade: 8, diff: 14, topic: 'Zapremina kupe',
          question: `Kolika je zapremina kupe poluprečnika ${r} cm i visine ${h} cm?`,
          ...makeOptions(`${v}π cm³`, [`${v * 3}π cm³`, `${w2}π cm³`, `${v + 15}π cm³`]),
          hint: 'V = (r² · π · H) / 3.',
          explanation: `V = (${r}² · π · ${h}) / 3 = ${v}π cm³.`
        };
      },
      15: () => {
        const k = randInt(2, 5), n = randInt(1, 6);
        const x1 = 1, y1 = k * x1 - n;
        const x2 = 3, y2 = k * x2 - n;
        return {
          id: `dyn_8_15_${k}_${n}`, grade: 8, diff: 15, topic: 'Jednačina prave',
          question: `Prava prolazi kroz tačke A(${x1}, ${fmtNum(y1)}) i B(${x2}, ${fmtNum(y2)}). Koja je njena jednačina?`,
          ...makeOptions(
            `y = ${fmtXTerm(k)} − ${n}`,
            [`y = ${fmtXTerm(k)} + ${n}`, `y = ${fmtXTerm(k + 1)} − ${n}`, `y = ${fmtXTerm(k - 1)} + ${n}`]
          ),
          hint: `Nagib je k = (${fmtNum(y2)} − (${fmtNum(y1)})) / (${x2} − ${x1}).`,
          explanation: `k = ${(y2 - y1) / (x2 - x1)}. Uvrštavanjem A(${x1}, ${fmtNum(y1)}) dobijamo n = −${n}, pa je y = ${fmtXTerm(k)} − ${n}.`
        };
      }
    }
  };

  window.MathQuizUtils = { randInt, pickOne, gcd, fmtNum, fmtSati, fmtXTerm, makeOptions };
  window.DYNAMIC_GENERATORS = DYNAMIC_GENERATORS;
})();
