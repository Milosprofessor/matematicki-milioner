/* ============================================================
   Sintetizovani Web Audio zvuci + ugrađene offline konfete
   (0 spoljnih audio fajlova i 0 eksternih CDN biblioteka)
   ============================================================ */
(function () {
  const SoundFX = (() => {
    let ctx = null;
    let muted = false;

    try {
      muted = localStorage.getItem('matematicki_milioner_muted') === '1';
    } catch (e) {}

    function ensureCtx() {
      if (muted) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function tone(freq, duration, type = 'sine', vol = 0.12, delay = 0) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    return {
      isMuted: () => muted,
      toggleMute() {
        muted = !muted;
        try {
          localStorage.setItem('matematicki_milioner_muted', muted ? '1' : '0');
        } catch (e) {}
        return muted;
      },
      select() {
        tone(440, 0.12, 'triangle', 0.11);
      },
      lock() {
        tone(220, 0.35, 'sawtooth', 0.08, 0);
        tone(330, 0.45, 'triangle', 0.10, 0.12);
      },
      correct() {
        tone(523.25, 0.16, 'triangle', 0.14, 0);
        tone(659.25, 0.16, 'triangle', 0.14, 0.11);
        tone(783.99, 0.32, 'triangle', 0.16, 0.22);
      },
      wrong() {
        tone(220, 0.28, 'sawtooth', 0.12, 0);
        tone(165, 0.5, 'sawtooth', 0.14, 0.18);
      },
      lifeline() {
        tone(587.33, 0.1, 'sine', 0.12, 0);
        tone(880, 0.22, 'sine', 0.12, 0.08);
      },
      victory() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
        notes.forEach((n, i) => tone(n, i === 5 ? 0.6 : 0.18, 'triangle', 0.16, i * 0.13));
      }
    };
  })();

  function launchConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');

    const colors = ['#fcd34d', '#38bdf8', '#34d399', '#f59e0b', '#f472b6', '#a78bfa'];
    const particles = Array.from({ length: 110 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.52,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.vx *= 0.99;
        p.rot += p.vrot;
        if (frame > 85) p.life -= 0.025;
        if (p.life > 0 && p.y < canvas.height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive > 0 && frame < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add('hidden');
      }
    }
    requestAnimationFrame(tick);
  }

  window.SoundFX = SoundFX;
  window.launchConfetti = launchConfetti;
})();
