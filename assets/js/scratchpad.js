/* ============================================================
   Dvodelni Pomoćni papir: Tabla za crtanje (<canvas>) + Tekstualne beleške
   Podržava miš, dodir (telefon/tablet) i pametnu tablu.
   ============================================================ */
(function () {
  function initScratchpad({ onOpen, onClose }) {
    const overlay = document.getElementById('scratchpad-overlay');
    const tabDraw = document.getElementById('tab-scratch-draw');
    const tabText = document.getElementById('tab-scratch-text');
    const panelDraw = document.getElementById('panel-scratch-draw');
    const panelText = document.getElementById('panel-scratch-text');
    const textarea = document.getElementById('scratchpad-input');
    const canvas = document.getElementById('scratchpad-canvas');
    const btnClear = document.getElementById('btn-clear-scratchpad');
    const btnEraser = document.getElementById('btn-scratch-eraser');
    const btnClose = document.getElementById('btn-close-scratchpad');
    const btnDone = document.getElementById('btn-done-scratchpad');
    const swatches = document.querySelectorAll('[data-pen-color]');

    let activeTab = 'draw';
    let penColor = '#fbbf24';
    let eraserMode = false;
    let drawing = false;
    let lastPt = null;
    let ctx = canvas ? canvas.getContext('2d') : null;
    let initializedSize = false;

    function resizeCanvasPreserve() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width === targetW && canvas.height === targetH && initializedSize) return;

      let prev = null;
      if (initializedSize && canvas.width > 0 && canvas.height > 0) {
        prev = document.createElement('canvas');
        prev.width = canvas.width;
        prev.height = canvas.height;
        prev.getContext('2d').drawImage(canvas, 0, 0);
      }

      canvas.width = targetW;
      canvas.height = targetH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (prev) {
        ctx.drawImage(prev, 0, 0, rect.width, rect.height);
      }
      initializedSize = true;
    }

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    function startDraw(e) {
      if (!ctx) return;
      e.preventDefault();
      resizeCanvasPreserve();
      drawing = true;
      lastPt = getPoint(e);
      if (canvas.setPointerCapture && e.pointerId !== undefined) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }

    function moveDraw(e) {
      if (!drawing || !ctx || !lastPt) return;
      e.preventDefault();
      const pt = getPoint(e);
      ctx.save();
      if (eraserMode) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = penColor;
        ctx.lineWidth = 3;
      }
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
      lastPt = pt;
    }

    function endDraw() {
      drawing = false;
      lastPt = null;
    }

    function switchTab(name) {
      activeTab = name;
      const isDraw = name === 'draw';
      tabDraw.classList.toggle('is-active', isDraw);
      tabText.classList.toggle('is-active', !isDraw);
      tabDraw.setAttribute('aria-selected', String(isDraw));
      tabText.setAttribute('aria-selected', String(!isDraw));
      panelDraw.classList.toggle('hidden', !isDraw);
      panelText.classList.toggle('hidden', isDraw);
      if (isDraw) {
        requestAnimationFrame(resizeCanvasPreserve);
      } else {
        textarea.focus();
      }
    }

    function clearCanvas() {
      if (!canvas || !ctx) return;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }

    function clearAll() {
      textarea.value = '';
      clearCanvas();
    }

    function open() {
      overlay.classList.remove('hidden');
      if (activeTab === 'draw') {
        requestAnimationFrame(resizeCanvasPreserve);
      } else {
        textarea.focus();
      }
      if (onOpen) onOpen();
    }

    function close() {
      if (overlay.classList.contains('hidden')) return;
      overlay.classList.add('hidden');
      if (onClose) onClose();
    }

    function isOpen() {
      return !overlay.classList.contains('hidden');
    }

    if (canvas) {
      canvas.addEventListener('pointerdown', startDraw);
      canvas.addEventListener('pointermove', moveDraw);
      canvas.addEventListener('pointerup', endDraw);
      canvas.addEventListener('pointercancel', endDraw);
      canvas.addEventListener('pointerleave', endDraw);
    }

    tabDraw.addEventListener('click', () => switchTab('draw'));
    tabText.addEventListener('click', () => switchTab('text'));

    swatches.forEach(btn => {
      btn.addEventListener('click', () => {
        penColor = btn.getAttribute('data-pen-color');
        eraserMode = false;
        btnEraser.classList.remove('is-active');
        btnEraser.setAttribute('aria-pressed', 'false');
        swatches.forEach(s => s.classList.toggle('is-active', s === btn));
      });
    });

    btnEraser.addEventListener('click', () => {
      eraserMode = !eraserMode;
      btnEraser.classList.toggle('is-active', eraserMode);
      btnEraser.setAttribute('aria-pressed', String(eraserMode));
    });

    btnClear.addEventListener('click', () => {
      if (activeTab === 'draw') clearCanvas();
      else textarea.value = '';
    });

    btnClose.addEventListener('click', close);
    btnDone.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    return { open, close, isOpen, clearAll };
  }

  window.ScratchpadController = { initScratchpad };
})();
