(function () {
  'use strict';

  const DATA = window.GUJARATI_DATA;
  const CRAYON_COLORS = [
    { name: 'Red', value: '#ff595e' },
    { name: 'Orange', value: '#ff924c' },
    { name: 'Blue', value: '#1982c4' },
    { name: 'Green', value: '#2ec4b6' },
    { name: 'Purple', value: '#8338ec' },
    { name: 'Pink', value: '#ff4d8d' },
    { name: 'Rainbow', value: 'rainbow' }
  ];

  const state = {
    mode: 'learn',
    category: 'numbers',
    font: 'playful',
    stars: 0,
    soundEnabled: true,
    modalIndex: 0,
    traceIndex: 0,
    crayonColor: '#ff595e',
    quizTarget: null,
    quizLocked: false,
    countTarget: null,
    countLocked: false,
    countedIndices: new Set(),
    voices: []
  };

  // DOM Elements
  const starCountEl = document.getElementById('star-count');
  const starJarEl = document.querySelector('.star-jar');
  const soundToggleBtn = document.getElementById('sound-toggle');
  const categoryBarEl = document.getElementById('category-bar');
  const cardGridEl = document.getElementById('card-grid');

  // Modal Elements
  const modalBackdrop = document.getElementById('spotlight-modal');
  const modalCard = modalBackdrop.querySelector('.modal-card');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCharEl = document.getElementById('modal-char');
  const modalEmojiEl = document.getElementById('modal-emoji');
  const modalGuWordEl = document.getElementById('modal-gu-word');
  const modalRomanWordEl = document.getElementById('modal-roman-word');
  const modalCountDotsEl = document.getElementById('modal-count-dots');
  const modalSpeakBtn = document.getElementById('modal-speak');
  const modalTraceBtn = document.getElementById('modal-trace-go');
  const modalPrevBtn = document.getElementById('modal-prev');
  const modalNextBtn = document.getElementById('modal-next');

  // Trace Elements
  const guideCanvas = document.getElementById('trace-guide-canvas');
  const drawCanvas = document.getElementById('trace-draw-canvas');
  const guideCtx = guideCanvas.getContext('2d', { willReadFrequently: true });
  const drawCtx = drawCanvas.getContext('2d', { willReadFrequently: true });
  const traceEmojiEl = document.getElementById('trace-emoji');
  const traceRomanEl = document.getElementById('trace-roman');
  const traceWordEl = document.getElementById('trace-word');
  const traceProgressEl = document.getElementById('trace-progress-text');
  const crayonPaletteEl = document.getElementById('crayon-palette');

  // Quiz & Count Elements
  const quizEmojiEl = document.getElementById('quiz-target-emoji');
  const quizHintMainEl = document.getElementById('quiz-target-hint');
  const quizHintSubEl = document.getElementById('quiz-target-sub');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const countTrayEl = document.getElementById('count-items-tray');
  const countOptionsEl = document.getElementById('count-options');
  const countFeedbackEl = document.getElementById('count-feedback');

  // Audio Context (lazy-created on user gesture)
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = 'sine', delay = 0, gainVal = 0.14) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPopSound() {
    playTone(520, 0.09, 'triangle', 0, 0.16);
    playTone(760, 0.1, 'sine', 0.04, 0.12);
  }

  function playSuccessMelody() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, 0.18, 'triangle', idx * 0.08, 0.15));
  }

  function playBoopSound() {
    playTone(260, 0.14, 'sine', 0, 0.12);
    playTone(210, 0.16, 'sine', 0.09, 0.1);
  }

  function playCountNote(step) {
    const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77];
    const freq = scale[Math.min(step, scale.length - 1)];
    playTone(freq, 0.18, 'triangle', 0, 0.15);
  }

  // Speech Synthesis
  function refreshVoices() {
    if ('speechSynthesis' in window) {
      state.voices = window.speechSynthesis.getVoices() || [];
    }
  }
  refreshVoices();
  if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function speakItem(item, speakWord = true) {
    playPopSound();
    if (!state.soundEnabled || !('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
      const guVoice = state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('gu'));
      const utterance = new SpeechSynthesisUtterance();
      utterance.rate = 0.85;
      utterance.pitch = 1.1;

      if (guVoice) {
        utterance.voice = guVoice;
        utterance.lang = guVoice.lang;
        if (item.guName) {
          utterance.text = item.guName;
        } else {
          utterance.text = speakWord ? `${item.char}. ${item.word}` : item.char;
        }
      } else {
        // Friendly phonetic fallback when OS has no Gujarati TTS voice installed
        utterance.lang = 'en-IN';
        if (item.enName) {
          utterance.text = `${item.roman}. ${item.enName}`;
        } else {
          utterance.text = speakWord ? `${item.roman}. ${item.wordRoman}` : item.roman;
        }
      }

      window.speechSynthesis.speak(utterance);
    } catch (_) {
      // Ignore speech errors silently
    }
  }

  // Stars & Confetti
  function loadStars() {
    try {
      const saved = localStorage.getItem('gujarati_kids_stars');
      if (saved) state.stars = parseInt(saved, 10) || 0;
    } catch (_) {
      state.stars = 0;
    }
    starCountEl.textContent = state.stars;
  }

  function addStars(amount = 1) {
    state.stars += amount;
    starCountEl.textContent = state.stars;
    starJarEl.classList.remove('pop');
    void starJarEl.offsetWidth;
    starJarEl.classList.add('pop');
    try {
      localStorage.setItem('gujarati_kids_stars', String(state.stars));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // Confetti particle engine
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiAnimating = false;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function launchConfetti(count = 55) {
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff70a6'];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 12 - 3,
        size: 6 + Math.random() * 7,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        life: 85 + Math.random() * 35
      });
    }
    if (!confettiAnimating) {
      confettiAnimating = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0);
    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vRot;
      p.life -= 1;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.min(1, p.life / 25);
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }
    if (confettiPieces.length > 0) {
      requestAnimationFrame(tickConfetti);
    } else {
      confettiAnimating = false;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // Helpers
  function getActiveItems() {
    return DATA[state.category] || DATA.numbers;
  }

  function getFontFamilyString(fontId) {
    if (fontId === 'sans') {
      return "'Noto Sans Gujarati', 'Nirmala UI', 'Shruti', sans-serif";
    }
    if (fontId === 'serif') {
      return "'Noto Serif Gujarati', 'Shruti', Georgia, serif";
    }
    return "'Baloo Bhai 2', 'Noto Sans Gujarati', 'Nirmala UI', sans-serif";
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Font Switcher
  function setGlobalFont(fontId) {
    state.font = fontId;
    document.body.classList.remove('font-sans-guj', 'font-serif-guj', 'font-playful-guj');
    const fontDef = DATA.fonts.find((f) => f.id === fontId) || DATA.fonts[2];
    document.body.classList.add(fontDef.cssClass);

    document.querySelectorAll('.font-switcher .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.font === fontId);
    });
    setModalFont(fontId);

    if (state.mode === 'trace') {
      renderTraceBoard();
    }
  }

  function setModalFont(fontId) {
    modalCard.classList.remove('font-sans-guj', 'font-serif-guj', 'font-playful-guj');
    const fontDef = DATA.fonts.find((f) => f.id === fontId) || DATA.fonts[2];
    modalCard.classList.add(fontDef.cssClass);

    document.querySelectorAll('[data-modal-font]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.modalFont === fontId);
    });
  }

  // Mode & Category Switching
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    document.querySelectorAll('.mode-view').forEach((view) => {
      view.classList.toggle('active', view.id === `view-${mode}`);
    });

    // Count mode only uses numbers, so hide category bar there
    categoryBarEl.classList.toggle('hidden', mode === 'count');

    if (mode === 'learn') renderLearnGrid();
    if (mode === 'trace') renderTraceBoard();
    if (mode === 'quiz') startQuizRound();
    if (mode === 'count') startCountRound();
  }

  function setCategory(category) {
    state.category = category;
    state.traceIndex = 0;
    document.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });

    if (state.mode === 'learn') renderLearnGrid();
    if (state.mode === 'trace') renderTraceBoard();
    if (state.mode === 'quiz') startQuizRound();
  }

  // MODE 1: LEARN GRID + SPOTLIGHT MODAL
  function renderLearnGrid() {
    const items = getActiveItems();
    cardGridEl.innerHTML = '';

    items.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'learn-card';
      card.style.background = item.color;

      const labelText = item.guName || item.word;
      const romanText = item.value !== undefined ? `${item.roman} (${item.value})` : `${item.roman} • ${item.wordRoman}`;

      card.innerHTML = `
        <span class="learn-card-char">${item.char}</span>
        <span class="learn-card-emoji">${item.emoji}</span>
        <span class="learn-card-label">${labelText}</span>
        <span class="learn-card-roman">${romanText}</span>
      `;

      card.addEventListener('click', () => {
        openSpotlight(idx);
      });
      cardGridEl.appendChild(card);
    });
  }

  function openSpotlight(index) {
    const items = getActiveItems();
    state.modalIndex = (index + items.length) % items.length;
    const item = items[state.modalIndex];

    setModalFont(state.font);
    modalCharEl.textContent = item.char;
    modalEmojiEl.textContent = item.emoji;

    if (item.value !== undefined) {
      modalGuWordEl.textContent = item.guName;
      modalRomanWordEl.textContent = `${item.roman} • ${item.enName} (${item.value})`;
      renderModalCountingDots(item);
    } else {
      modalGuWordEl.textContent = item.word;
      modalRomanWordEl.textContent = `${item.roman} • ${item.wordRoman} (${item.enWord})`;
      modalCountDotsEl.hidden = true;
      modalCountDotsEl.innerHTML = '';
    }

    modalBackdrop.hidden = false;
    speakItem(item, true);
  }

  function renderModalCountingDots(item) {
    if (item.value === 0) {
      modalCountDotsEl.hidden = false;
      modalCountDotsEl.innerHTML = '<span style="color:#6c757d;font-weight:600;">શૂન્ય એટલે કંઈ નહીં! (Zero = Empty!)</span>';
      return;
    }

    modalCountDotsEl.hidden = false;
    modalCountDotsEl.innerHTML = '';
    let tappedCount = 0;

    for (let i = 0; i < item.value; i++) {
      const dotBtn = document.createElement('button');
      dotBtn.type = 'button';
      dotBtn.className = 'modal-dot-btn';
      dotBtn.textContent = item.emoji;
      dotBtn.setAttribute('aria-label', `Count ${i + 1}`);
      dotBtn.addEventListener('click', () => {
        if (!dotBtn.classList.contains('tapped')) {
          dotBtn.classList.add('tapped');
          tappedCount += 1;
          playCountNote(tappedCount - 1);
          dotBtn.textContent = `${item.emoji} ${DATA.numbers[tappedCount].char}`;
          if (tappedCount === item.value) {
            playSuccessMelody();
          }
        }
      });
      modalCountDotsEl.appendChild(dotBtn);
    }
  }

  function closeSpotlight() {
    modalBackdrop.hidden = true;
  }

  // MODE 2: TRACE CANVAS
  let isDrawing = false;
  let lastPt = null;
  let rainbowHue = 0;
  let traceCelebrated = false;
  let guideMaskPoints = [];

  function initCrayonPalette() {
    crayonPaletteEl.innerHTML = '';
    CRAYON_COLORS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crayon-swatch' + (c.value === state.crayonColor ? ' active' : '');
      btn.title = c.name;
      btn.style.background =
        c.value === 'rainbow'
          ? 'conic-gradient(#ff595e, #ffca3a, #8ac926, #1982c4, #8338ec, #ff595e)'
          : c.value;
      btn.addEventListener('click', () => {
        state.crayonColor = c.value;
        document.querySelectorAll('.crayon-swatch').forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        playPopSound();
      });
      crayonPaletteEl.appendChild(btn);
    });
  }

  function renderTraceBoard() {
    const items = getActiveItems();
    state.traceIndex = (state.traceIndex + items.length) % items.length;
    const item = items[state.traceIndex];

    traceEmojiEl.textContent = item.emoji;
    if (item.value !== undefined) {
      traceRomanEl.textContent = `${item.roman} (${item.value})`;
      traceWordEl.textContent = `${item.char} • ${item.guName}`;
    } else {
      traceRomanEl.textContent = `${item.roman} • ${item.enWord}`;
      traceWordEl.textContent = `${item.char} • ${item.word}`;
    }

    clearTraceDrawing();
    drawGuideCharacter(item.char);
  }

  function drawGuideCharacter(char) {
    const w = guideCanvas.width;
    const h = guideCanvas.height;
    guideCtx.clearRect(0, 0, w, h);

    // Subtle ruled lines like a kid's notebook
    guideCtx.save();
    guideCtx.strokeStyle = '#e7eff8';
    guideCtx.lineWidth = 2;
    guideCtx.setLineDash([8, 8]);
    [h * 0.25, h * 0.5, h * 0.75].forEach((y) => {
      guideCtx.beginPath();
      guideCtx.moveTo(20, y);
      guideCtx.lineTo(w - 20, y);
      guideCtx.stroke();
    });
    guideCtx.beginPath();
    guideCtx.moveTo(w / 2, 20);
    guideCtx.lineTo(w / 2, h - 20);
    guideCtx.stroke();
    guideCtx.restore();

    // Draw big faint guide character
    const fontSize = char.length > 1 ? 230 : 285;
    guideCtx.save();
    guideCtx.font = `800 ${fontSize}px ${getFontFamilyString(state.font)}`;
    guideCtx.textAlign = 'center';
    guideCtx.textBaseline = 'middle';

    // Fill soft tint
    guideCtx.fillStyle = 'rgba(155, 93, 229, 0.14)';
    guideCtx.fillText(char, w / 2, h / 2 + 12);

    // Dashed outline for clear tracing path
    guideCtx.strokeStyle = 'rgba(155, 93, 229, 0.45)';
    guideCtx.lineWidth = 4;
    guideCtx.setLineDash([10, 8]);
    guideCtx.strokeText(char, w / 2, h / 2 + 12);
    guideCtx.restore();

    // Build sampled mask points of the guide character for coverage tracking
    buildGuideMaskPoints(char, fontSize);
  }

  function buildGuideMaskPoints(char, fontSize) {
    const temp = document.createElement('canvas');
    temp.width = guideCanvas.width;
    temp.height = guideCanvas.height;
    const tCtx = temp.getContext('2d');
    tCtx.font = `800 ${fontSize}px ${getFontFamilyString(state.font)}`;
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#000';
    tCtx.fillText(char, temp.width / 2, temp.height / 2 + 12);

    const imgData = tCtx.getImageData(0, 0, temp.width, temp.height).data;
    guideMaskPoints = [];
    for (let y = 0; y < temp.height; y += 8) {
      for (let x = 0; x < temp.width; x += 8) {
        const alpha = imgData[(y * temp.width + x) * 4 + 3];
        if (alpha > 80) {
          guideMaskPoints.push([x, y]);
        }
      }
    }
  }

  function clearTraceDrawing() {
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    traceCelebrated = false;
    traceProgressEl.textContent = '0%';
  }

  function getCanvasCoords(evt) {
    const rect = drawCanvas.getBoundingClientRect();
    const scaleX = drawCanvas.width / rect.width;
    const scaleY = drawCanvas.height / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  function strokeTraceSegment(from, to) {
    drawCtx.save();
    drawCtx.lineCap = 'round';
    drawCtx.lineJoin = 'round';
    drawCtx.lineWidth = 24;

    if (state.crayonColor === 'rainbow') {
      rainbowHue = (rainbowHue + 7) % 360;
      drawCtx.strokeStyle = `hsl(${rainbowHue}, 90%, 55%)`;
    } else {
      drawCtx.strokeStyle = state.crayonColor;
    }

    drawCtx.beginPath();
    drawCtx.moveTo(from.x, from.y);
    drawCtx.lineTo(to.x, to.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function updateTraceProgress() {
    if (!guideMaskPoints.length) return;
    const imgData = drawCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height).data;
    let hit = 0;
    for (let i = 0; i < guideMaskPoints.length; i++) {
      const [x, y] = guideMaskPoints[i];
      const alpha = imgData[(y * drawCanvas.width + x) * 4 + 3];
      if (alpha > 40) hit += 1;
    }
    const pct = Math.min(100, Math.round((hit / guideMaskPoints.length) * 115));
    traceProgressEl.textContent = `${pct}%`;

    if (pct >= 75 && !traceCelebrated) {
      traceCelebrated = true;
      celebrateTraceComplete();
    }
  }

  function celebrateTraceComplete() {
    playSuccessMelody();
    launchConfetti(60);
    addStars(1);
    const items = getActiveItems();
    speakItem(items[state.traceIndex], false);
  }

  drawCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    drawCanvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    lastPt = getCanvasCoords(e);
    strokeTraceSegment(lastPt, { x: lastPt.x + 0.1, y: lastPt.y + 0.1 });
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || !lastPt) return;
    const pt = getCanvasCoords(e);
    strokeTraceSegment(lastPt, pt);
    lastPt = pt;
  });

  function endTraceStroke() {
    if (!isDrawing) return;
    isDrawing = false;
    lastPt = null;
    updateTraceProgress();
  }

  drawCanvas.addEventListener('pointerup', endTraceStroke);
  drawCanvas.addEventListener('pointercancel', endTraceStroke);

  // MODE 3: POP QUIZ
  function startQuizRound() {
    const items = getActiveItems();
    state.quizLocked = false;
    quizFeedbackEl.textContent = '';
    quizFeedbackEl.classList.remove('oops');

    const shuffled = shuffleArray(items);
    const target = shuffled[0];
    const choices = shuffleArray(shuffled.slice(0, Math.min(4, shuffled.length)));
    state.quizTarget = target;

    quizEmojiEl.textContent = target.emoji;
    if (target.value !== undefined) {
      quizHintMainEl.textContent = `${target.roman} (${target.value})`;
      quizHintSubEl.textContent = `${target.guName} • ${target.enName}`;
    } else {
      quizHintMainEl.textContent = target.roman;
      quizHintSubEl.textContent = `${target.wordRoman} • ${target.enWord}`;
    }

    quizOptionsEl.innerHTML = '';
    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bubble-card';
      btn.style.background = choice.color;
      btn.textContent = choice.char;
      btn.addEventListener('click', () => handleQuizChoice(btn, choice));
      quizOptionsEl.appendChild(btn);
    });

    speakItem(target, false);
  }

  function handleQuizChoice(btn, choice) {
    if (state.quizLocked) return;

    if (choice.char === state.quizTarget.char) {
      state.quizLocked = true;
      btn.classList.add('correct');
      quizFeedbackEl.classList.remove('oops');
      quizFeedbackEl.textContent = 'શાબાશ! 🎉 Awesome!';
      playSuccessMelody();
      launchConfetti(50);
      addStars(1);
      setTimeout(() => {
        if (state.mode === 'quiz') startQuizRound();
      }, 1250);
    } else {
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      quizFeedbackEl.classList.add('oops');
      quizFeedbackEl.textContent = 'ફરી પ્રયાસ કરો! 💪 Try again!';
      playBoopSound();
    }
  }

  // MODE 4: COUNT & MATCH
  function startCountRound() {
    const countableNumbers = DATA.numbers.filter((n) => n.value >= 1 && n.value <= 10);
    const shuffled = shuffleArray(countableNumbers);
    const target = shuffled[0];
    const choices = shuffleArray(shuffled.slice(0, 4));

    state.countTarget = target;
    state.countLocked = false;
    state.countedIndices = new Set();
    countFeedbackEl.textContent = '';
    countFeedbackEl.classList.remove('oops');

    countTrayEl.innerHTML = '';
    for (let i = 0; i < target.value; i++) {
      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.className = 'count-item-btn';
      itemBtn.textContent = target.emoji;
      itemBtn.setAttribute('aria-label', `Item ${i + 1}`);
      itemBtn.addEventListener('click', () => {
        if (!state.countedIndices.has(i)) {
          state.countedIndices.add(i);
          const countNum = state.countedIndices.size;
          itemBtn.classList.add('counted');
          const badge = document.createElement('span');
          badge.className = 'count-badge';
          badge.textContent = DATA.numbers[countNum].char;
          itemBtn.appendChild(badge);
          playCountNote(countNum - 1);
        }
      });
      countTrayEl.appendChild(itemBtn);
    }

    countOptionsEl.innerHTML = '';
    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bubble-card';
      btn.style.background = choice.color;
      btn.textContent = choice.char;
      btn.addEventListener('click', () => handleCountChoice(btn, choice));
      countOptionsEl.appendChild(btn);
    });
  }

  function handleCountChoice(btn, choice) {
    if (state.countLocked) return;

    if (choice.value === state.countTarget.value) {
      state.countLocked = true;
      btn.classList.add('correct');
      countFeedbackEl.classList.remove('oops');
      countFeedbackEl.textContent = `સાચું! ${state.countTarget.char} (${state.countTarget.guName}) 🌟`;
      playSuccessMelody();
      launchConfetti(55);
      addStars(1);
      speakItem(state.countTarget, true);
      setTimeout(() => {
        if (state.mode === 'count') startCountRound();
      }, 1350);
    } else {
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      countFeedbackEl.classList.add('oops');
      countFeedbackEl.textContent = 'ગણો અને ફરી પ્રયાસ કરો! 👆 Count & try again!';
      playBoopSound();
    }
  }

  // Event Listeners Wiring
  document.querySelectorAll('.font-switcher .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setGlobalFont(btn.dataset.font);
      playPopSound();
    });
  });

  document.querySelectorAll('[data-modal-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setModalFont(btn.dataset.modalFont);
      playPopSound();
    });
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPopSound();
      setMode(btn.dataset.mode);
    });
  });

  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPopSound();
      setCategory(btn.dataset.category);
    });
  });

  soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    if (state.soundEnabled) playPopSound();
  });

  // Modal controls
  modalCloseBtn.addEventListener('click', closeSpotlight);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeSpotlight();
  });
  modalPrevBtn.addEventListener('click', () => openSpotlight(state.modalIndex - 1));
  modalNextBtn.addEventListener('click', () => openSpotlight(state.modalIndex + 1));
  modalSpeakBtn.addEventListener('click', () => {
    speakItem(getActiveItems()[state.modalIndex], true);
  });
  modalTraceBtn.addEventListener('click', () => {
    state.traceIndex = state.modalIndex;
    closeSpotlight();
    setMode('trace');
  });

  // Trace controls
  document.getElementById('trace-speak-btn').addEventListener('click', () => {
    speakItem(getActiveItems()[state.traceIndex], true);
  });
  document.getElementById('trace-clear').addEventListener('click', () => {
    playPopSound();
    clearTraceDrawing();
  });
  document.getElementById('trace-done').addEventListener('click', () => {
    if (!traceCelebrated) {
      traceCelebrated = true;
      celebrateTraceComplete();
    } else {
      playSuccessMelody();
      launchConfetti(40);
    }
  });
  document.getElementById('trace-prev').addEventListener('click', () => {
    state.traceIndex -= 1;
    playPopSound();
    renderTraceBoard();
  });
  document.getElementById('trace-next').addEventListener('click', () => {
    state.traceIndex += 1;
    playPopSound();
    renderTraceBoard();
  });

  // Quiz speak button
  document.getElementById('quiz-speak-btn').addEventListener('click', () => {
    if (state.quizTarget) speakItem(state.quizTarget, false);
  });

  // Keyboard Escape for modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) {
      closeSpotlight();
    }
  });

  // Initialize App
  loadStars();
  initCrayonPalette();
  setGlobalFont('playful');
  setMode('learn');

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (state.mode === 'trace') {
        renderTraceBoard();
      }
    });
  }
})();
