/* ============================================================
   Matematički milioner — Glavni engine igre
   Režimi: Klasični Milioner & Trening režim (svih 15 bez ispadanja)
   Teme: Tamna (Studio) & Svetla (Učionica) + Režim za tablu/projektor
   ============================================================ */
(function () {
  const PRIZES = [
    1000, 2000, 3000, 5000, 10000,
    20000, 40000, 80000, 160000, 320000,
    640000, 1250000, 2500000, 3750000, 5000000
  ];
  const SAFE_LEVELS = new Set([4, 9]);
  const LETTERS = ['A', 'B', 'C', 'D'];
  const GRADE_LABELS = {
    mixed: '5–8. razred',
    '5': '5. razred',
    '6': '6. razred',
    '7': '7. razred',
    '8': '8. razred'
  };

  const state = {
    screen: 'start', // 'start' | 'game' | 'end'
    selectedGrade: 'mixed',
    gameMode: 'classic', // 'classic' | 'training'
    timerEnabled: true,
    explainEnabled: true,
    questions: [],
    history: [], // { question, chosenIdx, isCorrect }
    currentIndex: 0,
    selectedOption: null,
    phase: 'answering', // 'answering' | 'confirming' | 'locking' | 'revealed'
    eliminated: new Set(),
    lifelines: { '5050': false, audience: false, phone: false },
    timerId: null,
    timerPaused: false,
    timeLeft: 45,
    bestScores: { mixed: 0, '5': 0, '6': 0, '7': 0, '8': 0 },
    seenIds: new Set(),
    lastGameIds: new Set(),
    swapCount: 0,
    lastFocusedEl: null
  };

  let scratchpad = null;

  function formatPrize(amount, compact = false) {
    const num = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return num + (compact ? ' Mat. din.' : ' Matematičkih dinara');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionOptions(q) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      options: shuffled.map(item => item.text),
      correct: shuffled.findIndex(item => item.isCorrect)
    };
  }

  /* ---------- Storage: Per-Grade Best Scores & Seen IDs ---------- */
  function loadBestScores() {
    try {
      const rawV2 = localStorage.getItem('matematicki_milioner_best_v2');
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed && typeof parsed === 'object') {
          Object.keys(state.bestScores).forEach(k => {
            state.bestScores[k] = parseInt(parsed[k], 10) || 0;
          });
        }
      } else {
        const legacy = parseInt(localStorage.getItem('matematicki_milioner_best') || '0', 10) || 0;
        if (legacy > 0) state.bestScores.mixed = legacy;
      }
    } catch (e) {}
    updateBestScoreDisplays();
  }

  function saveBestScore(prize) {
    const g = state.selectedGrade;
    if (prize > (state.bestScores[g] || 0)) {
      state.bestScores[g] = prize;
      try {
        localStorage.setItem('matematicki_milioner_best_v2', JSON.stringify(state.bestScores));
      } catch (e) {}
    }
    updateBestScoreDisplays();
  }

  function updateBestScoreDisplays() {
    const currentBest = state.bestScores[state.selectedGrade] || 0;
    const bannerEl = document.getElementById('best-score-val');
    if (bannerEl) {
      bannerEl.textContent = `${formatPrize(currentBest)} (${GRADE_LABELS[state.selectedGrade]})`;
    }
    document.querySelectorAll('.grade-card').forEach(card => {
      const g = card.getAttribute('data-grade');
      const el = card.querySelector('.grade-best');
      if (el) {
        const score = state.bestScores[g] || 0;
        el.textContent = score > 0 ? `Rekord: ${formatPrize(score, true)}` : 'Bez rekorda';
      }
    });
  }

  function loadSeenIds() {
    try {
      const raw = localStorage.getItem('matematicki_milioner_seen');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) state.seenIds = new Set(arr);
      }
    } catch (e) {}
  }

  function saveSeenIds() {
    try {
      localStorage.setItem('matematicki_milioner_seen', JSON.stringify(Array.from(state.seenIds)));
    } catch (e) {}
  }

  /* ---------- Question Selection ---------- */
  const MIXED_POOLS = [
    [5, 6], [5, 6], [5, 6], [5, 6],
    [5, 6, 7], [5, 6, 7], [6, 7], [6, 7],
    [6, 7, 8], [7, 8], [7, 8],
    [7, 8], [7, 8], [8], [8]
  ];

  function pickCandidate(pool, usedInThisGame) {
    const available = pool.filter(q => !usedInThisGame.has(q.id));
    const unseen = available.filter(q => !state.seenIds.has(q.id) && !state.lastGameIds.has(q.id));
    if (unseen.length > 0) return shuffleArray(unseen)[0];
    const notInLast = available.filter(q => !state.lastGameIds.has(q.id));
    if (notInLast.length > 0) return shuffleArray(notInLast)[0];
    return available.length > 0 ? shuffleArray(available)[0] : null;
  }

  function generateDynamicQuestion(allowedGrades, level, usedInThisGame) {
    const grades = shuffleArray(allowedGrades);
    const { pickOne } = window.MathQuizUtils;
    for (const g of grades) {
      const entry = window.DYNAMIC_GENERATORS[g] && window.DYNAMIC_GENERATORS[g][level];
      if (!entry) continue;
      const gens = Array.isArray(entry) ? entry : [entry];
      const gen = pickOne(gens);
      for (let attempt = 0; attempt < 12; attempt++) {
        const q = gen();
        if (!usedInThisGame.has(q.id) && !state.lastGameIds.has(q.id) && !state.seenIds.has(q.id)) {
          return q;
        }
      }
      const q = gen();
      if (!usedInThisGame.has(q.id) && !state.lastGameIds.has(q.id)) return q;
    }
    return null;
  }

  function buildQuestionSet(grade) {
    const usedInThisGame = new Set();
    const chosen = [];

    for (let level = 1; level <= 15; level++) {
      const allowedGrades = grade === 'mixed' ? MIXED_POOLS[level - 1] : [parseInt(grade, 10)];
      const staticPool = window.QUESTION_BANK.filter(q => allowedGrades.includes(q.grade) && q.diff === level);
      const unseenStatic = staticPool.filter(q => !state.seenIds.has(q.id) && !state.lastGameIds.has(q.id) && !usedInThisGame.has(q.id));

      let picked = null;
      if (unseenStatic.length > 0 && Math.random() < 0.45) {
        picked = shuffleArray(unseenStatic)[0];
      } else {
        picked = generateDynamicQuestion(allowedGrades, level, usedInThisGame);
      }

      if (!picked) {
        picked = pickCandidate(staticPool, usedInThisGame);
      }

      if (picked) {
        usedInThisGame.add(picked.id);
        chosen.push(shuffleQuestionOptions(picked));
      }
    }

    if (state.seenIds.size > 350) state.seenIds.clear();
    state.lastGameIds = new Set(usedInThisGame);
    usedInThisGame.forEach(id => state.seenIds.add(id));
    saveSeenIds();

    return chosen;
  }

  function updateSwapUI(showNotice) {
    const badge = document.getElementById('swap-count-badge');
    const notice = document.getElementById('swap-notice');
    const noticeText = document.getElementById('swap-notice-text');

    if (state.swapCount > 0) {
      badge.textContent = String(state.swapCount);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    if (showNotice) {
      notice.classList.remove('hidden');
      noticeText.textContent = state.swapCount >= 3
        ? `Zamenjeno drugom oblašću (ukupno zamena: ${state.swapCount}). Koristi samo za neobrađeno gradivo!`
        : `Zamenjeno drugom oblašću (zamena br. ${state.swapCount}) — koristi samo ako gradivo još niste radili.`;
    } else {
      notice.classList.add('hidden');
    }
  }

  function replaceCurrentQuestion() {
    if (state.phase === 'locking' || state.phase === 'revealed') return;
    const currentQ = state.questions[state.currentIndex];
    const level = state.currentIndex + 1;
    const usedIds = new Set(state.questions.map(q => q.id));
    const allowedGrades = state.selectedGrade === 'mixed'
      ? MIXED_POOLS[level - 1]
      : [parseInt(state.selectedGrade, 10)];

    let replacement = null;

    for (const g of shuffleArray(allowedGrades)) {
      const entry = window.DYNAMIC_GENERATORS[g] && window.DYNAMIC_GENERATORS[g][level];
      if (!entry) continue;
      const gens = shuffleArray(Array.isArray(entry) ? entry : [entry]);
      for (const gen of gens) {
        for (let attempt = 0; attempt < 10; attempt++) {
          const cand = gen();
          if (!usedIds.has(cand.id) && cand.topic !== currentQ.topic) {
            replacement = cand;
            break;
          }
        }
        if (replacement) break;
      }
      if (replacement) break;
    }

    if (!replacement) {
      const staticDiff = window.QUESTION_BANK.filter(
        q => allowedGrades.includes(q.grade) && q.diff === level && q.topic !== currentQ.topic && !usedIds.has(q.id)
      );
      if (staticDiff.length > 0) replacement = shuffleArray(staticDiff)[0];
    }

    if (!replacement) {
      const nearby = window.QUESTION_BANK.filter(
        q => allowedGrades.includes(q.grade) && Math.abs(q.diff - level) <= 1 && q.topic !== currentQ.topic && !usedIds.has(q.id)
      );
      if (nearby.length > 0) replacement = shuffleArray(nearby)[0];
    }

    if (!replacement) {
      replacement = generateDynamicQuestion(allowedGrades, level, usedIds);
    }
    if (!replacement) return;

    const prepared = shuffleQuestionOptions(replacement);
    state.questions[state.currentIndex] = prepared;
    state.seenIds.add(prepared.id);
    state.lastGameIds.add(prepared.id);
    saveSeenIds();

    state.swapCount += 1;
    window.SoundFX.lifeline();
    renderQuestion();
    updateSwapUI(true);
  }

  function getGuaranteedPrize(answeredCount) {
    if (answeredCount >= 10) return PRIZES[9];
    if (answeredCount >= 5) return PRIZES[4];
    return 0;
  }

  function getCurrentWonPrize() {
    return state.currentIndex > 0 ? PRIZES[state.currentIndex - 1] : 0;
  }

  function getTimeForLevel(idx) {
    const times = [30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 90, 100, 110, 120, 150];
    return times[idx] || 90;
  }

  /* ---------- Theme & Projector Mode ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#eef4fb' : '#04091a');
    try { localStorage.setItem('matematicki_milioner_theme', theme); } catch (e) {}

    const btn = document.getElementById('btn-theme');
    if (btn) {
      const isLight = theme === 'light';
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('title', isLight ? 'Prebaci na tamnu studio temu' : 'Prebaci na svetlu učioničku temu');
      btn.innerHTML = window.UIIcons.svgMarkup(isLight ? 'moon' : 'sun', 'ui-icon');
    }
  }

  function applyProjector(enabled) {
    document.documentElement.setAttribute('data-projector', enabled ? 'true' : 'false');
    try { localStorage.setItem('matematicki_milioner_projector', enabled ? '1' : '0'); } catch (e) {}
    const btn = document.getElementById('btn-projector');
    if (btn) {
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('aria-pressed', String(enabled));
    }
  }

  /* ---------- UI Rendering ---------- */
  function switchScreen(name) {
    state.screen = name;
    document.getElementById('screen-start').classList.toggle('hidden', name !== 'start');
    document.getElementById('screen-game').classList.toggle('hidden', name !== 'game');
    document.getElementById('screen-end').classList.toggle('hidden', name !== 'end');

    const inGame = name === 'game';
    document.getElementById('btn-scratchpad').classList.toggle('hidden', !inGame);
    document.getElementById('btn-ladder-mobile').classList.toggle('hidden', !inGame);
    document.getElementById('link-portal').classList.toggle('hide-mobile-game', inGame);
    document.getElementById('btn-projector').classList.toggle('hide-mobile-game', inGame);
  }

  function renderLadder(containerEl) {
    containerEl.textContent = '';
    for (let i = PRIZES.length - 1; i >= 0; i--) {
      const isCurrent = i === state.currentIndex;
      const isPassed = i < state.currentIndex;
      const isSafe = SAFE_LEVELS.has(i);

      const row = document.createElement('div');
      row.className = 'ladder-row ' + (isCurrent ? 'active' : isPassed ? 'passed' : isSafe ? 'safe' : '');

      const left = document.createElement('span');
      left.className = 'ladder-left';

      const idxEl = document.createElement('span');
      idxEl.className = 'ladder-idx';
      idxEl.textContent = String(i + 1);

      const dotEl = document.createElement('span');
      dotEl.className = isSafe ? 'ladder-dot' : 'ladder-dot-empty';

      left.appendChild(idxEl);
      left.appendChild(dotEl);

      const right = document.createElement('span');
      right.className = 'ladder-amount';
      right.textContent = state.gameMode === 'training' ? `Nivo ${i + 1}` : formatPrize(PRIZES[i], true);

      row.appendChild(left);
      row.appendChild(right);
      containerEl.appendChild(row);
    }
  }

  function updateLifelineButtons() {
    document.querySelectorAll('[data-lifeline]').forEach(btn => {
      const key = btn.getAttribute('data-lifeline');
      const used = state.lifelines[key];
      btn.disabled = used || state.phase === 'locking' || state.phase === 'revealed';
      btn.classList.toggle('used', used);
    });
  }

  /* ---------- Timer with Modal Pause ---------- */
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerPaused = false;
  }

  function pauseTimer() {
    if (state.timerId) state.timerPaused = true;
  }

  function resumeTimer() {
    state.timerPaused = false;
  }

  function startTimer() {
    stopTimer();
    const wrap = document.getElementById('timer-wrap');
    if (!state.timerEnabled) {
      wrap.classList.add('hidden');
      return;
    }
    wrap.classList.remove('hidden');
    state.timeLeft = getTimeForLevel(state.currentIndex);
    updateTimerDisplay();

    state.timerId = setInterval(() => {
      if (state.timerPaused) return;
      state.timeLeft -= 1;
      updateTimerDisplay();
      if (state.timeLeft <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const text = document.getElementById('timer-text');
    const wrap = document.getElementById('timer-wrap');
    text.textContent = state.timeLeft + 's';
    wrap.classList.toggle('is-urgent', state.timeLeft <= 10);
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    state.selectedOption = null;
    state.phase = 'answering';
    state.eliminated = new Set();

    document.getElementById('q-badge').textContent = `Pitanje ${state.currentIndex + 1} / ${state.questions.length}`;
    document.getElementById('q-topic').textContent = `${q.grade}. razred • ${q.topic}`;

    const modeBadge = document.getElementById('mode-badge');
    modeBadge.classList.toggle('hidden', state.gameMode !== 'training');

    const prizeLabel = document.getElementById('q-prize-wrap');
    if (state.gameMode === 'training') {
      prizeLabel.textContent = `Trening nivo ${state.currentIndex + 1} od ${state.questions.length}`;
      document.getElementById('mobile-prize-badge').textContent = `Nivo ${state.currentIndex + 1}/15`;
    } else {
      prizeLabel.textContent = `Za ${formatPrize(PRIZES[state.currentIndex])}`;
      document.getElementById('mobile-prize-badge').textContent = formatPrize(PRIZES[state.currentIndex], true);
    }

    document.getElementById('btn-walk-away').classList.toggle('hidden', state.gameMode === 'training');

    window.MathFormat.renderMath(document.getElementById('question-text'), q.question);

    // Optional Geometry SVG Diagram
    const diagContainer = document.getElementById('diagram-wrap');
    const diag = window.GeometryDiagrams.buildDiagram(q);
    if (diag) {
      diagContainer.innerHTML = diag.svg + `<div class="diagram-caption">${diag.caption}</div>`;
      diagContainer.classList.remove('hidden');
    } else {
      diagContainer.innerHTML = '';
      diagContainer.classList.add('hidden');
    }

    const optBtns = document.querySelectorAll('#options-grid .mil-option');
    optBtns.forEach((btn, idx) => {
      btn.disabled = false;
      btn.className = 'mil-option';
      window.MathFormat.renderMath(btn.querySelector('.opt-text'), q.options[idx]);
    });

    document.getElementById('confirm-bar').classList.add('hidden');
    document.getElementById('feedback-bar').classList.add('hidden');
    document.getElementById('btn-walk-away').disabled = false;
    document.getElementById('btn-swap-question').disabled = false;
    document.getElementById('swap-notice').classList.add('hidden');

    renderLadder(document.getElementById('ladder-desktop'));
    updateLifelineButtons();
    startTimer();
  }

  /* ---------- Gameplay Actions ---------- */
  function startGame() {
    state.timerEnabled = document.getElementById('toggle-timer').checked;
    state.explainEnabled = document.getElementById('toggle-explain').checked;
    state.questions = buildQuestionSet(state.selectedGrade);
    state.history = [];
    state.currentIndex = 0;
    state.swapCount = 0;
    state.lifelines = { '5050': false, audience: false, phone: false };
    if (scratchpad) scratchpad.clearAll();
    updateSwapUI(false);

    switchScreen('game');
    renderQuestion();
    window.SoundFX.select();
  }

  function selectOption(index) {
    if (state.phase !== 'answering' && state.phase !== 'confirming') return;
    if (state.eliminated.has(index)) return;

    if (state.phase === 'confirming' && state.selectedOption === index) {
      lockAnswer();
      return;
    }

    state.selectedOption = index;
    state.phase = 'confirming';
    window.SoundFX.select();

    document.querySelectorAll('#options-grid .mil-option').forEach((btn, idx) => {
      btn.classList.toggle('state-selected', idx === index);
    });

    document.getElementById('selected-letter-label').textContent = LETTERS[index];
    document.getElementById('confirm-bar').classList.remove('hidden');
  }

  function cancelSelection() {
    if (state.phase !== 'confirming') return;
    state.selectedOption = null;
    state.phase = 'answering';
    document.querySelectorAll('#options-grid .mil-option').forEach(btn => {
      btn.classList.remove('state-selected');
    });
    document.getElementById('confirm-bar').classList.add('hidden');
  }

  function lockAnswer() {
    if (state.phase !== 'confirming' || state.selectedOption === null) return;
    stopTimer();
    state.phase = 'locking';
    updateLifelineButtons();
    document.getElementById('confirm-bar').classList.add('hidden');
    document.getElementById('btn-walk-away').disabled = true;
    document.getElementById('btn-swap-question').disabled = true;

    const optBtns = document.querySelectorAll('#options-grid .mil-option');
    optBtns.forEach(btn => { btn.disabled = true; });
    optBtns[state.selectedOption].classList.remove('state-selected');
    optBtns[state.selectedOption].classList.add('state-locked');
    window.SoundFX.lock();

    setTimeout(() => revealAnswer(state.selectedOption), 850);
  }

  function handleTimeout() {
    if (state.phase === 'locking' || state.phase === 'revealed') return;
    state.phase = 'revealed';
    updateLifelineButtons();
    document.getElementById('confirm-bar').classList.add('hidden');
    document.getElementById('btn-walk-away').disabled = true;
    document.getElementById('btn-swap-question').disabled = true;
    document.querySelectorAll('#options-grid .mil-option').forEach(btn => { btn.disabled = true; });
    revealAnswer(-1);
  }

  function revealAnswer(chosenIdx) {
    const q = state.questions[state.currentIndex];
    const optBtns = document.querySelectorAll('#options-grid .mil-option');
    state.phase = 'revealed';

    if (chosenIdx >= 0) optBtns[chosenIdx].classList.remove('state-locked');

    const isCorrect = chosenIdx === q.correct;
    optBtns[q.correct].classList.add('state-correct');
    state.history.push({ question: q, chosenIdx, isCorrect });

    const fbBar = document.getElementById('feedback-bar');
    const fbIcon = document.getElementById('feedback-icon');
    const fbTitle = document.getElementById('feedback-title');
    const fbSub = document.getElementById('feedback-sub');
    const nextBtn = document.getElementById('btn-next-step');
    const nextLabel = document.getElementById('btn-next-label');
    const expBox = document.getElementById('explanation-box');
    const expText = document.getElementById('explanation-text');
    const isLast = state.currentIndex === state.questions.length - 1;

    if (isCorrect) {
      window.SoundFX.correct();
      fbIcon.className = 'feedback-icon is-correct';
      fbIcon.innerHTML = window.UIIcons.svgMarkup('check', 'ui-icon-lg');
      fbTitle.className = 'feedback-title is-correct';

      if (state.gameMode === 'training') {
        const correctSoFar = state.history.filter(h => h.isCorrect).length;
        fbTitle.textContent = 'Tačan odgovor!';
        fbSub.textContent = `Trening napredak: ${correctSoFar} / ${state.history.length} tačnih.`;
        nextLabel.textContent = isLast ? 'Prikaži analizu treninga' : 'Sledeće pitanje';
        nextBtn.dataset.action = isLast ? 'training-done' : 'next';
      } else {
        const wonAmount = PRIZES[state.currentIndex];
        saveBestScore(wonAmount);
        fbTitle.textContent = isLast ? 'NEVEROVATNO! Postao si matematički milioner!' : 'Tačan odgovor!';
        fbSub.textContent = `Osvojeno: ${formatPrize(wonAmount)}` + (SAFE_LEVELS.has(state.currentIndex) ? ' (Zagarantovana suma!)' : '');
        nextLabel.textContent = isLast ? 'Prikaži nagradu' : 'Sledeće pitanje';
        nextBtn.dataset.action = isLast ? 'win' : 'next';
      }
    } else {
      window.SoundFX.wrong();
      if (chosenIdx >= 0) optBtns[chosenIdx].classList.add('state-wrong');

      fbIcon.className = 'feedback-icon is-wrong';
      fbIcon.innerHTML = window.UIIcons.svgMarkup('x', 'ui-icon-lg');
      fbTitle.className = 'feedback-title is-wrong';
      fbTitle.textContent = chosenIdx === -1 ? 'Vreme je isteklo!' : 'Netačan odgovor!';

      if (state.gameMode === 'training') {
        fbSub.textContent = `Tačan odgovor je ${LETTERS[q.correct]}: ${q.options[q.correct]}. U trening režimu nastavljaš dalje bez ispadanja!`;
        nextLabel.textContent = isLast ? 'Prikaži analizu treninga' : 'Sledeće pitanje';
        nextBtn.dataset.action = isLast ? 'training-done' : 'next';
      } else {
        const safePrize = getGuaranteedPrize(state.currentIndex);
        saveBestScore(safePrize);
        fbSub.textContent = `Tačan odgovor je ${LETTERS[q.correct]}: ${q.options[q.correct]}. Zagarantovana suma: ${formatPrize(safePrize)}.`;
        nextLabel.textContent = 'Prikaži rezultat';
        nextBtn.dataset.action = 'lose';
      }
    }

    if (state.explainEnabled) {
      window.MathFormat.renderMath(expText, q.explanation);
      expBox.classList.remove('hidden');
    } else {
      expBox.classList.add('hidden');
    }

    fbBar.classList.remove('hidden');
  }

  function renderTopicAnalytics() {
    const box = document.getElementById('analytics-box');
    const chipsEl = document.getElementById('analytics-chips');
    const reviewList = document.getElementById('review-list');
    const reviewToggle = document.getElementById('btn-toggle-review');

    chipsEl.textContent = '';
    reviewList.textContent = '';
    reviewList.classList.add('hidden');
    reviewToggle.setAttribute('aria-expanded', 'false');
    reviewToggle.textContent = `Pregledaj sva pitanja iz partije (${state.history.length})`;

    if (state.history.length === 0) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');

    // Group by topic
    const stats = new Map();
    for (const item of state.history) {
      const t = item.question.topic;
      if (!stats.has(t)) stats.set(t, { ok: 0, total: 0 });
      const s = stats.get(t);
      s.total += 1;
      if (item.isCorrect) s.ok += 1;
    }

    stats.forEach((s, topic) => {
      const chip = document.createElement('span');
      const allOk = s.ok === s.total;
      chip.className = 'topic-chip ' + (allOk ? 'is-ok' : 'is-weak');
      chip.textContent = `${allOk ? '✓' : '✕'} ${topic} (${s.ok}/${s.total})`;
      chipsEl.appendChild(chip);
    });

    // Build detailed question review list (XSS-safe DOM)
    state.history.forEach((item, idx) => {
      const q = item.question;
      const card = document.createElement('div');
      card.className = 'review-item ' + (item.isCorrect ? 'is-ok' : 'is-bad');

      const meta = document.createElement('div');
      meta.className = 'review-meta';
      const metaLeft = document.createElement('span');
      metaLeft.textContent = `#${idx + 1} • ${q.grade}. razred • ${q.topic}`;
      const metaRight = document.createElement('span');
      metaRight.textContent = item.isCorrect ? 'Tačno' : (item.chosenIdx === -1 ? 'Isteklo vreme' : 'Netačno');
      meta.appendChild(metaLeft);
      meta.appendChild(metaRight);

      const qEl = document.createElement('div');
      qEl.className = 'review-q';
      window.MathFormat.renderMath(qEl, q.question);

      const ansEl = document.createElement('div');
      ansEl.className = 'review-ans';
      const chosenStr = item.chosenIdx >= 0 ? `${LETTERS[item.chosenIdx]}: ${q.options[item.chosenIdx]}` : 'bez odgovora';
      const ansSummary = item.isCorrect
        ? `Tvoj odgovor: ${LETTERS[q.correct]}: ${q.options[q.correct]}`
        : `Tvoj odgovor: ${chosenStr} • Tačno: ${LETTERS[q.correct]}: ${q.options[q.correct]}`;
      window.MathFormat.renderMath(ansEl, ansSummary);

      const expEl = document.createElement('div');
      expEl.className = 'review-exp';
      window.MathFormat.renderMath(expEl, `Postupak: ${q.explanation}`);

      card.appendChild(meta);
      card.appendChild(qEl);
      card.appendChild(ansEl);
      card.appendChild(expEl);
      reviewList.appendChild(card);
    });
  }

  function finishGame(outcome, prize, correctCount) {
    stopTimer();
    if (state.gameMode === 'classic') saveBestScore(prize);
    switchScreen('end');

    const iconWrap = document.getElementById('end-icon-wrap');
    const kicker = document.getElementById('end-kicker');
    const title = document.getElementById('end-title');
    const msg = document.getElementById('end-message');
    const prizeLabel = document.getElementById('end-prize-label');
    const prizeVal = document.getElementById('end-prize');

    if (outcome === 'training') {
      const pct = Math.round((correctCount / state.questions.length) * 100);
      iconWrap.className = 'end-icon-wrap';
      iconWrap.innerHTML = window.UIIcons.svgMarkup(pct >= 80 ? 'crown' : 'book-open', 'ui-icon-xl');
      kicker.textContent = 'TRENING ZAVRŠEN';
      title.textContent = pct >= 85 ? 'Odlična priprema!' : pct >= 60 ? 'Dobar napredak!' : 'Nastavi da vežbaš!';
      msg.textContent = 'Pogledaj ispod analizu po oblastima i pregledaj postupke za zadatke u kojima si pogrešio.';
      prizeLabel.textContent = 'Uspešnost na treningu';
      prizeVal.textContent = `${correctCount} / ${state.questions.length} (${pct}%)`;
      if (pct >= 80) {
        window.SoundFX.victory();
        window.launchConfetti();
      }
    } else if (outcome === 'win') {
      window.SoundFX.victory();
      iconWrap.className = 'end-icon-wrap';
      iconWrap.innerHTML = window.UIIcons.svgMarkup('crown', 'ui-icon-xl');
      kicker.textContent = 'ČESTITAMO!';
      title.textContent = 'Matematički milioner!';
      msg.textContent = 'Rešio si svih 15 zadataka bez greške i osvojio glavnu nagradu.';
      prizeLabel.textContent = 'Osvojena suma';
      prizeVal.textContent = formatPrize(prize);
      window.launchConfetti();
    } else if (outcome === 'walk') {
      iconWrap.className = 'end-icon-wrap is-walk';
      iconWrap.innerHTML = window.UIIcons.svgMarkup('briefcase', 'ui-icon-xl');
      kicker.textContent = 'MUDRA ODLUKA';
      title.textContent = 'Odustao si na vreme!';
      msg.textContent = 'Sigurno nosiš kući do sada osvojenu sumu.';
      prizeLabel.textContent = 'Osvojena suma';
      prizeVal.textContent = formatPrize(prize);
    } else {
      iconWrap.className = 'end-icon-wrap is-lose';
      iconWrap.innerHTML = window.UIIcons.svgMarkup('sparkles', 'ui-icon-xl');
      kicker.textContent = 'KRAJ IGRE';
      title.textContent = prize > 0 ? 'Dobar pokušaj!' : 'Više sreće sledeći put!';
      msg.textContent = prize > 0
        ? 'Zagarantovana suma je tvoja. Pogledaj postupke ispod i obori sopstveni rekord!'
        : 'Svaki rešen zadatak je odlična vežba. Pogledaj postupak ispod i probaj ponovo!';
      prizeLabel.textContent = 'Osvojena suma';
      prizeVal.textContent = formatPrize(prize);
    }

    document.getElementById('stat-correct').textContent = `${correctCount} / ${state.questions.length}`;
    const usedCount = Object.values(state.lifelines).filter(Boolean).length;
    document.getElementById('stat-lifelines').textContent = `${usedCount} / 3`;
    document.getElementById('stat-swaps').textContent = String(state.swapCount);
    document.getElementById('stat-best').textContent = formatPrize(state.bestScores[state.selectedGrade] || 0, true);

    renderTopicAnalytics();
  }

  /* ---------- Modals & Lifelines ---------- */
  function openModal(titleHtml, bodyNodeOrHtml, footerButtons = []) {
    state.lastFocusedEl = document.activeElement;
    pauseTimer();

    document.getElementById('modal-title').innerHTML = titleHtml;
    const bodyEl = document.getElementById('modal-body');
    bodyEl.textContent = '';
    if (typeof bodyNodeOrHtml === 'string') {
      bodyEl.innerHTML = bodyNodeOrHtml;
    } else if (bodyNodeOrHtml instanceof Node) {
      bodyEl.appendChild(bodyNodeOrHtml);
    }

    const footer = document.getElementById('modal-footer');
    footer.textContent = '';

    if (footerButtons.length === 0) {
      const okBtn = document.createElement('button');
      okBtn.type = 'button';
      okBtn.className = 'btn-primary';
      okBtn.style.padding = '8px 20px';
      okBtn.style.fontSize = '0.84rem';
      okBtn.textContent = 'Razumem';
      okBtn.addEventListener('click', closeModal);
      footer.appendChild(okBtn);
    } else {
      footerButtons.forEach(cfg => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cfg.cls;
        if (cfg.style) Object.assign(btn.style, cfg.style);
        btn.textContent = cfg.label;
        btn.addEventListener('click', () => {
          closeModal();
          if (cfg.onClick) cfg.onClick();
        });
        footer.appendChild(btn);
      });
    }

    document.getElementById('modal-overlay').classList.remove('hidden');
    document.getElementById('btn-close-modal').focus();
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay.classList.contains('hidden')) return;
    overlay.classList.add('hidden');
    resumeTimer();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function isModalOpen() {
    return !document.getElementById('modal-overlay').classList.contains('hidden');
  }

  function useLifeline(type) {
    if (state.lifelines[type] || state.phase === 'locking' || state.phase === 'revealed') return;
    const q = state.questions[state.currentIndex];
    state.lifelines[type] = true;
    window.SoundFX.lifeline();
    updateLifelineButtons();

    if (type === '5050') {
      const wrongIndices = shuffleArray([0, 1, 2, 3].filter(i => i !== q.correct));
      const toEliminate = wrongIndices.slice(0, 2);
      toEliminate.forEach(i => state.eliminated.add(i));

      if (state.selectedOption !== null && state.eliminated.has(state.selectedOption)) {
        cancelSelection();
      }
      const optBtns = document.querySelectorAll('#options-grid .mil-option');
      toEliminate.forEach(i => {
        optBtns[i].classList.add('state-eliminated');
        optBtns[i].disabled = true;
      });
      return;
    }

    if (type === 'audience') {
      const active = [0, 1, 2, 3].filter(i => !state.eliminated.has(i));
      const baseCorrect = state.currentIndex < 5 ? 74 : state.currentIndex < 10 ? 58 : 48;
      const pct = [0, 0, 0, 0];
      const correctShare = Math.min(88, Math.max(38, baseCorrect + Math.floor(Math.random() * 14 - 6)));
      pct[q.correct] = correctShare;

      let remaining = 100 - correctShare;
      const others = active.filter(i => i !== q.correct);
      others.forEach((idx, pos) => {
        if (pos === others.length - 1) {
          pct[idx] = remaining;
        } else {
          const share = Math.floor(Math.random() * (remaining + 1));
          pct[idx] = share;
          remaining -= share;
        }
      });

      const wrap = document.createElement('div');
      const intro = document.createElement('p');
      intro.style.margin = '0 0 12px';
      intro.textContent = 'Publika u studiju je glasala:';
      wrap.appendChild(intro);

      const list = document.createElement('div');
      list.className = 'audience-list';
      [0, 1, 2, 3].forEach(i => {
        const row = document.createElement('div');
        row.className = 'audience-row' + (state.eliminated.has(i) ? ' is-elim' : '');

        const head = document.createElement('div');
        head.className = 'audience-head';
        const left = document.createElement('span');
        left.textContent = `${LETTERS[i]}: ${q.options[i]}`;
        const right = document.createElement('span');
        right.textContent = `${pct[i]}%`;
        head.appendChild(left);
        head.appendChild(right);

        const track = document.createElement('div');
        track.className = 'audience-track';
        const fill = document.createElement('div');
        fill.className = 'audience-fill';
        fill.style.width = `${pct[i]}%`;
        track.appendChild(fill);

        row.appendChild(head);
        row.appendChild(track);
        list.appendChild(row);
      });
      wrap.appendChild(list);

      openModal(`${window.UIIcons.svgMarkup('users', 'ui-icon-lg')} Pomoć publike`, wrap);
      return;
    }

    if (type === 'phone') {
      const friends = [
        { name: 'Profesor Marko', role: 'nastavnik matematike', gender: 'm' },
        { name: 'Ana Petrović', role: 'pobednica opštinskog takmičenja', gender: 'f' },
        { name: 'Koleginica Jelena', role: 'ljubitelj geometrije', gender: 'f' }
      ];
      const friend = friends[state.currentIndex % friends.length];
      const confidence = state.currentIndex < 6 ? '95%' : state.currentIndex < 11 ? '80%' : '70%';
      const sureWord = friend.gender === 'f' ? 'sigurna' : 'siguran';

      const wrap = document.createElement('div');
      const card = document.createElement('div');
      card.className = 'phone-card';
      const av = document.createElement('div');
      av.className = 'phone-avatar';
      av.textContent = friend.name[0];
      const meta = document.createElement('div');
      const nm = document.createElement('div');
      nm.style.fontWeight = '800';
      nm.style.color = 'var(--ink)';
      nm.textContent = friend.name;
      const rl = document.createElement('div');
      rl.style.fontSize = '0.76rem';
      rl.style.color = 'var(--ink-accent)';
      rl.textContent = friend.role;
      meta.appendChild(nm);
      meta.appendChild(rl);
      card.appendChild(av);
      card.appendChild(meta);

      const quote = document.createElement('p');
      quote.className = 'phone-quote';
      window.MathFormat.renderMath(
        quote,
        `„Zdravo! Evo saveta: ${q.hint} Mislim da je tačan odgovor ${LETTERS[q.correct]} (${q.options[q.correct]}) — ${sureWord} sam oko ${confidence}.“`
      );

      wrap.appendChild(card);
      wrap.appendChild(quote);

      openModal(`${window.UIIcons.svgMarkup('phone-call', 'ui-icon-lg')} Pozovi prijatelja`, wrap);
    }
  }

  /* ---------- Initialization ---------- */
  function init() {
    window.UIIcons.hydrateIcons();

    // Theme & Projector init
    let savedTheme = 'dark';
    try {
      savedTheme = localStorage.getItem('matematicki_milioner_theme') || 'dark';
    } catch (e) {}
    applyTheme(savedTheme);

    let savedProj = false;
    try {
      savedProj = localStorage.getItem('matematicki_milioner_projector') === '1';
    } catch (e) {}
    applyProjector(savedProj);

    loadBestScores();
    loadSeenIds();

    // Scratchpad
    scratchpad = window.ScratchpadController.initScratchpad({
      onOpen: () => {},
      onClose: () => {}
    });

    // Header buttons
    document.getElementById('btn-theme').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });

    document.getElementById('btn-projector').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-projector') !== 'true';
      applyProjector(next);
      if (next && document.documentElement.getAttribute('data-theme') !== 'light') {
        applyTheme('light');
      }
    });

    const muteBtn = document.getElementById('btn-mute');
    function updateMuteIcon() {
      const muted = window.SoundFX.isMuted();
      muteBtn.setAttribute('aria-pressed', String(muted));
      muteBtn.setAttribute('aria-label', muted ? 'Uključi zvuk' : 'Isključi zvuk');
      muteBtn.innerHTML = window.UIIcons.svgMarkup(muted ? 'volume-x' : 'volume-2', 'ui-icon');
    }
    updateMuteIcon();
    muteBtn.addEventListener('click', () => {
      window.SoundFX.toggleMute();
      updateMuteIcon();
    });

    // Grade cards
    document.querySelectorAll('.grade-card').forEach(card => {
      card.addEventListener('click', () => {
        state.selectedGrade = card.getAttribute('data-grade');
        document.querySelectorAll('.grade-card').forEach(c => {
          const active = c === card;
          c.classList.toggle('is-selected', active);
          c.setAttribute('aria-pressed', String(active));
        });
        updateBestScoreDisplays();
        window.SoundFX.select();
      });
    });

    // Mode selector (Classic vs Training)
    document.querySelectorAll('[data-game-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.gameMode = btn.getAttribute('data-game-mode');
        document.querySelectorAll('[data-game-mode]').forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', String(active));
        });
        window.SoundFX.select();
      });
    });

    document.getElementById('btn-start-game').addEventListener('click', startGame);
    document.getElementById('btn-play-again').addEventListener('click', startGame);
    document.getElementById('btn-back-menu').addEventListener('click', () => {
      stopTimer();
      switchScreen('start');
    });

    document.getElementById('btn-home').addEventListener('click', () => {
      if (state.screen === 'game' && (state.currentIndex > 0 || state.history.length > 0)) {
        openModal(
          `${window.UIIcons.svgMarkup('alert-triangle', 'ui-icon-lg')} Povratak na početak?`,
          '<p style="margin:0">Trenutna partija će biti prekinuta. Želiš li da se vratiš na početni ekran?</p>',
          [
            { label: 'Nastavi igru', cls: 'btn-secondary', style: { padding: '8px 16px', fontSize: '0.8rem' } },
            {
              label: 'Na početak',
              cls: 'btn-primary',
              style: { padding: '8px 18px', fontSize: '0.8rem' },
              onClick: () => { stopTimer(); switchScreen('start'); }
            }
          ]
        );
      } else {
        stopTimer();
        switchScreen('start');
      }
    });

    // Options
    document.querySelectorAll('#options-grid .mil-option').forEach(btn => {
      btn.addEventListener('click', () => selectOption(parseInt(btn.getAttribute('data-index'), 10)));
    });

    document.getElementById('btn-change-answer').addEventListener('click', cancelSelection);
    document.getElementById('btn-lock-answer').addEventListener('click', lockAnswer);

    document.getElementById('btn-next-step').addEventListener('click', () => {
      const action = document.getElementById('btn-next-step').dataset.action;
      if (action === 'next') {
        state.currentIndex += 1;
        renderQuestion();
      } else if (action === 'win') {
        finishGame('win', PRIZES[PRIZES.length - 1], state.questions.length);
      } else if (action === 'training-done') {
        const okCount = state.history.filter(h => h.isCorrect).length;
        finishGame('training', 0, okCount);
      } else {
        finishGame('lose', getGuaranteedPrize(state.currentIndex), state.currentIndex);
      }
    });

    // Lifelines
    document.querySelectorAll('[data-lifeline]').forEach(btn => {
      btn.addEventListener('click', () => useLifeline(btn.getAttribute('data-lifeline')));
    });

    document.getElementById('btn-swap-question').addEventListener('click', replaceCurrentQuestion);

    document.getElementById('btn-walk-away').addEventListener('click', () => {
      if (state.phase === 'locking' || state.phase === 'revealed') return;
      const currentWon = getCurrentWonPrize();
      openModal(
        `${window.UIIcons.svgMarkup('briefcase', 'ui-icon-lg')} Odustajanje`,
        `<p style="margin:0">Da li si siguran da želiš da odustaneš i zadržiš do sada osvojenu sumu od <strong>${formatPrize(currentWon)}</strong>?</p>`,
        [
          { label: 'Nastavi igru', cls: 'btn-secondary', style: { padding: '8px 16px', fontSize: '0.8rem' } },
          {
            label: 'Odustajem',
            cls: 'btn-primary',
            style: { padding: '8px 18px', fontSize: '0.8rem' },
            onClick: () => finishGame('walk', currentWon, state.currentIndex)
          }
        ]
      );
    });

    document.getElementById('btn-ladder-mobile').addEventListener('click', () => {
      const list = document.createElement('div');
      list.className = 'ladder-list custom-scroll';
      list.style.maxHeight = '60vh';
      list.style.overflowY = 'auto';
      renderLadder(list);
      openModal(`${window.UIIcons.svgMarkup('trophy', 'ui-icon-lg')} Novčana lestvica`, list);
    });

    document.getElementById('btn-scratchpad').addEventListener('click', () => scratchpad.open());
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') closeModal();
    });

    document.getElementById('btn-toggle-review').addEventListener('click', () => {
      const list = document.getElementById('review-list');
      const btn = document.getElementById('btn-toggle-review');
      const isHidden = list.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!isHidden));
      btn.textContent = isHidden
        ? `Pregledaj sva pitanja iz partije (${state.history.length})`
        : 'Sakrij pregled pitanja';
    });

    // Keyboard shortcuts (safely blocked when any modal/scratchpad is open)
    document.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();

      if (scratchpad && scratchpad.isOpen()) {
        if (key === 'escape') scratchpad.close();
        return;
      }

      if (isModalOpen()) {
        if (key === 'escape') closeModal();
        return;
      }

      if (document.activeElement && ['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName)) return;

      if (key === 'm') {
        window.SoundFX.toggleMute();
        updateMuteIcon();
        return;
      }

      if (state.screen !== 'game') return;

      const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
      if (key in map && (state.phase === 'answering' || state.phase === 'confirming')) {
        selectOption(map[key]);
      } else if (key === 'enter') {
        if (state.phase === 'confirming') lockAnswer();
        else if (state.phase === 'revealed') document.getElementById('btn-next-step').click();
      }
    });

    // Register Offline Service Worker
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  window.addEventListener('DOMContentLoaded', init);
})();
