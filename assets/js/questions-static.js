/* ============================================================
   Matematički milioner — Statička banka zadataka (151 zadatak, 5–8. razred)
   ============================================================ */
window.QUESTION_BANK = [
  // ==================== 5. RAZRED (15) ====================
  {
    id: 'g5_1', grade: 5, diff: 1, topic: 'Redosled računskih operacija',
    question: 'Koliko iznosi 15 + 28 · 0?',
    options: ['0', '15', '28', '43'],
    correct: 1,
    hint: 'Pazi na redosled operacija: množenje uvek ide pre sabiranja!',
    explanation: 'Prvo množimo 28 · 0 = 0, a zatim sabiramo 15 + 0 = 15.'
  },
  {
    id: 'g5_2', grade: 5, diff: 2, topic: 'Deljivost brojeva',
    question: 'Koji od sledećih brojeva je deljiv i sa 2 i sa 5?',
    options: ['125', '134', '140', '152'],
    correct: 2,
    hint: 'Broj je deljiv i sa 2 i sa 5 ako je deljiv sa 10, odnosno završava se određenom cifrom.',
    explanation: 'Broj je deljiv i sa 2 i sa 5 ako mu je poslednja cifra 0. Od ponuđenih, to je 140.'
  },
  {
    id: 'g5_3', grade: 5, diff: 3, topic: 'Geometrija — Uglovi',
    question: 'Koliki je zbir unutrašnjih uglova svakog trougla?',
    options: ['90°', '180°', '270°', '360°'],
    correct: 1,
    hint: 'To je jednako opruženom uglu.',
    explanation: 'Zbir unutrašnjih uglova u svakom trouglu iznosi tačno 180°.'
  },
  {
    id: 'g5_4', grade: 5, diff: 4, topic: 'Obim kvadrata',
    question: 'Ako je obim kvadrata 36 cm, kolika je dužina njegove stranice?',
    options: ['6 cm', '8 cm', '9 cm', '12 cm'],
    correct: 2,
    hint: 'Kvadrat ima 4 jednake stranice, pa obim podeli sa 4.',
    explanation: 'O = 4 · a, pa je a = 36 : 4 = 9 cm.'
  },
  {
    id: 'g5_5', grade: 5, diff: 5, topic: 'Razlomci',
    question: 'Koliko iznosi 3/4 od broja 60?',
    options: ['40', '45', '48', '50'],
    correct: 1,
    hint: 'Prvo nađi jednu četvrtinu od 60, pa to pomnoži sa 3.',
    explanation: '60 : 4 = 15 (to je 1/4), a zatim 15 · 3 = 45.'
  },
  {
    id: 'g5_6', grade: 5, diff: 6, topic: 'Jednačine',
    question: 'Reši jednačinu: 3x − 7 = 14.',
    options: ['x = 5', 'x = 6', 'x = 7', 'x = 8'],
    correct: 2,
    hint: 'Prebaci −7 na desnu stranu kao +7, pa podeli sa 3.',
    explanation: '3x = 14 + 7 ⇒ 3x = 21 ⇒ x = 21 : 3 = 7.'
  },
  {
    id: 'g5_7', grade: 5, diff: 7, topic: 'Decimalni brojevi',
    question: 'Koliko iznosi 0,25 + 1,75 · 2?',
    options: ['3,5', '3,75', '4', '4,25'],
    correct: 1,
    hint: 'Prvo pomnoži 1,75 sa 2, pa tek onda dodaj 0,25.',
    explanation: '1,75 · 2 = 3,5, a zatim 0,25 + 3,5 = 3,75.'
  },
  {
    id: 'g5_8', grade: 5, diff: 8, topic: 'NZD',
    question: 'Koliki je najveći zajednički delilac (NZD) brojeva 24 i 36?',
    options: ['6', '8', '12', '18'],
    correct: 2,
    hint: 'Oba broja su deljiva sa 6, ali postoji još veći broj koji deli i 24 i 36.',
    explanation: '24 = 2 · 12 i 36 = 3 · 12, a 2 i 3 su uzajamno prosti, pa je NZD(24, 36) = 12.'
  },
  {
    id: 'g5_9', grade: 5, diff: 9, topic: 'Prosti brojevi',
    question: 'Koji je najmanji prost broj?',
    options: ['0', '1', '2', '3'],
    correct: 2,
    hint: 'Broj 1 nije ni prost ni složen jer ima samo jednog delioca. Postoji jedan paran prost broj!',
    explanation: 'Broj 2 je najmanji prost broj i ujedno jedini paran prost broj (deljiv je samo sa 1 i sa samim sobom).'
  },
  {
    id: 'g5_10', grade: 5, diff: 10, topic: 'Površina i merne jedinice',
    question: 'Kolika je površina pravougaonika čije su stranice 12 cm i 50 mm?',
    options: ['60 cm²', '600 cm²', '62 cm²', '120 cm²'],
    correct: 0,
    hint: 'Pazi na jedinice! Pretvori 50 mm u centimetre pre množenja.',
    explanation: '50 mm = 5 cm. Površina je P = a · b = 12 cm · 5 cm = 60 cm².'
  },
  {
    id: 'g5_11', grade: 5, diff: 11, topic: 'Komplementni uglovi',
    question: 'Koliki je komplementan ugao uglu od 37°?',
    options: ['43°', '53°', '63°', '143°'],
    correct: 1,
    hint: 'Komplementni uglovi zajedno čine prav ugao (90°).',
    explanation: 'Zbir komplementnih uglova je 90°, pa je 90° − 37° = 53°.'
  },
  {
    id: 'g5_12', grade: 5, diff: 12, topic: 'Tekstualni zadatak',
    question: 'Automobil za 2 sata pređe 150 km stalnom brzinom. Koliko kilometara će preći za 3,5 sata?',
    options: ['225 km', '250 km', '262,5 km', '275 km'],
    correct: 2,
    hint: 'Prvo izračunaj koliko pređe za 1 sat (75 km), pa pomnoži sa 3,5.',
    explanation: 'Brzina je 150 : 2 = 75 km/h. Za 3,5 sata pređe 75 · 3,5 = 262,5 km.'
  },
  {
    id: 'g5_13', grade: 5, diff: 13, topic: 'Oduzimanje razlomaka',
    question: 'Koliko iznosi razlika 5/6 − 3/8?',
    options: ['2/24', '7/24', '11/24', '1/2'],
    correct: 2,
    hint: 'Najmanji zajednički imenilac za 6 i 8 je 24.',
    explanation: '5/6 − 3/8 = 20/24 − 9/24 = 11/24.'
  },
  {
    id: 'g5_14', grade: 5, diff: 14, topic: 'Kombinatorika',
    question: 'Koliko različitih trocifrenih brojeva može da se napiše ciframa 1, 2 i 3 bez ponavljanja cifara?',
    options: ['3', '6', '9', '12'],
    correct: 1,
    hint: 'Za prvu cifru imaš 3 izbora, za drugu 2, a za treću 1 izbor.',
    explanation: 'Broj mogućih rasporeda je 3 · 2 · 1 = 6 (123, 132, 213, 231, 312, 321).'
  },
  {
    id: 'g5_15', grade: 5, diff: 15, topic: 'Logički zadatak',
    question: 'Zbir tri uzastopna prirodna broja je 78. Koji je najveći od ta tri broja?',
    options: ['25', '26', '27', '28'],
    correct: 2,
    hint: 'Podeli 78 sa 3 da dobiješ srednji od ta tri broja, pa dodaj 1 za najveći.',
    explanation: 'Srednji broj je 78 : 3 = 26, pa su brojevi 25, 26 i 27. Najveći je 27.'
  },

  // ==================== 6. RAZRED (15) ====================
  {
    id: 'g6_1', grade: 6, diff: 1, topic: 'Celi brojevi',
    question: 'Koliko iznosi (−8) + 13?',
    options: ['−21', '−5', '5', '21'],
    correct: 2,
    hint: 'Sabiramo brojeve različitih znakova: oduzmi manju apsolutnu vrednost od veće.',
    explanation: '13 − 8 = 5, a pošto je 13 veće po apsolutnoj vrednosti, znak je pozitivan: +5.'
  },
  {
    id: 'g6_2', grade: 6, diff: 2, topic: 'Množenje celih brojeva',
    question: 'Koliko iznosi (−4) · (−7)?',
    options: ['−28', '−11', '11', '28'],
    correct: 3,
    hint: 'Proizvod dva negativna broja je uvek pozitivan broj.',
    explanation: 'Minus puta minus daje plus: (−4) · (−7) = +28.'
  },
  {
    id: 'g6_3', grade: 6, diff: 3, topic: 'Apsolutna vrednost',
    question: 'Kolika je apsolutna vrednost broja −19?',
    options: ['−19', '0', '19', '1/19'],
    correct: 2,
    hint: 'Apsolutna vrednost je rastojanje broja od nule na brojevnoj pravoj.',
    explanation: 'Apsolutna vrednost je uvek nenegativna: |−19| = 19.'
  },
  {
    id: 'g6_4', grade: 6, diff: 4, topic: 'Jednačine sa celim brojevima',
    question: 'Ako je 2x + 10 = 4, koliko iznosi x?',
    options: ['−7', '−3', '3', '7'],
    correct: 1,
    hint: 'Prvo izračunaj 4 − 10, pa dobijeni negativni broj podeli sa 2.',
    explanation: '2x = 4 − 10 ⇒ 2x = −6 ⇒ x = −3.'
  },
  {
    id: 'g6_5', grade: 6, diff: 5, topic: 'Stepenovanje',
    question: 'Koliko iznosi (−2)³?',
    options: ['−8', '−6', '6', '8'],
    correct: 0,
    hint: 'Pomnoži (−2) · (−2) · (−2). Neparan stepen negativnog broja ostaje negativan.',
    explanation: '(−2)³ = (−2) · (−2) · (−2) = 4 · (−2) = −8.'
  },
  {
    id: 'g6_6', grade: 6, diff: 6, topic: 'Suplementni uglovi',
    question: 'Koliki je suplementan ugao uglu od 115°?',
    options: ['55°', '65°', '75°', '85°'],
    correct: 1,
    hint: 'Zbir suplementnih uglova je 180°.',
    explanation: '180° − 115° = 65°.'
  },
  {
    id: 'g6_7', grade: 6, diff: 7, topic: 'Četvorougao',
    question: 'Koji četvorougao ima sve četiri stranice jednake, a uglovi mu ne moraju biti pravi?',
    options: ['Pravougaonik', 'Trapez', 'Romb', 'Deltoid'],
    correct: 2,
    hint: 'Izgleda kao „nakrivljeni“ kvadrat.',
    explanation: 'Romb je paralelogram čije su sve četiri stranice jednake dužine.'
  },
  {
    id: 'g6_8', grade: 6, diff: 8, topic: 'Sabiranje i oduzimanje celih brojeva',
    question: 'Izračunaj: −15 − (−9) + (−4).',
    options: ['−28', '−10', '−2', '10'],
    correct: 1,
    hint: 'Oduzimanje negativnog broja (−(−9)) postaje +9.',
    explanation: '−15 + 9 − 4 = −6 − 4 = −10.'
  },
  {
    id: 'g6_9', grade: 6, diff: 9, topic: 'Uglovi trougla i razmera',
    question: 'Ako su uglovi trougla u razmeri 2 : 3 : 4, koliki je najveći ugao tog trougla?',
    options: ['60°', '72°', '80°', '90°'],
    correct: 2,
    hint: 'Saberi delove 2 + 3 + 4 = 9, podeli 180° sa 9, pa pomnoži sa 4.',
    explanation: '2k + 3k + 4k = 180° ⇒ 9k = 180° ⇒ k = 20°. Najveći ugao je 4 · 20° = 80°.'
  },
  {
    id: 'g6_10', grade: 6, diff: 10, topic: 'Proporcija',
    question: 'Reši proporciju: x : 12 = 5 : 4.',
    options: ['x = 10', 'x = 14', 'x = 15', 'x = 16'],
    correct: 2,
    hint: 'Proizvod spoljašnjih članova jednak je proizvodu unutrašnjih: 4x = 12 · 5.',
    explanation: '4 · x = 12 · 5 ⇒ 4x = 60 ⇒ x = 15.'
  },
  {
    id: 'g6_11', grade: 6, diff: 11, topic: 'Površina trougla',
    question: 'Kolika je površina trougla čija je osnovica 14 cm, a odgovarajuća visina 9 cm?',
    options: ['46 cm²', '63 cm²', '112 cm²', '126 cm²'],
    correct: 1,
    hint: 'Ne zaboravi da proizvod osnovice i visine podeliš sa 2!',
    explanation: 'P = (a · h) / 2 = (14 · 9) / 2 = 7 · 9 = 63 cm².'
  },
  {
    id: 'g6_12', grade: 6, diff: 12, topic: 'Obrnuta proporcionalnost',
    question: 'Ako 6 radnika završi posao za 10 dana, za koliko dana će isti posao završiti 4 radnika?',
    options: ['6 dana', '12 dana', '15 dana', '18 dana'],
    correct: 2,
    hint: 'Manje radnika znači VIŠE dana — ovo je obrnuta proporcionalnost!',
    explanation: 'Ukupan rad je 6 · 10 = 60 radnih dana. Za 4 radnika potrebno je 60 : 4 = 15 dana.'
  },
  {
    id: 'g6_13', grade: 6, diff: 13, topic: 'Deljenje racionalnih brojeva',
    question: 'Koliko iznosi (−3/4) : (9/8)?',
    options: ['−2/3', '−3/2', '−27/32', '2/3'],
    correct: 0,
    hint: 'Deljenje razlomkom pretvara se u množenje njegovom recipročnom vrednošću (8/9).',
    explanation: '(−3/4) · (8/9) = −24/36, što posle skraćivanja sa 12 daje −2/3.'
  },
  {
    id: 'g6_14', grade: 6, diff: 14, topic: 'Četvorougao',
    question: 'Koliki je zbir unutrašnjih uglova svakog četvorougla?',
    options: ['180°', '270°', '360°', '540°'],
    correct: 2,
    hint: 'Dijagonala deli svaki četvorougao na dva trougla.',
    explanation: 'Pošto se četvorougao može podeliti na 2 trougla, zbir uglova je 2 · 180° = 360°.'
  },
  {
    id: 'g6_15', grade: 6, diff: 15, topic: 'Površina trapeza',
    question: 'Kolika je površina trapeza čije su osnovice 11 cm i 7 cm, a visina 6 cm?',
    options: ['48 cm²', '54 cm²', '66 cm²', '108 cm²'],
    correct: 1,
    hint: 'Formula je srednja linija puta visina: ((a + b) / 2) · h.',
    explanation: 'P = ((11 + 7) / 2) · 6 = 9 · 6 = 54 cm².'
  },

  // ==================== 7. RAZRED (15) ====================
  {
    id: 'g7_1', grade: 7, diff: 1, topic: 'Kvadratni koren',
    question: 'Koliko iznosi √144?',
    options: ['11', '12', '13', '14'],
    correct: 1,
    hint: 'Koji pozitivan broj pomnožen samim sobom daje 144?',
    explanation: '12 · 12 = 144, pa je √144 = 12.'
  },
  {
    id: 'g7_2', grade: 7, diff: 2, topic: 'Procenti',
    question: 'Koliko iznosi 25% od broja 240?',
    options: ['48', '50', '60', '80'],
    correct: 2,
    hint: '25% je tačno jedna četvrtina.',
    explanation: '25% = 1/4, pa je 240 : 4 = 60.'
  },
  {
    id: 'g7_3', grade: 7, diff: 3, topic: 'Pitagorina teorema',
    question: 'Ako su katete pravouglog trougla 6 cm i 8 cm, kolika je dužina hipotenuze?',
    options: ['9 cm', '10 cm', '12 cm', '14 cm'],
    correct: 1,
    hint: 'Primenimo c² = a² + b²: 36 + 64 = 100.',
    explanation: 'c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.'
  },
  {
    id: 'g7_4', grade: 7, diff: 4, topic: 'Polinomi',
    question: 'Pojednostavi izraz: 3(2x − 5) − 4x.',
    options: ['2x − 5', '2x − 15', '10x − 15', '2x + 15'],
    correct: 1,
    hint: 'Pomnoži trojkom oba člana u zagradi, pa oduzmi 4x.',
    explanation: '3(2x − 5) − 4x = 6x − 15 − 4x = 2x − 15.'
  },
  {
    id: 'g7_5', grade: 7, diff: 5, topic: 'Kvadrat binoma',
    question: 'Koliko iznosi (a + 3)²?',
    options: ['a² + 9', 'a² + 3a + 9', 'a² + 6a + 9', 'a² + 6a + 6'],
    correct: 2,
    hint: 'Ne zaboravi dvostruki prvi puta drugi: (a + b)² = a² + 2ab + b².',
    explanation: '(a + 3)² = a² + 2 · a · 3 + 3² = a² + 6a + 9.'
  },
  {
    id: 'g7_6', grade: 7, diff: 6, topic: 'Obim kruga',
    question: 'Koliki je obim kruga čiji je poluprečnik r = 5 cm?',
    options: ['5π cm', '10π cm', '25π cm', '50π cm'],
    correct: 1,
    hint: 'Formula za obim kruga je O = 2 · r · π.',
    explanation: 'O = 2 · 5 · π = 10π cm.'
  },
  {
    id: 'g7_7', grade: 7, diff: 7, topic: 'Operacije sa korenima',
    question: 'Koliko iznosi √50 − √18?',
    options: ['√32', '2√2', '3√2', '4√2'],
    correct: 1,
    hint: 'Izvuci cele brojeve ispred korena: 50 = 25 · 2, a 18 = 9 · 2.',
    explanation: '√50 − √18 = 5√2 − 3√2 = 2√2.'
  },
  {
    id: 'g7_8', grade: 7, diff: 8, topic: 'Procentni račun',
    question: 'Cena jakne od 8.000 RSD snižena je za 15%. Kolika je nova cena?',
    options: ['6.500 RSD', '6.800 RSD', '7.000 RSD', '7.200 RSD'],
    correct: 1,
    hint: '10% od 8.000 je 800, a 5% je 400, pa je popust ukupno 1.200 RSD.',
    explanation: '15% od 8.000 je 1.200 RSD, pa je nova cena 8.000 − 1.200 = 6.800 RSD.'
  },
  {
    id: 'g7_9', grade: 7, diff: 9, topic: 'Mnogougao',
    question: 'Koliki je zbir unutrašnjih uglova pravilnog šestougla?',
    options: ['540°', '640°', '720°', '900°'],
    correct: 2,
    hint: 'Formula za zbir uglova n-tougla je (n − 2) · 180°.',
    explanation: 'Za n = 6 dobijamo (6 − 2) · 180° = 4 · 180° = 720°.'
  },
  {
    id: 'g7_10', grade: 7, diff: 10, topic: 'Razlika kvadrata',
    question: 'Rastavi na činioce izraz: x² − 49.',
    options: ['(x − 7)²', '(x + 7)²', '(x − 7)(x + 7)', '(x − 49)(x + 1)'],
    correct: 2,
    hint: 'Prepoznaj razliku kvadrata: a² − b² = (a − b)(a + b).',
    explanation: 'Pošto je 49 = 7², dobijamo x² − 7² = (x − 7)(x + 7).'
  },
  {
    id: 'g7_11', grade: 7, diff: 11, topic: 'Primena Pitagorine teoreme',
    question: 'Kolika je dužina dijagonale kvadrata čija je stranica 6 cm?',
    options: ['6 cm', '6√2 cm', '6√3 cm', '12 cm'],
    correct: 1,
    hint: 'Dijagonala kvadrata je d = a√2.',
    explanation: 'd = √(6² + 6²) = √(2 · 36) = 6√2 cm.'
  },
  {
    id: 'g7_12', grade: 7, diff: 12, topic: 'Površina kruga',
    question: 'Kolika je površina kruga čiji je prečnik 12 cm?',
    options: ['12π cm²', '24π cm²', '36π cm²', '144π cm²'],
    correct: 2,
    hint: 'Pazi! Dat je prečnik (12 cm), pa je poluprečnik upola manji (6 cm).',
    explanation: 'Poluprečnik je r = 12 : 2 = 6 cm, pa je P = r²π = 6²π = 36π cm².'
  },
  {
    id: 'g7_13', grade: 7, diff: 13, topic: 'Algebarski izrazi',
    question: 'Ako je a − b = 5 i a + b = 9, koliko iznosi a² − b²?',
    options: ['14', '36', '45', '56'],
    correct: 2,
    hint: 'Ne moraš da tražiš a i b posebno — samo iskoristi formulu za razliku kvadrata!',
    explanation: 'a² − b² = (a − b)(a + b) = 5 · 9 = 45.'
  },
  {
    id: 'g7_14', grade: 7, diff: 14, topic: 'Jednakostranični trougao',
    question: 'Kolika je dužina visine jednakostraničnog trougla čija je stranica 8 cm?',
    options: ['4 cm', '4√2 cm', '4√3 cm', '8√3 cm'],
    correct: 2,
    hint: 'Formula za visinu jednakostraničnog trougla je h = (a√3) / 2.',
    explanation: 'h = (8√3) / 2 = 4√3 cm.'
  },
  {
    id: 'g7_15', grade: 7, diff: 15, topic: 'Dijagonale mnogougla',
    question: 'Koliko ukupno dijagonala ima pravilan osmougao?',
    options: ['16', '20', '24', '28'],
    correct: 1,
    hint: 'Formula za ukupan broj dijagonala je Dn = n(n − 3) / 2.',
    explanation: 'Za n = 8: D₈ = 8 · (8 − 3) / 2 = 8 · 5 / 2 = 20 dijagonala.'
  },

  // ==================== 8. RAZRED (15) ====================
  {
    id: 'g8_1', grade: 8, diff: 1, topic: 'Linearna funkcija',
    question: 'Koja od sledećih tačaka pripada grafiku funkcije y = 2x − 3?',
    options: ['(2, 3)', '(4, 5)', '(3, 4)', '(1, 1)'],
    correct: 1,
    hint: 'Uvrsti x-koordinatu u formulu 2x − 3 i proveri da li dobijaš y-koordinatu.',
    explanation: 'Za x = 4 dobijamo y = 2 · 4 − 3 = 8 − 3 = 5, pa tačka (4, 5) pripada grafiku.'
  },
  {
    id: 'g8_2', grade: 8, diff: 2, topic: 'Geometrijska tela — Kocka',
    question: 'Kolika je zapremina kocke čija je ivica 4 cm?',
    options: ['16 cm³', '48 cm³', '64 cm³', '96 cm³'],
    correct: 2,
    hint: 'Zapremina kocke je V = a³.',
    explanation: 'V = 4³ = 4 · 4 · 4 = 64 cm³.'
  },
  {
    id: 'g8_3', grade: 8, diff: 3, topic: 'Linearna funkcija',
    question: 'Koliki je koeficijent pravca prave y = −3x + 7?',
    options: ['−3', '3', '7', '−7'],
    correct: 0,
    hint: 'U jednačini y = kx + n, koeficijent pravca je broj uz x.',
    explanation: 'Koeficijent pravca k je broj koji množi x, dakle k = −3.'
  },
  {
    id: 'g8_4', grade: 8, diff: 4, topic: 'Sistemi linearnih jednačina',
    question: 'Koje je rešenje sistema jednačina: x + y = 10 i x − y = 4?',
    options: ['x = 6, y = 4', 'x = 7, y = 3', 'x = 8, y = 2', 'x = 5, y = 5'],
    correct: 1,
    hint: 'Saberi levu stranu sa levom i desnu sa desnom: 2x = 14.',
    explanation: 'Sabiranjem jednačina dobijamo 2x = 14 ⇒ x = 7, a zatim y = 10 − 7 = 3.'
  },
  {
    id: 'g8_5', grade: 8, diff: 5, topic: 'Površina kocke',
    question: 'Kolika je površina kocke čija je ivica 5 cm?',
    options: ['100 cm²', '125 cm²', '150 cm²', '175 cm²'],
    correct: 2,
    hint: 'Kocka ima 6 jednakih kvadratnih strana: P = 6 · a².',
    explanation: 'P = 6 · 5² = 6 · 25 = 150 cm².'
  },
  {
    id: 'g8_6', grade: 8, diff: 6, topic: 'Nula linearne funkcije',
    question: 'U kojoj tački grafik funkcije y = 4x − 8 seče x-osu?',
    options: ['(0, −8)', '(2, 0)', '(−2, 0)', '(4, 0)'],
    correct: 1,
    hint: 'Na x-osi je uvek y = 0, pa reši 4x − 8 = 0.',
    explanation: 'Postavljamo y = 0: 4x − 8 = 0 ⇒ 4x = 8 ⇒ x = 2. Tačka preseka je (2, 0).'
  },
  {
    id: 'g8_7', grade: 8, diff: 7, topic: 'Sličnost trouglova',
    question: 'Ako su dva trougla slična sa koeficijentom sličnosti k = 3, u kom odnosu su njihove površine?',
    options: ['3 : 1', '6 : 1', '9 : 1', '27 : 1'],
    correct: 2,
    hint: 'Odnos površina sličnih figura jednak je kvadratu koeficijenta sličnosti (k²).',
    explanation: 'P₁ : P₂ = k² = 3² = 9 : 1.'
  },
  {
    id: 'g8_8', grade: 8, diff: 8, topic: 'Valjak',
    question: 'Kolika je zapremina valjka poluprečnika baze 3 cm i visine 5 cm?',
    options: ['15π cm³', '30π cm³', '45π cm³', '75π cm³'],
    correct: 2,
    hint: 'Formula za zapreminu valjka je V = r² · π · H.',
    explanation: 'V = 3² · π · 5 = 9 · 5 · π = 45π cm³.'
  },
  {
    id: 'g8_9', grade: 8, diff: 9, topic: 'Kvadar — Dijagonala',
    question: 'Kolika je prostorna dijagonala kvadra čije su ivice 3 cm, 4 cm i 12 cm?',
    options: ['13 cm', '14 cm', '15 cm', '19 cm'],
    correct: 0,
    hint: 'D = √(a² + b² + c²): 9 + 16 + 144 = 169.',
    explanation: 'D = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 cm.'
  },
  {
    id: 'g8_10', grade: 8, diff: 10, topic: 'Piramida',
    question: 'Kolika je zapremina pravilne četvorostrane piramide osnovne ivice 6 cm i visine 5 cm?',
    options: ['30 cm³', '60 cm³', '90 cm³', '180 cm³'],
    correct: 1,
    hint: 'Zapremina piramide je V = (B · H) / 3, gde je baza kvadrat površine 36 cm².',
    explanation: 'B = 6² = 36 cm², pa je V = (36 · 5) / 3 = 12 · 5 = 60 cm³.'
  },
  {
    id: 'g8_11', grade: 8, diff: 11, topic: 'Paralelne prave',
    question: 'Za koju vrednost parametra k je prava y = kx + 2 paralelna pravoj y = 5x − 9?',
    options: ['k = −5', 'k = 2', 'k = 5', 'k = −9'],
    correct: 2,
    hint: 'Paralelne prave imaju isti koeficijent pravca!',
    explanation: 'Dve prave su paralelne ako i samo ako su im koeficijenti pravca jednaki, dakle k = 5.'
  },
  {
    id: 'g8_12', grade: 8, diff: 12, topic: 'Lopta',
    question: 'Kolika je površina lopte čiji je poluprečnik 3 cm?',
    options: ['12π cm²', '24π cm²', '36π cm²', '48π cm²'],
    correct: 2,
    hint: 'Površina lopte iznosi P = 4 · r² · π.',
    explanation: 'P = 4 · 3² · π = 4 · 9 · π = 36π cm².'
  },
  {
    id: 'g8_13', grade: 8, diff: 13, topic: 'Kupa',
    question: 'Izvodnica prave kupe je 13 cm, a poluprečnik osnove 5 cm. Kolika je visina kupe?',
    options: ['8 cm', '10 cm', '11 cm', '12 cm'],
    correct: 3,
    hint: 'Poluprečnik, visina i izvodnica čine pravougli trougao: s² = r² + H².',
    explanation: 'H = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.'
  },
  {
    id: 'g8_14', grade: 8, diff: 14, topic: 'Zapremina kupe',
    question: 'Kolika je zapremina kupe poluprečnika 6 cm i visine 10 cm?',
    options: ['60π cm³', '120π cm³', '180π cm³', '360π cm³'],
    correct: 1,
    hint: 'Zapremina kupe je trećina zapremine valjka: V = (r² · π · H) / 3.',
    explanation: 'V = (6² · π · 10) / 3 = (360π) / 3 = 120π cm³.'
  },
  {
    id: 'g8_15', grade: 8, diff: 15, topic: 'Jednačina prave kroz dve tačke',
    question: 'Prava prolazi kroz tačke A(1, 3) i B(3, 11). Koja je njena jednačina?',
    options: ['y = 4x − 1', 'y = 4x + 1', 'y = 3x + 2', 'y = 2x + 5'],
    correct: 0,
    hint: 'Izračunaj nagib k = (11 − 3) / (3 − 1) = 4, pa proveri za tačku A(1, 3).',
    explanation: 'k = (11 − 3) / (3 − 1) = 8 / 2 = 4. Iz 3 = 4 · 1 + n sledi n = −1, pa je y = 4x − 1.'
  },
  // ==================== 5. RAZRED — DODATNI ZADACI (15) ====================
  {
    id: 'g5_16', grade: 5, diff: 1, topic: 'Redosled računskih operacija',
    question: 'Koliko iznosi 100 − 36 : 4?',
    options: ['16', '81', '91', '96'],
    correct: 2,
    hint: 'Deljenje uvek ima prednost u odnosu na oduzimanje.',
    explanation: 'Prvo podelimo 36 : 4 = 9, a zatim oduzmemo 100 − 9 = 91.'
  },
  {
    id: 'g5_17', grade: 5, diff: 2, topic: 'Deljivost brojeva',
    question: 'Koji je od sledećih brojeva deljiv sa 3?',
    options: ['124', '235', '342', '415'],
    correct: 2,
    hint: 'Broj je deljiv sa 3 ako je zbir njegovih cifara deljiv sa 3.',
    explanation: 'Zbir cifara broja 342 je 3 + 4 + 2 = 9, što je deljivo sa 3.'
  },
  {
    id: 'g5_18', grade: 5, diff: 3, topic: 'Geometrija — Uglovi',
    question: 'Kako se zove ugao koji je veći od 90°, a manji od 180°?',
    options: ['Oštar ugao', 'Prav ugao', 'Tup ugao', 'Opružen ugao'],
    correct: 2,
    hint: 'Oštar je manji od 90°, prav je tačno 90°, a ovaj je između pravog i opruženog.',
    explanation: 'Svaki ugao između 90° i 180° naziva se tup ugao.'
  },
  {
    id: 'g5_19', grade: 5, diff: 4, topic: 'Obim pravougaonika',
    question: 'Koliki je obim pravougaonika čije su stranice 8 cm i 5 cm?',
    options: ['13 cm', '26 cm', '40 cm', '30 cm'],
    correct: 1,
    hint: 'Pravougaonik ima po dve jednake stranice: O = 2 · (a + b).',
    explanation: 'O = 2 · (8 + 5) = 2 · 13 = 26 cm.'
  },
  {
    id: 'g5_20', grade: 5, diff: 5, topic: 'Razlomci',
    question: 'Koliko iznosi 2/5 od broja 45?',
    options: ['15', '18', '20', '25'],
    correct: 1,
    hint: 'Podeli 45 sa 5 da dobiješ jednu petinu, pa pomnoži sa 2.',
    explanation: '45 : 5 = 9 (jedna petina), pa je 9 · 2 = 18.'
  },
  {
    id: 'g5_21', grade: 5, diff: 6, topic: 'Jednačine',
    question: 'Reši jednačinu: 4x + 5 = 37.',
    options: ['x = 6', 'x = 7', 'x = 8', 'x = 9'],
    correct: 2,
    hint: 'Prvo oduzmi 5 od 37, pa dobijeni broj podeli sa 4.',
    explanation: '4x = 37 − 5 ⇒ 4x = 32 ⇒ x = 32 : 4 = 8.'
  },
  {
    id: 'g5_22', grade: 5, diff: 7, topic: 'Decimalni brojevi',
    question: 'Koliko iznosi 3,6 − 0,4 · 5?',
    options: ['1,6', '2,6', '16', '1,2'],
    correct: 0,
    hint: 'Prvo pomnoži 0,4 sa 5, pa tek onda oduzmi od 3,6.',
    explanation: '0,4 · 5 = 2, a zatim 3,6 − 2 = 1,6.'
  },
  {
    id: 'g5_23', grade: 5, diff: 8, topic: 'NZS',
    question: 'Koliki je najmanji zajednički sadržalac (NZS) brojeva 12 i 18?',
    options: ['6', '24', '36', '72'],
    correct: 2,
    hint: 'Traži najmanji broj koji je deljiv i sa 12 i sa 18.',
    explanation: 'Sadržaoci broja 18 su 18, 36, 54... Broj 36 je deljiv i sa 12, pa je NZS(12, 18) = 36.'
  },
  {
    id: 'g5_24', grade: 5, diff: 9, topic: 'Prosti brojevi',
    question: 'Koji od sledećih brojeva je prost broj?',
    options: ['21', '27', '29', '33'],
    correct: 2,
    hint: 'Tri ponuđena broja su deljiva sa 3. Pronađi onaj koji nije!',
    explanation: '21 = 3·7, 27 = 3·9, 33 = 3·11, dok je 29 deljiv samo sa 1 i sa samim sobom.'
  },
  {
    id: 'g5_25', grade: 5, diff: 10, topic: 'Površina kvadrata',
    question: 'Kolika je površina kvadrata čiji je obim 28 cm?',
    options: ['14 cm²', '28 cm²', '49 cm²', '56 cm²'],
    correct: 2,
    hint: 'Prvo iz obima nađi stranicu kvadrata (a = 28 : 4), pa izračunaj P = a².',
    explanation: 'Stranica kvadrata je a = 28 : 4 = 7 cm, pa je površina P = 7 · 7 = 49 cm².'
  },
  {
    id: 'g5_26', grade: 5, diff: 11, topic: 'Uglovi trougla',
    question: 'Dva ugla trougla su 48° i 67°. Koliki je treći ugao tog trougla?',
    options: ['55°', '65°', '75°', '85°'],
    correct: 1,
    hint: 'Saberi poznata dva ugla i oduzmi ih od 180°.',
    explanation: '48° + 67° = 115°, pa je treći ugao 180° − 115° = 65°.'
  },
  {
    id: 'g5_27', grade: 5, diff: 12, topic: 'Tekstualni zadatak',
    question: 'Marko je kupio 3 sveske po 120 RSD i 2 olovke po 65 RSD. Koliki kusur dobija ako plati novčanicom od 1.000 RSD?',
    options: ['490 RSD', '510 RSD', '520 RSD', '590 RSD'],
    correct: 1,
    hint: 'Izračunaj ukupan račun (360 + 130), pa ga oduzmi od 1.000.',
    explanation: '3 · 120 + 2 · 65 = 360 + 130 = 490 RSD. Kusur je 1.000 − 490 = 510 RSD.'
  },
  {
    id: 'g5_28', grade: 5, diff: 13, topic: 'Sabiranje razlomaka',
    question: 'Koliko iznosi zbir 3/4 + 5/6?',
    options: ['8/10', '17/12', '19/12', '15/24'],
    correct: 2,
    hint: 'Najmanji zajednički imenilac za 4 i 6 je 12.',
    explanation: '3/4 + 5/6 = 9/12 + 10/12 = 19/12.'
  },
  {
    id: 'g5_29', grade: 5, diff: 14, topic: 'Deljivost',
    question: 'Koliko ima prirodnih brojeva manjih od 100 koji su deljivi i sa 3 i sa 4?',
    options: ['6', '7', '8', '9'],
    correct: 2,
    hint: 'Brojevi deljivi i sa 3 i sa 4 su zapravo sadržaoci broja 12.',
    explanation: 'To su 12, 24, 36, 48, 60, 72, 84 i 96 — ukupno 8 brojeva.'
  },
  {
    id: 'g5_30', grade: 5, diff: 15, topic: 'Logički zadatak',
    question: 'Zbir dva broja je 54, a njihova razlika je 12. Koji je veći od ta dva broja?',
    options: ['21', '31', '33', '42'],
    correct: 2,
    hint: 'Saberi zbir i razliku (54 + 12) i podeli sa 2.',
    explanation: 'Veći broj je (54 + 12) : 2 = 66 : 2 = 33 (manji je 21; provera: 33 + 21 = 54, 33 − 21 = 12).'
  },

  // ==================== 6. RAZRED — DODATNI ZADACI (15) ====================
  {
    id: 'g6_16', grade: 6, diff: 1, topic: 'Celi brojevi',
    question: 'Koliko iznosi (−12) + (−9)?',
    options: ['−21', '−3', '3', '21'],
    correct: 0,
    hint: 'Sabiramo dva negativna broja: saberi njihove vrednosti i stavi znak minus.',
    explanation: '(−12) + (−9) = −(12 + 9) = −21.'
  },
  {
    id: 'g6_17', grade: 6, diff: 2, topic: 'Deljenje celih brojeva',
    question: 'Koliko iznosi 36 : (−6)?',
    options: ['−30', '−6', '6', '30'],
    correct: 1,
    hint: 'Količnik pozitivnog i negativnog broja je negativan.',
    explanation: '36 : 6 = 6, a zbog različitih znakova rezultat je −6.'
  },
  {
    id: 'g6_18', grade: 6, diff: 3, topic: 'Apsolutna vrednost',
    question: 'Koliko iznosi |−7| + |−5|?',
    options: ['−12', '−2', '2', '12'],
    correct: 3,
    hint: 'Apsolutna vrednost oba broja je pozitivna pre nego što ih sabereš.',
    explanation: '|−7| = 7 i |−5| = 5, pa je 7 + 5 = 12.'
  },
  {
    id: 'g6_19', grade: 6, diff: 4, topic: 'Jednačine sa celim brojevima',
    question: 'Reši jednačinu: 3x − 5 = −20.',
    options: ['x = −5', 'x = −8', 'x = 5', 'x = 8'],
    correct: 0,
    hint: 'Prebaci −5 na desnu stranu kao +5: −20 + 5 = −15.',
    explanation: '3x = −20 + 5 ⇒ 3x = −15 ⇒ x = −5.'
  },
  {
    id: 'g6_20', grade: 6, diff: 5, topic: 'Stepenovanje',
    question: 'Koliko iznosi (−3)² + (−2)³?',
    options: ['−17', '−1', '1', '17'],
    correct: 2,
    hint: 'Parni stepen negativnog broja je pozitivan (+9), a neparni ostaje negativan (−8).',
    explanation: '(−3)² = 9 i (−2)³ = −8, pa je 9 + (−8) = 1.'
  },
  {
    id: 'g6_21', grade: 6, diff: 6, topic: 'Jednakokraki trougao',
    question: 'Ugao pri vrhu jednakokrakog trougla iznosi 50°. Koliki je ugao na osnovici tog trougla?',
    options: ['50°', '65°', '75°', '130°'],
    correct: 1,
    hint: 'Uglovi na osnovici jednakokrakog trougla su jednaki!',
    explanation: '(180° − 50°) : 2 = 130° : 2 = 65°.'
  },
  {
    id: 'g6_22', grade: 6, diff: 7, topic: 'Četvorougao',
    question: 'Koji četvorougao ima tačno jedan par paralelnih stranica?',
    options: ['Paralelogram', 'Romb', 'Trapez', 'Pravougaonik'],
    correct: 2,
    hint: 'Te dve paralelne stranice nazivaju se osnovice.',
    explanation: 'Trapez je četvorougao koji ima jedan par paralelnih stranica (osnovice).'
  },
  {
    id: 'g6_23', grade: 6, diff: 8, topic: 'Računanje sa celim brojevima',
    question: 'Izračunaj: (−4) · 5 − (−12).',
    options: ['−32', '−8', '8', '32'],
    correct: 1,
    hint: 'Prvo pomnoži (−4) · 5 = −20, a −(−12) postaje +12.',
    explanation: '−20 + 12 = −8.'
  },
  {
    id: 'g6_24', grade: 6, diff: 9, topic: 'Razmera',
    question: 'Dužina od 45 cm podeljena je u razmeri 4 : 5. Kolika je dužina kraćeg dela?',
    options: ['15 cm', '20 cm', '25 cm', '30 cm'],
    correct: 1,
    hint: 'Podeli 45 sa zbirom 4 + 5 = 9, pa pomnoži sa 4.',
    explanation: '4k + 5k = 45 ⇒ 9k = 45 ⇒ k = 5 cm. Kraći deo je 4 · 5 = 20 cm.'
  },
  {
    id: 'g6_25', grade: 6, diff: 10, topic: 'Proporcija',
    question: 'Reši proporciju: 18 : x = 6 : 7.',
    options: ['x = 14', 'x = 19', 'x = 21', 'x = 24'],
    correct: 2,
    hint: 'Primenimo osnovno pravilo proporcije: 6x = 18 · 7.',
    explanation: '6x = 18 · 7 ⇒ x = (18 · 7) : 6 = 3 · 7 = 21.'
  },
  {
    id: 'g6_26', grade: 6, diff: 11, topic: 'Površina paralelograma',
    question: 'Kolika je površina paralelograma čija je stranica 12 cm, a odgovarajuća visina 7 cm?',
    options: ['38 cm²', '42 cm²', '84 cm²', '96 cm²'],
    correct: 2,
    hint: 'Površina paralelograma je P = a · h (ne deli se sa 2 kao kod trougla!).',
    explanation: 'P = 12 · 7 = 84 cm².'
  },
  {
    id: 'g6_27', grade: 6, diff: 12, topic: 'Direktna proporcionalnost',
    question: 'Za 3 sata pumpa napuni 450 litara vode. Koliko litara će napuniti za 5 sati istim tempom?',
    options: ['600 L', '700 L', '750 L', '900 L'],
    correct: 2,
    hint: 'Prvo izračunaj koliko napuni za 1 sat (450 : 3), pa pomnoži sa 5.',
    explanation: 'Za 1 sat napuni 450 : 3 = 150 L. Za 5 sati napuni 150 · 5 = 750 L.'
  },
  {
    id: 'g6_28', grade: 6, diff: 13, topic: 'Racionalni brojevi',
    question: 'Koliko iznosi (−2/3) + (5/6)?',
    options: ['−1/6', '1/6', '1/3', '3/9'],
    correct: 1,
    hint: 'Proširi −2/3 na šestine (−4/6), pa dodaj 5/6.',
    explanation: '−4/6 + 5/6 = 1/6.'
  },
  {
    id: 'g6_29', grade: 6, diff: 14, topic: 'Obim romba',
    question: 'Koliki je obim romba čija je stranica 8,5 cm?',
    options: ['17 cm', '25,5 cm', '34 cm', '68 cm'],
    correct: 2,
    hint: 'Sve 4 stranice romba su jednake: O = 4 · a.',
    explanation: 'O = 4 · 8,5 = 34 cm.'
  },
  {
    id: 'g6_30', grade: 6, diff: 15, topic: 'Površina romba',
    question: 'Kolika je površina romba čije su dijagonale 10 cm i 14 cm?',
    options: ['24 cm²', '48 cm²', '70 cm²', '140 cm²'],
    correct: 2,
    hint: 'Površina romba preko dijagonala je P = (d₁ · d₂) / 2.',
    explanation: 'P = (10 · 14) / 2 = 140 / 2 = 70 cm².'
  },

  // ==================== 7. RAZRED — DODATNI ZADACI (15) ====================
  {
    id: 'g7_16', grade: 7, diff: 1, topic: 'Kvadratni koren',
    question: 'Koliko iznosi √169 − √25?',
    options: ['6', '8', '10', '12'],
    correct: 1,
    hint: 'Izračunaj svaki koren posebno (13² = 169, 5² = 25), pa ih oduzmi.',
    explanation: '√169 − √25 = 13 − 5 = 8.'
  },
  {
    id: 'g7_17', grade: 7, diff: 2, topic: 'Procenti',
    question: 'Koliko procenata od broja 80 iznosi broj 20?',
    options: ['20%', '25%', '30%', '40%'],
    correct: 1,
    hint: 'Koliki je deo 20 od 80? Skrati razlomak 20/80.',
    explanation: '20/80 = 1/4 = 0,25 = 25%.'
  },
  {
    id: 'g7_18', grade: 7, diff: 3, topic: 'Pitagorina teorema',
    question: 'Hipotenuza pravouglog trougla je 13 cm, a jedna kateta je 5 cm. Kolika je druga kateta?',
    options: ['8 cm', '10 cm', '12 cm', '18 cm'],
    correct: 2,
    hint: 'Primenimo b² = c² − a²: 169 − 25 = 144.',
    explanation: 'b = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.'
  },
  {
    id: 'g7_19', grade: 7, diff: 4, topic: 'Polinomi',
    question: 'Pojednostavi izraz: 4(x + 2) − 2(x − 3).',
    options: ['2x + 2', '2x + 5', '2x + 14', '6x + 14'],
    correct: 2,
    hint: 'Pazi na minus ispred druge zagrade: −2 · (−3) = +6.',
    explanation: '4x + 8 − 2x + 6 = 2x + 14.'
  },
  {
    id: 'g7_20', grade: 7, diff: 5, topic: 'Kvadrat binoma',
    question: 'Koliko iznosi (2x − 1)²?',
    options: ['4x² − 1', '4x² + 1', '4x² − 2x + 1', '4x² − 4x + 1'],
    correct: 3,
    hint: 'Koristi formulu (a − b)² = a² − 2ab + b², gde je a = 2x, b = 1.',
    explanation: '(2x − 1)² = (2x)² − 2 · 2x · 1 + 1² = 4x² − 4x + 1.'
  },
  {
    id: 'g7_21', grade: 7, diff: 6, topic: 'Obim kruga',
    question: 'Ako je obim kruga 16π cm, koliki je njegov poluprečnik?',
    options: ['4 cm', '8 cm', '16 cm', '32 cm'],
    correct: 1,
    hint: 'Iz formule O = 2 · r · π sledi 2r = 16.',
    explanation: '2rπ = 16π ⇒ 2r = 16 ⇒ r = 8 cm.'
  },
  {
    id: 'g7_22', grade: 7, diff: 7, topic: 'Operacije sa korenima',
    question: 'Koliko iznosi 2√12 + √27?',
    options: ['5√3', '7√3', '3√15', '7√6'],
    correct: 1,
    hint: 'Zapiši 12 kao 4 · 3 i 27 kao 9 · 3, pa izvuci cele brojeve ispred korena.',
    explanation: '2√12 + √27 = 2 · 2√3 + 3√3 = 4√3 + 3√3 = 7√3.'
  },
  {
    id: 'g7_23', grade: 7, diff: 8, topic: 'Procentni račun',
    question: 'Cena patika je posle poskupljenja od 20% iznosila 6.000 RSD. Kolika je bila cena pre poskupljenja?',
    options: ['4.800 RSD', '5.000 RSD', '5.200 RSD', '5.400 RSD'],
    correct: 1,
    hint: '6.000 RSD predstavlja 120% početne cene, a ne 100%!',
    explanation: '1,20 · x = 6.000 ⇒ x = 6.000 : 1,2 = 5.000 RSD.'
  },
  {
    id: 'g7_24', grade: 7, diff: 9, topic: 'Mnogougao',
    question: 'Koliki je jedan unutrašnji ugao pravilnog petougla?',
    options: ['90°', '108°', '120°', '135°'],
    correct: 1,
    hint: 'Zbir uglova petougla je (5 − 2) · 180° = 540°, pa to podeli sa 5.',
    explanation: 'α = 540° : 5 = 108°.'
  },
  {
    id: 'g7_25', grade: 7, diff: 10, topic: 'Razlika kvadrata',
    question: 'Rastavi na činioce: 9x² − 16.',
    options: ['(3x − 4)²', '(9x − 4)(x + 4)', '(3x − 4)(3x + 4)', '(3x − 8)(3x + 2)'],
    correct: 2,
    hint: '9x² je (3x)², a 16 je 4².',
    explanation: '(3x)² − 4² = (3x − 4)(3x + 4).'
  },
  {
    id: 'g7_26', grade: 7, diff: 11, topic: 'Površina pravouglog trougla',
    question: 'Kolika je površina pravouglog trougla čije su katete 9 cm i 12 cm?',
    options: ['36 cm²', '54 cm²', '72 cm²', '108 cm²'],
    correct: 1,
    hint: 'Kod pravouglog trougla katete su istovremeno osnovica i visina: P = (a · b) / 2.',
    explanation: 'P = (9 · 12) / 2 = 9 · 6 = 54 cm².'
  },
  {
    id: 'g7_27', grade: 7, diff: 12, topic: 'Kružni prsten',
    question: 'Kolika je površina kružnog prstena ako su poluprečnici krugova R = 5 cm i r = 3 cm?',
    options: ['2π cm²', '4π cm²', '16π cm²', '34π cm²'],
    correct: 2,
    hint: 'Oduzmi površinu manjeg kruga od površine većeg: P = (R² − r²)π.',
    explanation: 'P = (5² − 3²)π = (25 − 9)π = 16π cm².'
  },
  {
    id: 'g7_28', grade: 7, diff: 13, topic: 'Algebarski izrazi',
    question: 'Ako je x + y = 7 i xy = 10, koliko iznosi x² + y²?',
    options: ['19', '29', '39', '49'],
    correct: 1,
    hint: 'Iskoristi kvadrat zbira: (x + y)² = x² + 2xy + y².',
    explanation: 'x² + y² = (x + y)² − 2xy = 7² − 2 · 10 = 49 − 20 = 29.'
  },
  {
    id: 'g7_29', grade: 7, diff: 14, topic: 'Jednakostranični trougao',
    question: 'Kolika je površina jednakostraničnog trougla čija je stranica 6 cm?',
    options: ['6√3 cm²', '9√3 cm²', '12√3 cm²', '18√3 cm²'],
    correct: 1,
    hint: 'Formula za površinu jednakostraničnog trougla je P = (a²√3) / 4.',
    explanation: 'P = (6²√3) / 4 = 36√3 / 4 = 9√3 cm².'
  },
  {
    id: 'g7_30', grade: 7, diff: 15, topic: 'Mnogougao',
    question: 'Koliko stranica ima pravilan mnogougao čiji je zbir unutrašnjih uglova 1.080°?',
    options: ['6', '7', '8', '9'],
    correct: 2,
    hint: 'Reši jednačinu (n − 2) · 180° = 1.080°.',
    explanation: 'n − 2 = 1.080 : 180 = 6 ⇒ n = 8 stranica.'
  },

  // ==================== 8. RAZRED — DODATNI ZADACI (15) ====================
  {
    id: 'g8_16', grade: 8, diff: 1, topic: 'Linearna funkcija',
    question: 'Za funkciju y = 3x + 2, kolika je vrednost y kada je x = −2?',
    options: ['−8', '−4', '4', '8'],
    correct: 1,
    hint: 'Zameni x brojem −2 i pazi na znak prilikom množenja.',
    explanation: 'y = 3 · (−2) + 2 = −6 + 2 = −4.'
  },
  {
    id: 'g8_17', grade: 8, diff: 2, topic: 'Zapremina kvadra',
    question: 'Kolika je zapremina kvadra čije su ivice 2 cm, 5 cm i 7 cm?',
    options: ['14 cm³', '35 cm³', '70 cm³', '118 cm³'],
    correct: 2,
    hint: 'Zapremina kvadra je proizvod sve tri ivice: V = a · b · c.',
    explanation: 'V = 2 · 5 · 7 = 70 cm³.'
  },
  {
    id: 'g8_18', grade: 8, diff: 3, topic: 'Presek sa y-osom',
    question: 'U kojoj tački prava y = −2x + 6 seče y-osu?',
    options: ['(0, −2)', '(0, 6)', '(3, 0)', '(6, 0)'],
    correct: 1,
    hint: 'Na y-osi je uvek x = 0.',
    explanation: 'Za x = 0 dobijamo y = 6, pa je tačka preseka (0, 6).'
  },
  {
    id: 'g8_19', grade: 8, diff: 4, topic: 'Sistemi linearnih jednačina',
    question: 'Reši sistem jednačina: 2x + y = 11 i x − y = 1.',
    options: ['x = 3, y = 5', 'x = 4, y = 3', 'x = 5, y = 1', 'x = 4, y = 4'],
    correct: 1,
    hint: 'Saberi levu i desnu stranu obe jednačine kako bi se y skratilo.',
    explanation: 'Sabiranjem dobijamo 3x = 12 ⇒ x = 4, a iz 4 − y = 1 sledi y = 3.'
  },
  {
    id: 'g8_20', grade: 8, diff: 5, topic: 'Površina kvadra',
    question: 'Kolika je površina kvadra čije su ivice 3 cm, 4 cm i 5 cm?',
    options: ['47 cm²', '60 cm²', '94 cm²', '120 cm²'],
    correct: 2,
    hint: 'Formula je P = 2 · (ab + ac + bc).',
    explanation: 'P = 2 · (3·4 + 3·5 + 4·5) = 2 · (12 + 15 + 20) = 2 · 47 = 94 cm².'
  },
  {
    id: 'g8_21', grade: 8, diff: 6, topic: 'Nula linearne funkcije',
    question: 'Kolika je nula funkcije y = −5x + 15?',
    options: ['x = −3', 'x = 3', 'x = 5', 'x = 15'],
    correct: 1,
    hint: 'Izjednači funkciju sa nulom: −5x + 15 = 0.',
    explanation: '−5x = −15 ⇒ x = 3.'
  },
  {
    id: 'g8_22', grade: 8, diff: 7, topic: 'Sličnost trouglova',
    question: 'Stranice trougla su 4 cm, 6 cm i 8 cm. Najmanja stranica njemu sličnog trougla je 10 cm. Kolika je njegova najveća stranica?',
    options: ['14 cm', '16 cm', '18 cm', '20 cm'],
    correct: 3,
    hint: 'Najmanja stranica je uvećana 10 : 4 = 2,5 puta. Toliko puta je uvećana i najveća!',
    explanation: 'Koeficijent sličnosti je k = 10 / 4 = 2,5, pa je najveća stranica 8 · 2,5 = 20 cm.'
  },
  {
    id: 'g8_23', grade: 8, diff: 8, topic: 'Valjak',
    question: 'Kolika je površina omotača valjka poluprečnika 4 cm i visine 7 cm?',
    options: ['28π cm²', '56π cm²', '88π cm²', '112π cm²'],
    correct: 1,
    hint: 'Omotač valjka je M = 2 · r · π · H.',
    explanation: 'M = 2 · 4 · π · 7 = 56π cm².'
  },
  {
    id: 'g8_24', grade: 8, diff: 9, topic: 'Kocka',
    question: 'Kolika je površina dijagonalnog preseka kocke ivice 4 cm?',
    options: ['8√2 cm²', '16 cm²', '16√2 cm²', '32 cm²'],
    correct: 2,
    hint: 'Dijagonalni presek kocke je pravougaonik čije su stranice ivica a i dijagonala osnove a√2.',
    explanation: 'P = a · a√2 = 4 · 4√2 = 16√2 cm².'
  },
  {
    id: 'g8_25', grade: 8, diff: 10, topic: 'Piramida',
    question: 'Kolika je površina pravilne četvorostrane piramide osnovne ivice 6 cm i apoteme h = 5 cm?',
    options: ['60 cm²', '84 cm²', '96 cm²', '120 cm²'],
    correct: 2,
    hint: 'Saberi površinu baze (a²) i površinu 4 bočna trougla: 4 · (a · h) / 2.',
    explanation: 'B = 6² = 36 cm², M = 4 · (6 · 5 / 2) = 60 cm², pa je P = 36 + 60 = 96 cm².'
  },
  {
    id: 'g8_26', grade: 8, diff: 11, topic: 'Linearna funkcija',
    question: 'Prava y = 2x + n prolazi kroz tačku A(3, 10). Koliko iznosi n?',
    options: ['n = 2', 'n = 4', 'n = 6', 'n = 7'],
    correct: 1,
    hint: 'Uvrsti koordinate tačke A (x = 3, y = 10) u jednačinu prave.',
    explanation: '10 = 2 · 3 + n ⇒ 10 = 6 + n ⇒ n = 4.'
  },
  {
    id: 'g8_27', grade: 8, diff: 12, topic: 'Lopta',
    question: 'Kolika je zapremina lopte čiji je poluprečnik 3 cm?',
    options: ['12π cm³', '27π cm³', '36π cm³', '108π cm³'],
    correct: 2,
    hint: 'Zapremina lopte je V = (4/3) · r³ · π.',
    explanation: 'V = (4/3) · 3³ · π = (4/3) · 27 · π = 36π cm³.'
  },
  {
    id: 'g8_28', grade: 8, diff: 13, topic: 'Kupa',
    question: 'Kolika je površina omotača kupe poluprečnika 5 cm i izvodnice 10 cm?',
    options: ['25π cm²', '50π cm²', '75π cm²', '100π cm²'],
    correct: 1,
    hint: 'Formula za omotač kupe je M = r · π · s.',
    explanation: 'M = 5 · π · 10 = 50π cm².'
  },
  {
    id: 'g8_29', grade: 8, diff: 14, topic: 'Prizma',
    question: 'Zapremina pravilne trostrane prizme je 120 cm³, a površina njene osnove je 15 cm². Kolika je visina prizme?',
    options: ['6 cm', '8 cm', '10 cm', '12 cm'],
    correct: 1,
    hint: 'Iz formule V = B · H sledi da je H = V : B.',
    explanation: 'H = 120 : 15 = 8 cm.'
  },
  {
    id: 'g8_30', grade: 8, diff: 15, topic: 'Koordinatni sistem',
    question: 'Kolika je udaljenost tačke A(3, −4) od koordinatnog početka O(0, 0)?',
    options: ['3', '4', '5', '7'],
    correct: 2,
    hint: 'Primenimo Pitagorinu teoremu na koordinate tačke: d = √(x² + y²).',
    explanation: 'd = √(3² + (−4)²) = √(9 + 16) = √25 = 5.'
  },
  // ==================== DODATNE OBLASTI — 5. RAZRED ====================
  {
    id: 'g5_32', grade: 5, diff: 3, topic: 'Skupovi',
    question: 'Ako je A = {1, 2, 3, 4} i B = {3, 4, 5, 6}, koji skup je presek A ∩ B?',
    options: ['{1, 2}', '{3, 4}', '{5, 6}', '{1, 2, 3, 4, 5, 6}'],
    correct: 1,
    hint: 'Presek skupova čine samo oni elementi koji pripadaju i skupu A i skupu B.',
    explanation: 'Zajednički elementi za oba skupa su 3 i 4, dakle A ∩ B = {3, 4}.'
  },
  {
    id: 'g5_33', grade: 5, diff: 5, topic: 'Merne jedinice',
    question: 'Koliko kvadratnih metara ima 3 ara (3 a)?',
    options: ['30 m²', '300 m²', '3.000 m²', '30.000 m²'],
    correct: 1,
    hint: 'Jedan ar je kvadrat stranice 10 m, što znači 100 m².',
    explanation: 'Pošto je 1 a = 100 m², onda je 3 a = 3 · 100 = 300 m².'
  },
  {
    id: 'g5_34', grade: 5, diff: 7, topic: 'Aritmetička sredina',
    question: 'Učenik je dobio ocene 4, 5, 3, 5 i 3. Kolika je njegova prosečna ocena?',
    options: ['3,8', '4,0', '4,2', '4,5'],
    correct: 1,
    hint: 'Saberi sve ocene i podeli zbir brojem ocena (5).',
    explanation: '(4 + 5 + 3 + 5 + 3) : 5 = 20 : 5 = 4,0.'
  },
  {
    id: 'g5_35', grade: 5, diff: 9, topic: 'Nejednačine',
    question: 'Koji je najveći prirodan broj koji zadovoljava nejednačinu x + 7 < 15?',
    options: ['6', '7', '8', '9'],
    correct: 1,
    hint: 'Odredi za koje x je x < 8, pa izaberi najveći prirodan broj manji od 8.',
    explanation: 'x < 15 − 7 ⇒ x < 8. Najveći prirodan broj manji od 8 je 7.'
  },
  {
    id: 'g5_36', grade: 5, diff: 11, topic: 'Skupovi',
    question: 'Ako je A = {2, 4, 6, 8} i B = {4, 8, 10}, koliko elemenata ima unija A ∪ B?',
    options: ['4', '5', '6', '7'],
    correct: 1,
    hint: 'Zajednički elementi 4 i 8 se u uniji pišu samo jednom!',
    explanation: 'A ∪ B = {2, 4, 6, 8, 10}, što je ukupno 5 elemenata.'
  },
  {
    id: 'g5_37', grade: 5, diff: 13, topic: 'Mešoviti brojevi i razlomci',
    question: 'Koji nepravi razlomak je jednak mešovitom broju 3 2/5?',
    options: ['11/5', '15/5', '17/5', '19/5'],
    correct: 2,
    hint: 'Pomnoži ceo deo (3) sa imeniocem (5) i dodaj brojilac (2).',
    explanation: '3 2/5 = (3 · 5 + 2) / 5 = 17/5.'
  },
  {
    id: 'g5_38', grade: 5, diff: 15, topic: 'Merne jedinice — Vreme',
    question: 'Film je počeo u 18:45 i trajao je 110 minuta. U koliko sati se završio?',
    options: ['20:15', '20:25', '20:35', '20:45'],
    correct: 2,
    hint: '110 minuta je 1 sat i 50 minuta.',
    explanation: '18:45 + 1 h = 19:45, a + 50 min daje 20:35.'
  },

  // ==================== DODATNE OBLASTI — 6. RAZRED ====================
  {
    id: 'g6_31', grade: 6, diff: 2, topic: 'Suprotni brojevi',
    question: 'Koliki je zbir broja −14 i njemu suprotnog broja?',
    options: ['−28', '−14', '0', '28'],
    correct: 2,
    hint: 'Suprotan broj broju −14 je +14.',
    explanation: 'Zbir svaka dva suprotna broja uvek je nula: (−14) + 14 = 0.'
  },
  {
    id: 'g6_32', grade: 6, diff: 4, topic: 'Uporedni i unakrsni uglovi',
    question: 'Dva ugla su unakrsna i jedan od njih iznosi 72°. Koliki je drugi ugao?',
    options: ['18°', '72°', '108°', '144°'],
    correct: 1,
    hint: 'Unakrsni uglovi nastaju presekom dve prave i uvek su jednaki.',
    explanation: 'Unakrsni uglovi su uvek međusobno jednaki, pa i drugi ugao iznosi 72°.'
  },
  {
    id: 'g6_33', grade: 6, diff: 6, topic: 'Nejednakost trougla',
    question: 'Od kojih duži NIJE moguće konstruisati trougao?',
    options: ['3 cm, 4 cm, 5 cm', '5 cm, 5 cm, 8 cm', '4 cm, 5 cm, 10 cm', '6 cm, 7 cm, 9 cm'],
    correct: 2,
    hint: 'Zbir dve kraće stranice mora biti strogo veći od najduže stranice.',
    explanation: 'Za duži 4, 5 i 10 važi 4 + 5 = 9 < 10, pa one ne mogu da obrazuju trougao.'
  },
  {
    id: 'g6_34', grade: 6, diff: 8, topic: 'Nejednačine',
    question: 'Koje je rešenje nejednačine 2x − 3 ≥ 9?',
    options: ['x ≥ 3', 'x ≥ 6', 'x ≤ 6', 'x ≥ 12'],
    correct: 1,
    hint: 'Prebaci −3 na desnu stranu kao +3, pa podeli sa 2.',
    explanation: '2x ≥ 9 + 3 ⇒ 2x ≥ 12 ⇒ x ≥ 6.'
  },
  {
    id: 'g6_35', grade: 6, diff: 10, topic: 'Težišna duž i značajne tačke trougla',
    question: 'Kako se zove tačka u kojoj se seku sve tri visine trougla?',
    options: ['Težište', 'Ortocentar', 'Centar opisanog kruga', 'Centar upisanog kruga'],
    correct: 1,
    hint: 'Visine su normalne (ortogonalne) na stranice trougla.',
    explanation: 'Presek sve tri visine trougla naziva se ortocentar.'
  },
  {
    id: 'g6_36', grade: 6, diff: 12, topic: 'Srednja linija trougla',
    question: 'Stranica trougla je 18 cm. Kolika je dužina srednje linije trougla koja joj je paralelna?',
    options: ['6 cm', '9 cm', '12 cm', '36 cm'],
    correct: 1,
    hint: 'Srednja linija trougla je jednaka polovini odgovarajuće stranice.',
    explanation: 'm = a / 2 = 18 / 2 = 9 cm.'
  },
  {
    id: 'g6_37', grade: 6, diff: 14, topic: 'Uporedni uglovi',
    question: 'Jedan od dva uporedna ugla je tri puta veći od drugog. Koliki je manji ugao?',
    options: ['30°', '45°', '60°', '135°'],
    correct: 1,
    hint: 'Zbir uporednih uglova je 180°, pa postavi x + 3x = 180°.',
    explanation: '4x = 180° ⇒ x = 45° (veći je 135°).'
  },
  {
    id: 'g6_38', grade: 6, diff: 15, topic: 'Racionalni brojevi',
    question: 'Koliko iznosi (−1/2) · (4/5) + 2/5?',
    options: ['0', '2/5', '4/5', '−2/5'],
    correct: 0,
    hint: 'Prvo pomnoži razlomke: (−1/2) · (4/5) = −2/5.',
    explanation: '(−1/2) · (4/5) = −4/10 = −2/5, pa je −2/5 + 2/5 = 0.'
  },

  // ==================== DODATNE OBLASTI — 7. RAZRED ====================
  {
    id: 'g7_31', grade: 7, diff: 2, topic: 'Stepeni',
    question: 'Koliko iznosi 2⁴ · 2³?',
    options: ['2⁷', '2¹²', '4⁷', '4¹²'],
    correct: 0,
    hint: 'Pri množenju stepena istih osnova, izložioce sabiramo.',
    explanation: '2⁴ · 2³ = 2⁴⁺³ = 2⁷.'
  },
  {
    id: 'g7_32', grade: 7, diff: 4, topic: 'Statistika',
    question: 'Dat je niz brojeva: 3, 7, 5, 9, 11. Kolika je medijana ovog niza?',
    options: ['5', '7', '8', '9'],
    correct: 1,
    hint: 'Prvo poređaj brojeve po veličini: 3, 5, 7, 9, 11, pa uzmi srednji član.',
    explanation: 'U uređenom nizu 3, 5, 7, 9, 11 srednji (treći) član je 7.'
  },
  {
    id: 'g7_33', grade: 7, diff: 6, topic: 'Centralni i periferijski ugao',
    question: 'Centralni ugao kruga iznosi 84°. Koliki je periferijski ugao nad istim lukom?',
    options: ['42°', '84°', '96°', '168°'],
    correct: 0,
    hint: 'Periferijski ugao je duplo manji od odgovarajućeg centralnog ugla.',
    explanation: 'β = α / 2 = 84° / 2 = 42°.'
  },
  {
    id: 'g7_34', grade: 7, diff: 8, topic: 'Stepeni',
    question: 'Pojednostavi izraz: (a³)⁴ : a⁵.',
    options: ['a²', 'a⁷', 'a¹²', 'a¹⁷'],
    correct: 1,
    hint: 'Prvo (a³)⁴ = a¹², a zatim pri deljenju oduzmi izložioce.',
    explanation: '(a³)⁴ : a⁵ = a¹² : a⁵ = a¹²⁻⁵ = a⁷.'
  },
  {
    id: 'g7_35', grade: 7, diff: 10, topic: 'Talesova teorema',
    question: 'Prava paralelna stranici BC trougla ABC seče AB u D i AC u E. Ako je AD = 4, DB = 6 i AE = 6, koliko iznosi EC?',
    options: ['8', '9', '10', '12'],
    correct: 1,
    hint: 'Po Talesovoj teoremi važi razmera AD : DB = AE : EC.',
    explanation: '4 : 6 = 6 : EC ⇒ 4 · EC = 36 ⇒ EC = 9.'
  },
  {
    id: 'g7_36', grade: 7, diff: 12, topic: 'Kružni isečak',
    question: 'Kolika je površina kružnog isečka poluprečnika r = 6 cm i centralnog ugla α = 60°?',
    options: ['3π cm²', '6π cm²', '12π cm²', '36π cm²'],
    correct: 1,
    hint: '60° je šestina punog kruga (360° : 60° = 6).',
    explanation: 'P = (r²π · α) / 360° = (36π · 60) / 360 = 6π cm².'
  },
  {
    id: 'g7_37', grade: 7, diff: 14, topic: 'Jednakokraki trapez — Pitagora',
    question: 'Osnovice jednakokrakog trapeza su 16 cm i 10 cm, a krak je 5 cm. Kolika je visina trapeza?',
    options: ['3 cm', '4 cm', '5 cm', '6 cm'],
    correct: 1,
    hint: 'Odsečak na donjoj osnovici je (16 − 10) : 2 = 3 cm. Primenimo Pitagoru na krak 5 cm i 3 cm.',
    explanation: 'x = (16 − 10) / 2 = 3 cm, pa je h = √(5² − 3²) = √16 = 4 cm.'
  },
  {
    id: 'g7_38', grade: 7, diff: 15, topic: 'Verovatnoća',
    question: 'U kutiji su 4 crvene, 5 plavih i 3 zelene kuglice. Kolika je verovatnoća da nasumično izvučena kuglica bude crvena?',
    options: ['1/4', '1/3', '5/12', '4/8'],
    correct: 1,
    hint: 'Ukupno ima 4 + 5 + 3 = 12 kuglica.',
    explanation: 'P = 4 / 12 = 1/3.'
  },

  // ==================== DODATNE OBLASTI — 8. RAZRED ====================
  {
    id: 'g8_31', grade: 8, diff: 2, topic: 'Linearne nejednačine',
    question: 'Reši nejednačinu: −2x < 10.',
    options: ['x < −5', 'x > −5', 'x < 5', 'x > 5'],
    correct: 1,
    hint: 'Pazi! Pri deljenju negativnim brojem (−2), znak nejednakosti se okreće!',
    explanation: 'Deljenjem sa −2 znak < prelazi u >: x > −5.'
  },
  {
    id: 'g8_32', grade: 8, diff: 4, topic: 'Verovatnoća',
    question: 'Baca se standardna kockica za igru (brojevi 1–6). Kolika je verovatnoća da padne broj veći od 4?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correct: 1,
    hint: 'Brojevi veći od 4 su samo 5 i 6 (2 povoljna ishoda od 6).',
    explanation: 'P = 2 / 6 = 1/3.'
  },
  {
    id: 'g8_33', grade: 8, diff: 6, topic: 'Rastojanje dve tačke',
    question: 'Koliko je rastojanje između tačaka A(1, 2) i B(4, 6)?',
    options: ['3', '4', '5', '7'],
    correct: 2,
    hint: 'Primenimo formulu d = √((x₂ − x₁)² + (y₂ − y₁)²).',
    explanation: 'd = √((4 − 1)² + (6 − 2)²) = √(3² + 4²) = √25 = 5.'
  },
  {
    id: 'g8_34', grade: 8, diff: 8, topic: 'Obrtna tela — Odnos valjka i kupe',
    question: 'Valjak i kupa imaju jednake osnove i jednake visine. Ako je zapremina valjka 90 cm³, kolika je zapremina kupe?',
    options: ['15 cm³', '30 cm³', '45 cm³', '270 cm³'],
    correct: 1,
    hint: 'Zapremina kupe je tačno trećina zapremine valjka iste baze i visine.',
    explanation: 'V(kupe) = V(valjka) / 3 = 90 / 3 = 30 cm³.'
  },
  {
    id: 'g8_35', grade: 8, diff: 10, topic: 'Linearne nejednačine',
    question: 'Koji je najmanji ceo broj koji zadovoljava nejednačinu 3(x − 1) > 12?',
    options: ['4', '5', '6', '7'],
    correct: 2,
    hint: 'Podeli obe strane sa 3: x − 1 > 4 ⇒ x > 5.',
    explanation: '3x − 3 > 12 ⇒ 3x > 15 ⇒ x > 5. Najmanji ceo broj strogo veći od 5 je 6.'
  },
  {
    id: 'g8_36', grade: 8, diff: 12, topic: 'Pravilna šestostrana prizma',
    question: 'Osnovna ivica pravilne šestostrane prizme je 4 cm, a visina 10 cm. Kolika je površina njenog omotača?',
    options: ['120 cm²', '160 cm²', '240 cm²', '280 cm²'],
    correct: 2,
    hint: 'Omotač prizme je M = O(baze) · H, gde je obim šestougla 6 · a.',
    explanation: 'O = 6 · 4 = 24 cm, pa je M = 24 · 10 = 240 cm².'
  },
  {
    id: 'g8_37', grade: 8, diff: 14, topic: 'Kombinatorika',
    question: 'Na koliko načina se od 5 učenika može izabrati par od 2 učenika za dežurstvo?',
    options: ['5', '10', '20', '25'],
    correct: 1,
    hint: 'Redosled nije bitan — koristi (5 · 4) / 2.',
    explanation: 'Broj parova je (5 · 4) / 2 = 10.'
  },
  {
    id: 'g8_38', grade: 8, diff: 15, topic: 'Sistemi i primena funkcija',
    question: 'U kojoj tački se seku prave y = 2x + 1 i y = −x + 7?',
    options: ['(1, 3)', '(2, 5)', '(3, 4)', '(2, 3)'],
    correct: 1,
    hint: 'Izjednači desne strane: 2x + 1 = −x + 7.',
    explanation: '3x = 6 ⇒ x = 2, a y = 2 · 2 + 1 = 5. Presek je (2, 5).'
  }
];
