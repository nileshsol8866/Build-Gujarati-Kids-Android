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

  const PICTURE_CATEGORIES = new Set(['colors', 'animals', 'birds', 'daily']);
  const MATH_EMOJIS = ['🍎', '🎈', '⭐', '🦋', '🌸', '🐥', '🍓', '🍬', '🍪'];
  const GAMES_UNLOCK_POINTS = 100;

  const I18N = {
    gu: {
      brand_title: 'ગુજરાતી રમત',
      brand_subtitle: 'ગુજરાતી, ABCD, 123 અને રમતો શીખો!',
      font_label: 'ફોન્ટ:',
      font_sans: 'સરળ',
      font_serif: 'પુસ્તક',
      font_playful: 'રમતિયાળ',
      tab_learn: 'શીખો',
      tab_trace: 'લખો',
      tab_read: 'વાંચો',
      tab_quiz: 'ફોડો',
      tab_count: 'ગણો',
      tab_math: 'ગણિત',
      tab_games: 'રમતો',
      read_words: '🔤 સરળ શબ્દો',
      read_sentences: '💬 વાક્યો',
      read_paragraphs: '📜 મોટા ફકરા',
      speed_normal: '🐇 સામાન્ય',
      speed_slow: '🐢 ધીમે',
      cat_numbers: '૧૨૩ અંક (ગુજરાતી)',
      cat_vowels: 'અઆઇ સ્વર',
      cat_consonants: 'કખગ કક્કો',
      cat_engNumbers: '123 અંક (English)',
      cat_abcd: 'ABC • ABCD',
      cat_colors: '🎨 રંગો',
      cat_animals: '🦁 પ્રાણીઓ',
      cat_birds: '🦚 પક્ષીઓ',
      cat_daily: '🏠 વસ્તુઓ',
      menu_open: '☰ બદલો ▾',
      menu_close: '✕ બંધ કરો ▴',
      btn_listen: '🔊 સાંભળો',
      btn_speak: '🔊 સાંભળો',
      btn_trace: '✏️ લખો',
      btn_prev: '⬅️ પાછળ',
      btn_next: 'આગળ ➡️',
      btn_clear: '🧹 સાફ કરો',
      btn_done: '⭐ થઈ ગયું!',
      trace_crayon: 'રંગ પસંદ કરો:',
      trace_hint: 'આંગળી કે માઉસથી અક્ષર પર ચલાવો!',
      trace_first: 'પહેલા અક્ષર પર થોડું લખો! ✏️',
      quiz_instruction: 'આ ઓળખો અને ટચ કરો!',
      count_instruction: 'કેટલા છે? ગણો અને સાચો અંક પસંદ કરો!',
      math_add: '➕ સરવાળા',
      math_sub: '➖ બાદબાકી',
      math_mix: '🎲 મિક્સ',
      math_instruction: 'ગણો અને જવાબ પસંદ કરો!',
      awesome: 'શાબાશ! 🎉 +10 ⭐',
      try_again: 'ફરી પ્રયાસ કરો! 💪',
      count_try_again: 'ગણો અને ફરી પ્રયાસ કરો! 👆',
      math_try_again: 'ફરી ગણો અને પ્રયાસ કરો! 💪',
      zero_empty: 'શૂન્ય એટલે કંઈ નહીં! (Zero = Empty!)',
      lock_title: 'રમતો ખોલવા માટે ૧૦૦ પોઈન્ટ મેળવો!',
      lock_tip_quiz: '🎈 ફોડો / 🍎 ગણો / ➕ ગણિત / ✏️ લખો = +10 ⭐',
      lock_tip_learn: '🎨 શીખો કાર્ડ = +2 ⭐',
      go_learn: '🎨 શીખો',
      go_quiz: '🎈 ફોડો (+10 ⭐)',
      go_math: '➕ ગણિત (+10 ⭐)',
      game_snake: '🐍 સાપ-સીડી',
      game_ludo: '🎲 લુડો',
      game_ttt: '❌⭕ ચોકડી-મીંડું',
      p_2p: '👥 2 પ્લેયર',
      p_4p: '👥 4 પ્લેયર',
      btn_roll: 'પાસો ફેંકો',
      btn_new_game: '🔄 નવી રમત'
    },
    en: {
      brand_title: 'Kids Learn & Play',
      brand_subtitle: 'Learn Gujarati, ABCD, 123 & Games!',
      font_label: 'Font:',
      font_sans: 'Clean',
      font_serif: 'Book',
      font_playful: 'Playful',
      tab_learn: 'Learn',
      tab_trace: 'Trace',
      tab_read: 'Read',
      tab_quiz: 'Quiz',
      tab_count: 'Count',
      tab_math: 'Math',
      tab_games: 'Games',
      read_words: '🔤 Simple Words',
      read_sentences: '💬 Sentences',
      read_paragraphs: '📜 Paragraphs',
      speed_normal: '🐇 Normal',
      speed_slow: '🐢 Slow',
      cat_numbers: '123 Gujarati',
      cat_vowels: 'Gujarati Vowels',
      cat_consonants: 'Gujarati Letters',
      cat_engNumbers: '123 English',
      cat_abcd: 'ABC • ABCD',
      cat_colors: '🎨 Colors',
      cat_animals: '🦁 Animals',
      cat_birds: '🦚 Birds',
      cat_daily: '🏠 Daily Life',
      menu_open: '☰ Topics ▾',
      menu_close: '✕ Close ▴',
      btn_listen: '🔊 Listen',
      btn_speak: '🔊 Speak',
      btn_trace: '✏️ Trace',
      btn_prev: '⬅️ Prev',
      btn_next: 'Next ➡️',
      btn_clear: '🧹 Clear',
      btn_done: '⭐ Done!',
      trace_crayon: 'Pick a Crayon:',
      trace_hint: 'Trace the character with finger or mouse!',
      trace_first: 'Please trace the character first! ✏️',
      quiz_instruction: 'Find & tap the match!',
      count_instruction: 'How many? Count & pick the number!',
      math_add: '➕ Add',
      math_sub: '➖ Subtract',
      math_mix: '🎲 Mix',
      math_instruction: 'Count and pick the answer!',
      awesome: 'Awesome! 🎉 +10 ⭐',
      try_again: 'Try again! 💪',
      count_try_again: 'Count & try again! 👆',
      math_try_again: 'Count again & retry! 💪',
      zero_empty: 'Zero means nothing! (Empty!)',
      lock_title: 'Earn 100 Points to Unlock Games!',
      lock_tip_quiz: '🎈 Pop Quiz / 🍎 Count / ➕ Math / ✏️ Trace = +10 ⭐',
      lock_tip_learn: '🎨 Learn Cards = +2 ⭐',
      go_learn: '🎨 Learn',
      go_quiz: '🎈 Pop Quiz (+10 ⭐)',
      go_math: '➕ Math (+10 ⭐)',
      game_snake: '🐍 Snakes & Ladders',
      game_ludo: '🎲 Mini Ludo',
      game_ttt: '❌⭕ Tic-Tac-Toe',
      p_2p: '👥 2 Players',
      p_4p: '👥 4 Players',
      btn_roll: 'Roll Dice',
      btn_new_game: '🔄 New Game'
    }
  };

  const state = {
    mode: 'learn',
    category: 'numbers',
    font: 'playful',
    appLang: 'gu',
    stars: 0,
    exploredLearnKeys: new Set(),
    soundEnabled: true,
    modalIndex: 0,
    traceIndex: 0,
    crayonColor: '#ff595e',
    quizTarget: null,
    quizLocked: false,
    countTarget: null,
    countLocked: false,
    countLang: 'gu',
    countedIndices: new Set(),
    mathOp: 'add',
    mathLang: 'gu',
    mathTarget: null,
    mathLocked: false,
    voices: []
  };

  // DOM Elements
  const starCountEl = document.getElementById('star-count');
  const starGoalLabelEl = document.getElementById('star-goal-label');
  const starJarEl = document.querySelector('.star-jar');
  const gamesTabIconEl = document.getElementById('games-tab-icon');
  const gamesLockScreenEl = document.getElementById('games-lock-screen');
  const gamesUnlockedPanelEl = document.getElementById('games-unlocked-panel');
  const lockTitleEl = document.getElementById('lock-title');
  const lockSubtitleEl = document.getElementById('lock-subtitle');
  const lockProgressFillEl = document.getElementById('lock-progress-fill');
  const lockProgressLabelEl = document.getElementById('lock-progress-label');
  const soundToggleBtn = document.getElementById('sound-toggle');
  const categoryBarEl = document.getElementById('category-bar');
  const catMenuToggleBtn = document.getElementById('cat-menu-toggle');
  const catCurrentLabelEl = document.getElementById('cat-current-label');
  const catPillsWrapEl = document.getElementById('cat-pills-wrap');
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
  const mathVisualEl = document.getElementById('math-visual');
  const mathEquationEl = document.getElementById('math-equation');
  const mathOptionsEl = document.getElementById('math-options');
  const mathFeedbackEl = document.getElementById('math-feedback');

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

  function hasIosTts() {
    return Boolean(
      window.webkit &&
        window.webkit.messageHandlers &&
        window.webkit.messageHandlers.iosTTS &&
        typeof window.webkit.messageHandlers.iosTTS.postMessage === 'function'
    );
  }

  function hasNativeTts() {
    return Boolean(window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') || hasIosTts();
  }

  function speakText(text, preferGujarati = false, fallbackText = '', rate = 0.85) {
    if (!state.soundEnabled || !text) return;

    if (window.AndroidTTS && typeof window.AndroidTTS.speakWithRate === 'function') {
      try {
        window.AndroidTTS.speakWithRate(
          String(text),
          preferGujarati ? 'gu-IN' : 'en-IN',
          String(fallbackText || text),
          Number(rate) || 0.85
        );
      } catch (_) {
        // Ignore bridge errors silently
      }
      return;
    }

    if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
      try {
        window.AndroidTTS.speak(
          String(text),
          preferGujarati ? 'gu-IN' : 'en-IN',
          String(fallbackText || text)
        );
      } catch (_) {
        // Ignore bridge errors silently
      }
      return;
    }

    if (hasIosTts()) {
      try {
        window.webkit.messageHandlers.iosTTS.postMessage({
          action: 'speak',
          text: String(text),
          lang: preferGujarati ? 'gu-IN' : 'en-IN',
          fallback: String(fallbackText || text),
          rate: Number(rate) || 0.85
        });
      } catch (_) {}
      return;
    }

    if (!('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance();
      utterance.rate = Number(rate) || 0.85;
      utterance.pitch = 1.1;

      if (preferGujarati) {
        const guVoice = state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('gu'));
        if (guVoice) {
          utterance.voice = guVoice;
          utterance.lang = guVoice.lang;
          utterance.text = text;
          window.speechSynthesis.speak(utterance);
          return;
        }
      }

      const enVoice =
        state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-in')) ||
        state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (enVoice) utterance.voice = enVoice;
      utterance.lang = enVoice ? enVoice.lang : 'en-US';
      utterance.text = fallbackText || text;
      window.speechSynthesis.speak(utterance);
    } catch (_) {
      // Ignore speech errors silently
    }
  }

  function speakItem(item, speakWord = true) {
    playPopSound();
    if (!state.soundEnabled) return;
    if (!hasNativeTts() && !('speechSynthesis' in window)) return;

    if (item.kind === 'color' || item.kind === 'picture') {
      if (state.appLang === 'en') {
        speakText(item.enName, false, item.enName);
      } else {
        speakText(item.guName, true, `${item.enName}. ${item.roman}`);
      }
      return;
    }

    if (item.lang === 'en') {
      const enText = item.value !== undefined ? item.enName : (speakWord ? `${item.char} for ${item.word}` : item.char);
      speakText(enText, false, enText);
      return;
    }

    const guText = item.guName ? item.guName : (speakWord ? `${item.char}. ${item.word}` : item.char);
    const fallbackText = item.enName
      ? `${item.roman}. ${item.enName}`
      : (speakWord ? `${item.roman}. ${item.wordRoman}` : item.roman);
    speakText(guText, true, fallbackText);
  }

  // Stars, Education Points & 100-Point Games Unlock
  function isGamesUnlocked() {
    return state.stars >= GAMES_UNLOCK_POINTS;
  }

  function updateGamesLockState() {
    const unlocked = isGamesUnlocked();
    const pct = Math.min(100, Math.round((state.stars / GAMES_UNLOCK_POINTS) * 100));
    const remaining = Math.max(0, GAMES_UNLOCK_POINTS - state.stars);

    if (starGoalLabelEl) {
      starGoalLabelEl.hidden = unlocked;
    }
    if (gamesTabIconEl) {
      gamesTabIconEl.textContent = unlocked ? '🎲' : '🔒';
    }
    if (gamesLockScreenEl) {
      gamesLockScreenEl.hidden = unlocked;
    }
    if (gamesUnlockedPanelEl) {
      gamesUnlockedPanelEl.hidden = !unlocked;
    }
    if (lockProgressFillEl) {
      lockProgressFillEl.style.width = `${pct}%`;
    }
    if (lockProgressLabelEl) {
      lockProgressLabelEl.textContent = `${Math.min(state.stars, GAMES_UNLOCK_POINTS)} / ${GAMES_UNLOCK_POINTS} ⭐`;
    }
    if (lockSubtitleEl) {
      lockSubtitleEl.textContent =
        state.appLang === 'en'
          ? `Play Learn, Trace, Pop Quiz, Count, or Math to earn ${remaining} more points and unlock Snakes & Ladders, Ludo, and Tic-Tac-Toe!`
          : `સાપ-સીડી, લુડો અને ચોકડી-મીંડું ખોલવા માટે શીખો, લખો, ફોડો, ગણો કે ગણિતમાંથી વધુ ${remaining} ⭐ પોઈન્ટ મેળવો!`;
    }
  }

  function loadStars() {
    try {
      const saved = localStorage.getItem('gujarati_kids_stars');
      if (saved) state.stars = parseInt(saved, 10) || 0;
    } catch (_) {
      state.stars = 0;
    }
    starCountEl.textContent = state.stars;
    updateGamesLockState();
  }

  function addStars(amount = 1) {
    const wasLocked = !isGamesUnlocked();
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
    updateGamesLockState();

    if (wasLocked && isGamesUnlocked()) {
      playSuccessMelody();
      launchConfetti(90);
      speakText(
        state.appLang === 'en' ? 'Hooray! 100 points! Games are unlocked!' : 'વાહ! ૧૦૦ પોઈન્ટ પૂરા! બધી રમતો ખુલી ગઈ!',
        state.appLang === 'gu',
        'Hooray! 100 points! Games unlocked!'
      );
      if (state.mode === 'games' && window.KIDS_GAMES) {
        window.KIDS_GAMES.onEnterGamesMode();
      }
    }
  }

  function t(key) {
    return (I18N[state.appLang] && I18N[state.appLang][key]) || I18N.gu[key] || key;
  }

  function setAppLang(lang) {
    state.appLang = lang === 'en' ? 'en' : 'gu';
    document.documentElement.lang = state.appLang;
    try {
      localStorage.setItem('gujarati_kids_lang', state.appLang);
    } catch (_) {}

    document.querySelectorAll('[data-app-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.appLang === state.appLang);
    });

    const brandTitle = document.getElementById('brand-title');
    const brandSub = document.getElementById('brand-subtitle');
    const fontLbl = document.getElementById('font-label');
    if (brandTitle) brandTitle.textContent = t('brand_title');
    if (brandSub) brandSub.textContent = t('brand_subtitle');
    if (fontLbl) fontLbl.textContent = t('font_label');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      el.textContent = t(k);
    });

    document.querySelectorAll('.font-switcher [data-font]').forEach((btn) => {
      btn.textContent = t(`font_${btn.dataset.font}`);
    });
    document.querySelectorAll('[data-modal-font]').forEach((btn) => {
      btn.textContent = t(`font_${btn.dataset.modalFont}`);
    });
    document.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.textContent = t(`cat_${btn.dataset.category}`);
      if (btn.dataset.category === state.category && catCurrentLabelEl) {
        catCurrentLabelEl.textContent = btn.textContent;
      }
    });

    const badge = catMenuToggleBtn && catMenuToggleBtn.querySelector('.cat-toggle-badge');
    if (badge) {
      const isOpen = catPillsWrapEl && catPillsWrapEl.classList.contains('open');
      badge.textContent = isOpen ? t('menu_close') : t('menu_open');
    }

    if (lockTitleEl) lockTitleEl.textContent = t('lock_title');
    updateGamesLockState();

    if (window.KIDS_GAMES && window.KIDS_GAMES.onLanguageChange) {
      window.KIDS_GAMES.onLanguageChange();
    }
    if (window.KIDS_READING && window.KIDS_READING.onLanguageChange) {
      window.KIDS_READING.onLanguageChange();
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

  function clearConfetti() {
    confettiPieces = [];
    confettiAnimating = false;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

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
      return "'Noto Sans Gujarati', 'Segoe UI', 'Nirmala UI', 'Shruti', sans-serif";
    }
    if (fontId === 'serif') {
      return "'Noto Serif Gujarati', 'Shruti', Georgia, serif";
    }
    return "'Fredoka', 'Baloo Bhai 2', 'Noto Sans Gujarati', 'Nirmala UI', sans-serif";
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

  function toggleCategoryMenu(forceOpen) {
    if (!catPillsWrapEl || !catMenuToggleBtn) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !catPillsWrapEl.classList.contains('open');
    catPillsWrapEl.classList.toggle('open', isOpen);
    catMenuToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const badge = catMenuToggleBtn.querySelector('.cat-toggle-badge');
    if (badge) badge.textContent = isOpen ? t('menu_close') : t('menu_open');
  }

  // Mode & Category Switching
  function setMode(mode) {
    state.mode = mode;
    toggleCategoryMenu(false);
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    document.querySelectorAll('.mode-view').forEach((view) => {
      view.classList.toggle('active', view.id === `view-${mode}`);
    });

    // Count, Math, Read & Games modes don't use the category bar; Trace hides picture-only categories
    clearConfetti();
    categoryBarEl.classList.toggle('hidden', mode === 'count' || mode === 'math' || mode === 'games' || mode === 'read');

    document.querySelectorAll('.cat-btn').forEach((btn) => {
      const isPic = PICTURE_CATEGORIES.has(btn.dataset.category);
      btn.style.display = mode === 'trace' && isPic ? 'none' : '';
    });

    if (mode === 'trace' && PICTURE_CATEGORIES.has(state.category)) {
      setCategory('numbers');
      return;
    }

    if (mode === 'learn') renderLearnGrid();
    if (mode === 'trace') renderTraceBoard();
    if (mode === 'read' && window.KIDS_READING) window.KIDS_READING.onEnterReadMode();
    if (mode === 'quiz') startQuizRound();
    if (mode === 'count') startCountRound();
    if (mode === 'math') startMathRound();
    if (mode === 'games') {
      updateGamesLockState();
      if (isGamesUnlocked() && window.KIDS_GAMES) {
        window.KIDS_GAMES.onEnterGamesMode();
      }
    }
  }

  function setCategory(category) {
    state.category = category;
    state.traceIndex = 0;
    document.querySelectorAll('.cat-btn').forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle('active', isMatch);
      if (isMatch && catCurrentLabelEl) {
        catCurrentLabelEl.textContent = btn.textContent;
      }
    });
    toggleCategoryMenu(false);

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

      if (item.kind === 'color') {
        card.innerHTML = `
          <span class="color-swatch-circle" style="background:${item.swatch}"></span>
          <span class="learn-card-label">${item.guName}</span>
          <span class="learn-card-roman">${item.enName} • ${item.roman}</span>
        `;
      } else if (item.kind === 'picture') {
        card.innerHTML = `
          <span class="learn-card-char">${item.char}</span>
          <span class="learn-card-label">${item.guName}</span>
          <span class="learn-card-roman">${item.enName} • ${item.roman}</span>
        `;
      } else {
        let labelText;
        let romanText;
        if (item.lang === 'en') {
          labelText = item.value !== undefined ? item.enName : item.word;
          romanText = item.value !== undefined ? `${item.guName} (${item.value})` : item.guWord;
        } else {
          labelText = item.guName || item.word;
          romanText = item.value !== undefined ? `${item.roman} (${item.value})` : `${item.roman} • ${item.wordRoman}`;
        }

        card.innerHTML = `
          <span class="learn-card-char">${item.char}</span>
          <span class="learn-card-emoji">${item.emoji}</span>
          <span class="learn-card-label">${labelText}</span>
          <span class="learn-card-roman">${romanText}</span>
        `;
      }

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
    modalTraceBtn.style.display = item.kind === 'color' || item.kind === 'picture' ? 'none' : '';

    if (item.kind === 'color') {
      modalCharEl.innerHTML = `<div class="color-swatch-circle large" style="background:${item.swatch}"></div>`;
      modalEmojiEl.textContent = item.char;
      modalGuWordEl.textContent = item.guName;
      modalRomanWordEl.textContent = `${item.enName} • ${item.roman}`;
      modalCountDotsEl.hidden = true;
      modalCountDotsEl.innerHTML = '';
    } else if (item.kind === 'picture') {
      modalCharEl.textContent = item.char;
      modalEmojiEl.textContent = '';
      modalGuWordEl.textContent = item.guName;
      modalRomanWordEl.textContent = `${item.enName} • ${item.roman}`;
      modalCountDotsEl.hidden = true;
      modalCountDotsEl.innerHTML = '';
    } else if (item.lang === 'en') {
      modalCharEl.textContent = item.char;
      modalEmojiEl.textContent = item.emoji;
      if (item.value !== undefined) {
        modalGuWordEl.textContent = `${item.enName} • ${item.guName}`;
        modalRomanWordEl.textContent = `Number ${item.value}`;
        renderModalCountingDots(item);
      } else {
        modalGuWordEl.textContent = `${item.char} for ${item.word}`;
        modalRomanWordEl.textContent = `${item.guWord} (${item.word})`;
        modalCountDotsEl.hidden = true;
        modalCountDotsEl.innerHTML = '';
      }
    } else if (item.value !== undefined) {
      modalCharEl.textContent = item.char;
      modalEmojiEl.textContent = item.emoji;
      modalGuWordEl.textContent = item.guName;
      modalRomanWordEl.textContent = `${item.roman} • ${item.enName} (${item.value})`;
      renderModalCountingDots(item);
    } else {
      modalCharEl.textContent = item.char;
      modalEmojiEl.textContent = item.emoji;
      modalGuWordEl.textContent = item.word;
      modalRomanWordEl.textContent = `${item.roman} • ${item.wordRoman} (${item.enWord})`;
      modalCountDotsEl.hidden = true;
      modalCountDotsEl.innerHTML = '';
    }

    modalBackdrop.hidden = false;
    speakItem(item, true);

    const learnKey = `${state.category}:${item.char}`;
    if (!state.exploredLearnKeys.has(learnKey)) {
      state.exploredLearnKeys.add(learnKey);
      addStars(2);
    }
  }

  function renderModalCountingDots(item) {
    if (item.value === 0) {
      modalCountDotsEl.hidden = false;
      modalCountDotsEl.innerHTML = `<span style="color:#6c757d;font-weight:600;">${t('zero_empty')}</span>`;
      return;
    }

    modalCountDotsEl.hidden = false;
    modalCountDotsEl.innerHTML = '';
    let tappedCount = 0;
    let dotsRewarded = false;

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
          const countLabel = item.lang === 'en' ? tappedCount : DATA.numbers[tappedCount].char;
          dotBtn.textContent = `${item.emoji} ${countLabel}`;
          if (tappedCount === item.value) {
            playSuccessMelody();
            if (!dotsRewarded) {
              dotsRewarded = true;
              addStars(3);
            }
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
  let lastTracePct = 0;
  let lastProgressCheck = 0;
  let guideMaskPoints = [];
  const traceHintEl = document.querySelector('.trace-hint');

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
    if (item.lang === 'en') {
      if (item.value !== undefined) {
        traceRomanEl.textContent = `${item.enName} (${item.value})`;
        traceWordEl.textContent = `${item.char} • ${item.guName}`;
      } else {
        traceRomanEl.textContent = `${item.char} for ${item.word}`;
        traceWordEl.textContent = `${item.word} • ${item.guWord}`;
      }
    } else if (item.value !== undefined) {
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
    guideCtx.font = `700 ${fontSize}px ${getFontFamilyString(state.font)}`;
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
    tCtx.font = `700 ${fontSize}px ${getFontFamilyString(state.font)}`;
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#000';
    tCtx.fillText(char, temp.width / 2, temp.height / 2 + 12);

    const imgData = tCtx.getImageData(0, 0, temp.width, temp.height).data;
    guideMaskPoints = [];
    for (let y = 0; y < temp.height; y += 5) {
      for (let x = 0; x < temp.width; x += 5) {
        const alpha = imgData[(y * temp.width + x) * 4 + 3];
        if (alpha > 80) {
          guideMaskPoints.push([x, y]);
        }
      }
    }
  }

  function clearTraceDrawing() {
    isDrawing = false;
    lastPt = null;
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    traceCelebrated = false;
    lastTracePct = 0;
    traceProgressEl.textContent = '0%';
    if (traceHintEl) {
      traceHintEl.textContent = t('trace_hint');
      traceHintEl.style.color = '';
    }
    clearConfetti();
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
    drawCtx.lineWidth = 18;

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
    const pct = Math.min(100, Math.round((hit / guideMaskPoints.length) * 100));
    lastTracePct = pct;
    traceProgressEl.textContent = `${pct}%`;

    if (pct >= 75 && !traceCelebrated) {
      traceCelebrated = true;
      celebrateTraceComplete();
    }
  }

  function celebrateTraceComplete() {
    playSuccessMelody();
    launchConfetti(60);
    addStars(10);
    const items = getActiveItems();
    speakItem(items[state.traceIndex], false);
  }

  drawCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try {
      drawCanvas.setPointerCapture(e.pointerId);
    } catch (_) {}
    isDrawing = true;
    lastPt = getCanvasCoords(e);
    strokeTraceSegment(lastPt, { x: lastPt.x + 0.1, y: lastPt.y + 0.1 });
    if (traceHintEl) {
      traceHintEl.textContent = t('trace_hint');
      traceHintEl.style.color = '';
    }
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || !lastPt) return;
    const pt = getCanvasCoords(e);
    strokeTraceSegment(lastPt, pt);
    lastPt = pt;
    const now = Date.now();
    if (now - lastProgressCheck > 90) {
      lastProgressCheck = now;
      updateTraceProgress();
    }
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

    if (target.kind === 'color') {
      quizEmojiEl.textContent = '🎨';
      quizHintMainEl.textContent = `${target.guName} • ${target.enName}`;
      quizHintSubEl.textContent = `રંગ ઓળખો (${target.roman})`;
    } else if (target.kind === 'picture') {
      const catIcon = state.category === 'birds' ? '🦜' : state.category === 'daily' ? '🏠' : '🐾';
      quizEmojiEl.textContent = catIcon;
      quizHintMainEl.textContent = target.guName;
      quizHintSubEl.textContent = `${target.enName} (${target.roman})`;
    } else {
      quizEmojiEl.textContent = target.emoji;
      if (target.lang === 'en') {
        if (target.value !== undefined) {
          quizHintMainEl.textContent = `${target.enName} (${target.value})`;
          quizHintSubEl.textContent = target.guName;
        } else {
          quizHintMainEl.textContent = target.word;
          quizHintSubEl.textContent = target.guWord;
        }
      } else if (target.value !== undefined) {
        quizHintMainEl.textContent = `${target.roman} (${target.value})`;
        quizHintSubEl.textContent = `${target.guName} • ${target.enName}`;
      } else {
        quizHintMainEl.textContent = target.roman;
        quizHintSubEl.textContent = `${target.wordRoman} • ${target.enWord}`;
      }
    }

    quizOptionsEl.innerHTML = '';
    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bubble-card';
      btn.style.background = choice.color;
      if (choice.kind === 'color') {
        btn.innerHTML = `<div class="color-swatch-circle bubble" style="background:${choice.swatch}"></div>`;
        btn.setAttribute('aria-label', `${choice.enName} color`);
      } else {
        btn.textContent = choice.char;
      }
      btn.addEventListener('click', () => handleQuizChoice(btn, choice));
      quizOptionsEl.appendChild(btn);
    });

    speakItem(target, false);
  }

  function handleQuizChoice(btn, choice) {
    if (state.quizLocked) return;

    if (choice.char === state.quizTarget.char && choice.guName === state.quizTarget.guName) {
      state.quizLocked = true;
      btn.classList.add('correct');
      quizFeedbackEl.classList.remove('oops');
      quizFeedbackEl.textContent = t('awesome');
      playSuccessMelody();
      launchConfetti(50);
      addStars(10);
      setTimeout(() => {
        if (state.mode === 'quiz') startQuizRound();
      }, 1250);
    } else {
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      quizFeedbackEl.classList.add('oops');
      quizFeedbackEl.textContent = t('try_again');
      playBoopSound();
    }
  }

  // MODE 4: COUNT & MATCH
  function startCountRound() {
    const numSource = state.countLang === 'en' ? DATA.engNumbers : DATA.numbers;
    const countableNumbers = numSource.filter((n) => n.value >= 1 && n.value <= 10);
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
          badge.textContent = state.countLang === 'en' ? String(countNum) : DATA.numbers[countNum].char;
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
      countFeedbackEl.textContent =
        state.countLang === 'en'
          ? `Awesome! ${state.countTarget.char} (${state.countTarget.enName}) +10 ⭐`
          : `સાચું! ${state.countTarget.char} (${state.countTarget.guName}) +10 ⭐`;
      playSuccessMelody();
      launchConfetti(55);
      addStars(10);
      speakItem(state.countTarget, true);
      setTimeout(() => {
        if (state.mode === 'count') startCountRound();
      }, 1350);
    } else {
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      countFeedbackEl.classList.add('oops');
      countFeedbackEl.textContent = t('count_try_again');
      playBoopSound();
    }
  }

  // MODE 5: ADDITION & SUBTRACTION (MATH)
  function formatMathDigit(val) {
    if (state.mathLang === 'en') return String(val);
    const numObj = DATA.numbers[val];
    return numObj ? numObj.char : String(val);
  }

  function speakMathProblem(problem) {
    if (!problem) return;
    const opWordEn = problem.op === 'add' ? 'plus' : 'minus';
    const opWordGu = problem.op === 'add' ? 'વત્તા' : 'ઓછા';
    const enText = `${problem.a} ${opWordEn} ${problem.b}`;
    const guText = `${DATA.numbers[problem.a].guName} ${opWordGu} ${DATA.numbers[problem.b].guName}`;
    speakText(state.mathLang === 'gu' ? guText : enText, state.mathLang === 'gu', enText);
  }

  function startMathRound() {
    state.mathLocked = false;
    mathFeedbackEl.textContent = '';
    mathFeedbackEl.classList.remove('oops');

    const op =
      state.mathOp === 'mix' ? (Math.random() < 0.5 ? 'add' : 'sub') : state.mathOp;
    const emoji = MATH_EMOJIS[Math.floor(Math.random() * MATH_EMOJIS.length)];

    let a;
    let b;
    let ans;
    if (op === 'add') {
      a = 1 + Math.floor(Math.random() * 5);
      b = 1 + Math.floor(Math.random() * 5);
      ans = a + b;
    } else {
      a = 2 + Math.floor(Math.random() * 9);
      b = 1 + Math.floor(Math.random() * (a - 1));
      ans = a - b;
    }

    state.mathTarget = { op, a, b, ans, emoji };

    // Render visual emoji helper
    mathVisualEl.innerHTML = '';
    if (op === 'add') {
      const g1 = document.createElement('div');
      g1.className = 'math-group';
      for (let i = 0; i < a; i++) {
        const s = document.createElement('span');
        s.textContent = emoji;
        g1.appendChild(s);
      }
      const sign = document.createElement('span');
      sign.className = 'math-op-sign';
      sign.textContent = '+';
      const g2 = document.createElement('div');
      g2.className = 'math-group';
      for (let i = 0; i < b; i++) {
        const s = document.createElement('span');
        s.textContent = emoji;
        g2.appendChild(s);
      }
      mathVisualEl.append(g1, sign, g2);
      mathEquationEl.textContent = `${formatMathDigit(a)} + ${formatMathDigit(b)} = ?`;
    } else {
      const g = document.createElement('div');
      g.className = 'math-group';
      for (let i = 0; i < a; i++) {
        const s = document.createElement('span');
        s.textContent = emoji;
        if (i >= ans) s.className = 'math-emoji-crossed';
        g.appendChild(s);
      }
      mathVisualEl.appendChild(g);
      mathEquationEl.textContent = `${formatMathDigit(a)} − ${formatMathDigit(b)} = ?`;
    }

    // Build 4 distinct answer choices (0..10)
    const pool = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => n !== ans));
    const choiceValues = shuffleArray([ans, pool[0], pool[1], pool[2]]);
    const numSource = state.mathLang === 'en' ? DATA.engNumbers : DATA.numbers;

    mathOptionsEl.innerHTML = '';
    choiceValues.forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bubble-card';
      btn.style.background = (numSource[val] && numSource[val].color) || '#FFDAC1';
      btn.textContent = formatMathDigit(val);
      btn.addEventListener('click', () => handleMathChoice(btn, val));
      mathOptionsEl.appendChild(btn);
    });

    playPopSound();
    speakMathProblem(state.mathTarget);
  }

  function handleMathChoice(btn, val) {
    if (state.mathLocked) return;

    if (val === state.mathTarget.ans) {
      state.mathLocked = true;
      btn.classList.add('correct');
      const { a, b, op, ans } = state.mathTarget;
      const sym = op === 'add' ? '+' : '−';
      mathEquationEl.textContent = `${formatMathDigit(a)} ${sym} ${formatMathDigit(b)} = ${formatMathDigit(ans)}`;
      mathFeedbackEl.classList.remove('oops');
      mathFeedbackEl.textContent =
        state.appLang === 'en'
          ? `Awesome! 🎉 ${formatMathDigit(ans)} is right! +10 ⭐`
          : `શાબાશ! 🎉 ${formatMathDigit(ans)} સાચો જવાબ! +10 ⭐`;
      playSuccessMelody();
      launchConfetti(55);
      addStars(10);
      setTimeout(() => {
        if (state.mode === 'math') startMathRound();
      }, 1350);
    } else {
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      mathFeedbackEl.classList.add('oops');
      mathFeedbackEl.textContent = t('math_try_again');
      playBoopSound();
    }
  }

  // Event Listeners Wiring
  document.querySelectorAll('[data-app-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPopSound();
      setAppLang(btn.dataset.appLang);
    });
  });

  document.querySelectorAll('[data-goto-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPopSound();
      setMode(btn.dataset.gotoMode);
    });
  });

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

  if (catMenuToggleBtn) {
    catMenuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playPopSound();
      toggleCategoryMenu();
    });
  }

  document.addEventListener('click', (e) => {
    if (categoryBarEl && !categoryBarEl.contains(e.target)) {
      toggleCategoryMenu(false);
    }
  });

  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPopSound();
      setCategory(btn.dataset.category);
    });
  });

  document.querySelectorAll('[data-count-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.countLang = btn.dataset.countLang;
      document.querySelectorAll('[data-count-lang]').forEach((b) => {
        b.classList.toggle('active', b.dataset.countLang === state.countLang);
      });
      playPopSound();
      startCountRound();
    });
  });

  document.querySelectorAll('[data-math-op]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mathOp = btn.dataset.mathOp;
      document.querySelectorAll('[data-math-op]').forEach((b) => {
        b.classList.toggle('active', b.dataset.mathOp === state.mathOp);
      });
      playPopSound();
      startMathRound();
    });
  });

  document.querySelectorAll('[data-math-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mathLang = btn.dataset.mathLang;
      document.querySelectorAll('[data-math-lang]').forEach((b) => {
        b.classList.toggle('active', b.dataset.mathLang === state.mathLang);
      });
      playPopSound();
      startMathRound();
    });
  });

  document.getElementById('math-speak-btn').addEventListener('click', () => {
    playPopSound();
    speakMathProblem(state.mathTarget);
  });

  soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    if (state.soundEnabled) {
      playPopSound();
    } else {
      if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') {
        try { window.AndroidTTS.stop(); } catch (_) {}
      }
      if (hasIosTts()) {
        try { window.webkit.messageHandlers.iosTTS.postMessage({ action: 'stop' }); } catch (_) {}
      }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }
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
    if (lastTracePct < 25) {
      playBoopSound();
      if (traceHintEl) {
        traceHintEl.textContent = t('trace_first');
        traceHintEl.style.color = '#d94848';
      }
      return;
    }
    if (!traceCelebrated) {
      traceCelebrated = true;
      celebrateTraceComplete();
    } else {
      state.traceIndex += 1;
      playPopSound();
      renderTraceBoard();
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

  // Expose shared audio/confetti/stars helpers to board games module
  window.GAME_HOST = {
    playPopSound,
    playSuccessMelody,
    playBoopSound,
    playCountNote,
    launchConfetti,
    addStars,
    speakText,
    getAppLang: () => state.appLang
  };

  // Initialize App
  let savedLang = 'gu';
  try {
    const l = localStorage.getItem('gujarati_kids_lang');
    if (l === 'en' || l === 'gu') savedLang = l;
  } catch (_) {}

  loadStars();
  initCrayonPalette();
  setGlobalFont('playful');
  setAppLang(savedLang);
  setMode('learn');

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (state.mode === 'trace') {
        renderTraceBoard();
      }
    });
  }
})();
