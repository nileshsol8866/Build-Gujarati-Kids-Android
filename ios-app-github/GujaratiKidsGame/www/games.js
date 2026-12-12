(function () {
  'use strict';

  const GUJ_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

  const PLAYER_META = {
    red: { emoji: '🔴', guName: 'લાલ', enName: 'Red' },
    green: { emoji: '🟢', guName: 'લીલો', enName: 'Green' },
    blue: { emoji: '🔵', guName: 'બ્લુ', enName: 'Blue' },
    yellow: { emoji: '🟡', guName: 'પીળો', enName: 'Yellow' }
  };

  function toGujNum(n) {
    return String(n)
      .split('')
      .map((ch) => (ch >= '0' && ch <= '9' ? GUJ_DIGITS[Number(ch)] : ch))
      .join('');
  }

  function host() {
    return window.GAME_HOST || {};
  }

  const gameState = {
    activeBoard: 'snake', // 'snake' | 'ludo'
    playersMode: 'bot2',  // 'bot2' | '2p' | 'bot4' | '4p'
    sessionId: 0
  };

  function getActivePlayers() {
    return gameState.playersMode === 'bot4' || gameState.playersMode === '4p'
      ? ['red', 'green', 'blue', 'yellow']
      : ['red', 'blue'];
  }

  function isBotPlayer(color) {
    return (gameState.playersMode === 'bot2' || gameState.playersMode === 'bot4') && color !== 'red';
  }

  function isEnglish() {
    return host().getAppLang && host().getAppLang() === 'en';
  }

  function gt(gu, en) {
    return isEnglish() ? en : gu;
  }

  function fmtBoardNum(n) {
    return isEnglish() ? String(n) : toGujNum(n);
  }

  function speakDice(roll) {
    if (!host().speakText) return;
    if (isEnglish()) {
      host().speakText(String(roll), false, String(roll));
    } else {
      host().speakText(toGujNum(roll), true, String(roll));
    }
  }

  function formatPlayerLabel(color) {
    const m = PLAYER_META[color];
    if (isBotPlayer(color)) {
      return isEnglish() ? `🤖 ${m.enName} (Bot)` : `🤖 ${m.guName} (Bot)`;
    }
    if (gameState.playersMode === 'bot2' && color === 'red') {
      return gt('🔴 તમારો વારો', '🔴 Your Turn');
    }
    return isEnglish() ? `${m.emoji} ${m.enName} Turn` : `${m.emoji} ${m.guName}નો વારો`;
  }

  // =========================================================
  // 3D ANIMATED DICE CONTROLLER (Shared by both games)
  // =========================================================
  const PIP_LAYOUTS = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
  };

  const FACE_ROTATIONS = {
    1: [0, 0],
    2: [0, -90],
    3: [-90, 0],
    4: [90, 0],
    5: [0, 90],
    6: [0, 180]
  };

  function createDiceController(stageEl, cubeEl) {
    cubeEl.innerHTML = '';
    for (let face = 1; face <= 6; face++) {
      const faceDiv = document.createElement('div');
      faceDiv.className = `dice-cube-face dice-face-${face}`;
      const pipCells = new Set(PIP_LAYOUTS[face]);
      for (let cell = 1; cell <= 9; cell++) {
        const span = document.createElement('span');
        if (pipCells.has(cell)) {
          span.className = 'dice-pip';
        }
        faceDiv.appendChild(span);
      }
      cubeEl.appendChild(faceDiv);
    }

    let spinCount = 0;

    function reset() {
      spinCount = 0;
      stageEl.classList.remove('bouncing');
      cubeEl.style.transform = 'rotateX(-18deg) rotateY(22deg)';
    }

    function rollTo(value, sid, onLanded) {
      spinCount += 1;
      const [rx, ry] = FACE_ROTATIONS[value] || [0, 0];
      stageEl.classList.remove('bouncing');
      void stageEl.offsetWidth;
      stageEl.classList.add('bouncing');

      const totalX = rx + spinCount * 720;
      const totalY = ry + spinCount * 720;
      cubeEl.style.transform = `rotateX(${totalX}deg) rotateY(${totalY}deg)`;

      // Play playful rattle clicks while dice tumbles
      host().playPopSound && host().playPopSound();
      setTimeout(() => {
        if (sid === gameState.sessionId) host().playCountNote && host().playCountNote(2);
      }, 170);
      setTimeout(() => {
        if (sid === gameState.sessionId) host().playCountNote && host().playCountNote(4);
      }, 340);

      setTimeout(() => {
        stageEl.classList.remove('bouncing');
        if (sid === gameState.sessionId) {
          onLanded();
        }
      }, 730);
    }

    reset();
    return { reset, rollTo };
  }

  // =========================================================
  // GAME 1: SNAKES & LADDERS (6x6 -> 1 to 36)
  // =========================================================
  const SL_LADDERS = { 3: 16, 8: 20, 15: 27, 21: 33 };
  const SL_SNAKES = { 14: 5, 24: 11, 29: 17, 34: 22 };
  const SL_COLORS = ['#ffe5ec', '#fff3cd', '#d8f3dc', '#e0fbfc', '#e8eaf6', '#fde2e4'];

  const sl = {
    positions: { red: 1, green: 1, blue: 1, yellow: 1 },
    turnIdx: 0,
    busy: false,
    winner: null
  };

  const snakeGridEl = document.getElementById('snake-grid');
  const snakeSvgEl = document.getElementById('snake-svg');
  const snakeTurnEl = document.getElementById('snake-turn-pill');
  const snakeRollBtn = document.getElementById('snake-roll-btn');
  const snakeDiceStageEl = document.getElementById('snake-dice-stage');
  const snakeDiceCubeEl = document.getElementById('snake-dice-cube');
  const snakeStatusEl = document.getElementById('snake-status');
  const snakeDice = createDiceController(snakeDiceStageEl, snakeDiceCubeEl);

  function getSnakeCurrentPlayer() {
    const players = getActivePlayers();
    return players[sl.turnIdx % players.length];
  }

  function getSnakeCellCoords(n) {
    const rowFromBottom = Math.floor((n - 1) / 6);
    const gridRow = 5 - rowFromBottom;
    const posInRow = (n - 1) % 6;
    const gridCol = rowFromBottom % 2 === 0 ? posInRow : 5 - posInRow;
    return {
      row: gridRow,
      col: gridCol,
      cx: gridCol * 100 + 50,
      cy: gridRow * 100 + 50
    };
  }

  function buildSnakeBoardSvg() {
    const parts = [];

    Object.entries(SL_LADDERS).forEach(([fromStr, toNum]) => {
      const a = getSnakeCellCoords(Number(fromStr));
      const b = getSnakeCellCoords(toNum);
      const dx = b.cx - a.cx;
      const dy = b.cy - a.cy;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 11;
      const ny = (dx / len) * 11;

      parts.push(
        `<line x1="${a.cx - nx}" y1="${a.cy - ny}" x2="${b.cx - nx}" y2="${b.cy - ny}" stroke="#9c5221" stroke-width="6" stroke-linecap="round" opacity="0.88"/>`,
        `<line x1="${a.cx + nx}" y1="${a.cy + ny}" x2="${b.cx + nx}" y2="${b.cy + ny}" stroke="#9c5221" stroke-width="6" stroke-linecap="round" opacity="0.88"/>`
      );
      const steps = Math.max(4, Math.floor(len / 28));
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const rx = a.cx + dx * t;
        const ry = a.cy + dy * t;
        parts.push(
          `<line x1="${rx - nx}" y1="${ry - ny}" x2="${rx + nx}" y2="${ry + ny}" stroke="#d97706" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`
        );
      }
    });

    Object.entries(SL_SNAKES).forEach(([fromStr, toNum], idx) => {
      const head = getSnakeCellCoords(Number(fromStr));
      const tail = getSnakeCellCoords(toNum);
      const mx = (head.cx + tail.cx) / 2;
      const my = (head.cy + tail.cy) / 2;
      const wave = idx % 2 === 0 ? 36 : -36;
      const c1x = (head.cx + mx) / 2 + wave;
      const c1y = (head.cy + my) / 2;
      const c2x = (tail.cx + mx) / 2 - wave;
      const c2y = (tail.cy + my) / 2;
      const snakeColor = idx % 2 === 0 ? '#10b981' : '#8b5cf6';

      parts.push(
        `<path d="M ${head.cx} ${head.cy} Q ${c1x} ${c1y}, ${mx} ${my} Q ${c2x} ${c2y}, ${tail.cx} ${tail.cy}" fill="none" stroke="${snakeColor}" stroke-width="11" stroke-linecap="round" opacity="0.82"/>`,
        `<circle cx="${head.cx}" cy="${head.cy}" r="11" fill="${snakeColor}"/>`,
        `<circle cx="${head.cx - 4}" cy="${head.cy - 3}" r="2.2" fill="#ffffff"/>`,
        `<circle cx="${head.cx + 4}" cy="${head.cy - 3}" r="2.2" fill="#ffffff"/>`
      );
    });

    snakeSvgEl.innerHTML = parts.join('');
  }

  function renderSnakeBoard() {
    snakeGridEl.innerHTML = '';
    const activePlayers = getActivePlayers();
    const cellsByGrid = Array.from({ length: 6 }, () => Array(6).fill(null));
    for (let n = 1; n <= 36; n++) {
      const { row, col } = getSnakeCellCoords(n);
      cellsByGrid[row][col] = n;
    }

    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const n = cellsByGrid[r][c];
        const cell = document.createElement('div');
        cell.className = 'snake-cell' + (n === 36 ? ' goal' : '');
        cell.style.background = SL_COLORS[(n - 1) % SL_COLORS.length];

        const numEl = document.createElement('span');
        numEl.className = 'snake-cell-num';
        numEl.textContent = n === 36 ? `${fmtBoardNum(n)} 🏆` : fmtBoardNum(n);
        cell.appendChild(numEl);

        const tokensEl = document.createElement('div');
        tokensEl.className = 'snake-tokens';
        activePlayers.forEach((color) => {
          if (sl.positions[color] === n) {
            const t = document.createElement('span');
            t.className = `board-token ${color}`;
            t.title = PLAYER_META[color].enName;
            tokensEl.appendChild(t);
          }
        });
        cell.appendChild(tokensEl);
        snakeGridEl.appendChild(cell);
      }
    }

    updateSnakeTurnUI();
  }

  function updateSnakeTurnUI() {
    if (sl.winner) {
      const m = PLAYER_META[sl.winner];
      snakeTurnEl.className = `turn-pill ${sl.winner}`;
      snakeTurnEl.textContent = isBotPlayer(sl.winner)
        ? gt(`🤖 ${m.guName} જીત્યું! ફરી રમો!`, `🤖 ${m.enName} Bot Wins!`)
        : gt(`${m.emoji} ${m.guName} જીતી ગયું! 🏆`, `${m.emoji} ${m.enName} Wins! 🏆`);
      snakeRollBtn.disabled = true;
      return;
    }

    const cur = getSnakeCurrentPlayer();
    snakeTurnEl.className = `turn-pill ${cur}`;
    snakeTurnEl.textContent = formatPlayerLabel(cur);
    snakeRollBtn.disabled = sl.busy || isBotPlayer(cur);
  }

  function resetSnakeGame() {
    gameState.sessionId += 1;
    sl.positions = { red: 1, green: 1, blue: 1, yellow: 1 };
    sl.turnIdx = 0;
    sl.busy = false;
    sl.winner = null;
    snakeDice.reset();
    snakeStatusEl.textContent = gt('રમત શરૂ કરવા પાસો ફેંકો!', 'Tap Roll to start playing!');
    buildSnakeBoardSvg();
    renderSnakeBoard();
  }

  function rollSnakeDice() {
    if (sl.busy || sl.winner) return;
    const sid = gameState.sessionId;
    const player = getSnakeCurrentPlayer();
    sl.busy = true;
    updateSnakeTurnUI();

    const roll = 1 + Math.floor(Math.random() * 6);
    snakeStatusEl.textContent = `${PLAYER_META[player].emoji} ${gt('પાસો ફરી રહ્યો છે...', 'Rolling dice...')}`;

    snakeDice.rollTo(roll, sid, () => {
      speakDice(roll);
      const curPos = sl.positions[player];
      const targetPos = curPos + roll;

      if (targetPos > 36) {
        snakeStatusEl.textContent = isEnglish()
          ? `${PLAYER_META[player].emoji} Rolled ${roll}! Need ${36 - curPos} to reach 36.`
          : `${PLAYER_META[player].emoji} ${toGujNum(roll)} આવ્યા! ૩૬ માટે ${toGujNum(36 - curPos)} જોઈએ.`;
        host().playBoopSound && host().playBoopSound();
        finishSnakeTurn(sid, false);
        return;
      }

      snakeStatusEl.textContent = isEnglish()
        ? `${PLAYER_META[player].emoji} Rolled ${roll}!`
        : `${PLAYER_META[player].emoji} ${toGujNum(roll)} આવ્યા!`;
      stepSnakeToken(sid, player, curPos, targetPos, roll);
    });
  }

  function stepSnakeToken(sid, player, curPos, targetPos, roll) {
    if (sid !== gameState.sessionId) return;
    if (curPos < targetPos) {
      sl.positions[player] = curPos + 1;
      host().playCountNote && host().playCountNote((curPos + 1) % 10);
      renderSnakeBoard();
      setTimeout(() => stepSnakeToken(sid, player, curPos + 1, targetPos, roll), 180);
      return;
    }

    const pos = sl.positions[player];
    if (SL_LADDERS[pos]) {
      const dest = SL_LADDERS[pos];
      snakeStatusEl.textContent = isEnglish()
        ? `🪜 Yay! Ladder up to ${dest}!`
        : `🪜 વાહ! સીડી ચડીને ${toGujNum(dest)} પર!`;
      host().playSuccessMelody && host().playSuccessMelody();
      setTimeout(() => {
        if (sid !== gameState.sessionId) return;
        sl.positions[player] = dest;
        renderSnakeBoard();
        finishSnakeTurn(sid, roll === 6);
      }, 420);
      return;
    }

    if (SL_SNAKES[pos]) {
      const dest = SL_SNAKES[pos];
      snakeStatusEl.textContent = isEnglish()
        ? `🐍 Oops! Snake slide to ${dest}!`
        : `🐍 અરે! સાપ કરડ્યો — ${toGujNum(dest)} પર!`;
      host().playBoopSound && host().playBoopSound();
      setTimeout(() => {
        if (sid !== gameState.sessionId) return;
        sl.positions[player] = dest;
        renderSnakeBoard();
        finishSnakeTurn(sid, false);
      }, 420);
      return;
    }

    if (pos === 36) {
      sl.winner = player;
      sl.busy = false;
      snakeStatusEl.textContent = gt('🎉 અભિનંદન! રમત જીતી લીધી!', '🎉 Congratulations! You win!');
      host().playSuccessMelody && host().playSuccessMelody();
      host().launchConfetti && host().launchConfetti(80);
      if (!isBotPlayer(player)) {
        host().addStars && host().addStars(2);
      }
      updateSnakeTurnUI();
      return;
    }

    finishSnakeTurn(sid, roll === 6);
  }

  function finishSnakeTurn(sid, bonusRoll) {
    if (sid !== gameState.sessionId) return;
    const players = getActivePlayers();
    if (!bonusRoll) {
      sl.turnIdx = (sl.turnIdx + 1) % players.length;
    } else {
      snakeStatusEl.textContent += gt(' 🎉 ૬ આવ્યા — ફરી વારો!', ' 🎉 Rolled 6 — Roll again!');
    }
    sl.busy = false;
    updateSnakeTurnUI();

    const nextPlayer = getSnakeCurrentPlayer();
    if (isBotPlayer(nextPlayer) && !sl.winner) {
      setTimeout(() => {
        if (sid === gameState.sessionId && gameState.activeBoard === 'snake') {
          rollSnakeDice();
        }
      }, 700);
    }
  }

  // =========================================================
  // GAME 2: KID-FRIENDLY MINI LUDO (9x9 -> up to 4 players!)
  // =========================================================
  const LUDO_LOOP = [
    [3, 0], [3, 1], [3, 2],
    [2, 3], [1, 3], [0, 3], [0, 4], [0, 5], [1, 5], [2, 5],
    [3, 6], [3, 7], [3, 8], [4, 8], [5, 8], [5, 7], [5, 6],
    [6, 5], [7, 5], [8, 5], [8, 4], [8, 3], [7, 3], [6, 3],
    [5, 2], [5, 1], [5, 0], [4, 0]
  ];
  const LUDO_START = { red: 1, green: 8, blue: 15, yellow: 22 };
  const LUDO_SAFE_INDICES = new Set([1, 5, 8, 12, 15, 19, 22, 26]);
  const LUDO_YARD_SPOTS = {
    red: [[1, 0], [1, 2]],
    green: [[1, 6], [1, 8]],
    blue: [[7, 6], [7, 8]],
    yellow: [[7, 0], [7, 2]]
  };
  const LUDO_HOME_STRETCH = {
    red: [[4, 1], [4, 2]],
    green: [[1, 4], [2, 4]],
    blue: [[4, 7], [4, 6]],
    yellow: [[7, 4], [6, 4]]
  };

  const ludo = {
    tokens: {
      red: [-1, -1],
      green: [-1, -1],
      blue: [-1, -1],
      yellow: [-1, -1]
    },
    turnIdx: 0,
    roll: null,
    waitingForMove: false,
    busy: false,
    winner: null
  };

  const ludoBoardEl = document.getElementById('ludo-board');
  const ludoTurnEl = document.getElementById('ludo-turn-pill');
  const ludoRollBtn = document.getElementById('ludo-roll-btn');
  const ludoDiceStageEl = document.getElementById('ludo-dice-stage');
  const ludoDiceCubeEl = document.getElementById('ludo-dice-cube');
  const ludoStatusEl = document.getElementById('ludo-status');
  const ludoDice = createDiceController(ludoDiceStageEl, ludoDiceCubeEl);

  function getLudoCurrentPlayer() {
    const players = getActivePlayers();
    return players[ludo.turnIdx % players.length];
  }

  function getLudoLoopIndex(color, progress) {
    if (progress < 0 || progress > 26) return -1;
    return (LUDO_START[color] + progress) % 28;
  }

  function getLudoTokenCoords(color, tokenIdx, progress) {
    if (progress === -1) return LUDO_YARD_SPOTS[color][tokenIdx];
    if (progress === 29) return [4, 4];
    if (progress >= 27) return LUDO_HOME_STRETCH[color][progress - 27];
    return LUDO_LOOP[getLudoLoopIndex(color, progress)];
  }

  function canMoveLudoToken(progress, roll) {
    if (progress === 29) return false;
    if (progress === -1) return roll === 1 || roll === 6;
    return progress + roll <= 29;
  }

  function getMovableLudoIndices(color, roll) {
    return [0, 1].filter((idx) => canMoveLudoToken(ludo.tokens[color][idx], roll));
  }

  function renderLudoBoard() {
    ludoBoardEl.innerHTML = '';
    const activePlayers = getActivePlayers();
    const curPlayer = getLudoCurrentPlayer();
    const movableSet =
      ludo.waitingForMove && !isBotPlayer(curPlayer)
        ? new Set(getMovableLudoIndices(curPlayer, ludo.roll))
        : new Set();

    const loopMap = new Map();
    LUDO_LOOP.forEach(([r, c], idx) => loopMap.set(`${r},${c}`, idx));

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = document.createElement('div');
        cell.className = 'ludo-cell';

        if (r <= 2 && c <= 2) {
          cell.classList.add('yard-red');
          if ((r === 1 && c === 0) || (r === 1 && c === 2)) cell.classList.add('yard-spot');
        } else if (r <= 2 && c >= 6) {
          cell.classList.add('yard-green');
          if ((r === 1 && c === 6) || (r === 1 && c === 8)) cell.classList.add('yard-spot');
        } else if (r >= 6 && c <= 2) {
          cell.classList.add('yard-yellow');
          if ((r === 7 && c === 0) || (r === 7 && c === 2)) cell.classList.add('yard-spot');
        } else if (r >= 6 && c >= 6) {
          cell.classList.add('yard-blue');
          if ((r === 7 && c === 6) || (r === 7 && c === 8)) cell.classList.add('yard-spot');
        } else if (r >= 3 && r <= 5 && c >= 3 && c <= 5) {
          if (r === 4 && c === 4) {
            cell.classList.add('center-goal');
            cell.textContent = '👑';
          } else {
            cell.classList.add('center-pad');
          }
        } else if (r === 4 && (c === 1 || c === 2)) {
          cell.classList.add('home-red');
        } else if (r === 4 && (c === 6 || c === 7)) {
          cell.classList.add('home-blue');
        } else if (c === 4 && (r === 1 || r === 2)) {
          cell.classList.add('home-green');
        } else if (c === 4 && (r === 6 || r === 7)) {
          cell.classList.add('home-yellow');
        } else {
          const loopIdx = loopMap.get(`${r},${c}`);
          if (loopIdx === 1) cell.classList.add('start-red');
          if (loopIdx === 8) cell.classList.add('start-green');
          if (loopIdx === 15) cell.classList.add('start-blue');
          if (loopIdx === 22) cell.classList.add('start-yellow');
          if (LUDO_SAFE_INDICES.has(loopIdx)) {
            const star = document.createElement('span');
            star.textContent = '⭐';
            star.style.opacity = '0.55';
            star.style.position = 'absolute';
            cell.appendChild(star);
          }
        }

        let tokensInCell = 0;
        activePlayers.forEach((color) => {
          [0, 1].forEach((idx) => {
            const prog = ludo.tokens[color][idx];
            const [tr, tc] = getLudoTokenCoords(color, idx, prog);
            if (tr === r && tc === c) {
              tokensInCell += 1;
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = `ludo-token ${color}`;
              const isMovable = color === curPlayer && movableSet.has(idx);
              if (isMovable) {
                btn.classList.add('movable');
                btn.addEventListener('click', () => moveLudoToken(color, idx));
              }
              btn.setAttribute('aria-label', `${color} token ${idx + 1}`);
              cell.appendChild(btn);
            }
          });
        });

        if (tokensInCell > 1) {
          cell.classList.add('has-multi');
        }

        ludoBoardEl.appendChild(cell);
      }
    }

    updateLudoTurnUI();
  }

  function updateLudoTurnUI() {
    if (ludo.winner) {
      const m = PLAYER_META[ludo.winner];
      ludoTurnEl.className = `turn-pill ${ludo.winner}`;
      ludoTurnEl.textContent = isBotPlayer(ludo.winner)
        ? gt(`🤖 ${m.guName} જીત્યું! ફરી રમો!`, `🤖 ${m.enName} Bot Wins!`)
        : gt(`${m.emoji} ${m.guName} લુડો જીત્યું! 👑`, `${m.emoji} ${m.enName} Wins Ludo! 👑`);
      ludoRollBtn.disabled = true;
      return;
    }

    const cur = getLudoCurrentPlayer();
    ludoTurnEl.className = `turn-pill ${cur}`;
    ludoTurnEl.textContent = formatPlayerLabel(cur);
    ludoRollBtn.disabled = ludo.busy || ludo.waitingForMove || isBotPlayer(cur);
  }

  function resetLudoGame() {
    gameState.sessionId += 1;
    ludo.tokens = { red: [-1, -1], green: [-1, -1], blue: [-1, -1], yellow: [-1, -1] };
    ludo.turnIdx = 0;
    ludo.roll = null;
    ludo.waitingForMove = false;
    ludo.busy = false;
    ludo.winner = null;
    ludoDice.reset();
    ludoStatusEl.textContent = gt('૧ કે ૬ આવે એટલે ગોટી બહાર નીકળશે!', 'Roll 1 or 6 to bring a token out!');
    renderLudoBoard();
  }

  function rollLudoDice() {
    if (ludo.busy || ludo.waitingForMove || ludo.winner) return;
    const sid = gameState.sessionId;
    const cur = getLudoCurrentPlayer();
    ludo.busy = true;
    updateLudoTurnUI();

    const roll = 1 + Math.floor(Math.random() * 6);
    ludoStatusEl.textContent = `${PLAYER_META[cur].emoji} ${gt('પાસો ફરી રહ્યો છે...', 'Rolling dice...')}`;

    ludoDice.rollTo(roll, sid, () => {
      ludo.roll = roll;
      ludo.busy = false;
      speakDice(roll);

      const movable = getMovableLudoIndices(cur, roll);
      if (movable.length === 0) {
        ludoStatusEl.textContent = isEnglish()
          ? `${PLAYER_META[cur].emoji} Rolled ${roll} — No moves!`
          : `${PLAYER_META[cur].emoji} ${toGujNum(roll)} આવ્યા — કોઈ ચાલ નથી!`;
        host().playBoopSound && host().playBoopSound();
        setTimeout(() => switchLudoTurn(sid, false), 850);
        return;
      }

      if (isBotPlayer(cur)) {
        ludoStatusEl.textContent = isEnglish()
          ? `🤖 ${PLAYER_META[cur].enName} rolled ${roll}!`
          : `🤖 ${PLAYER_META[cur].guName}ને ${toGujNum(roll)} આવ્યા!`;
        const chosen = pickBotLudoMove(cur, movable, roll);
        setTimeout(() => {
          if (sid === gameState.sessionId) moveLudoToken(cur, chosen);
        }, 600);
      } else {
        ludo.waitingForMove = true;
        ludoStatusEl.textContent = isEnglish()
          ? `${PLAYER_META[cur].emoji} Rolled ${roll} — Tap a glowing token! 👆`
          : `${PLAYER_META[cur].emoji} ${toGujNum(roll)} આવ્યા — ચમકતી ગોટી પર ટચ કરો! 👆`;
        renderLudoBoard();
      }
    });
  }

  function pickBotLudoMove(color, movable, roll) {
    const others = getActivePlayers().filter((p) => p !== color);
    for (const idx of movable) {
      const p = ludo.tokens[color][idx];
      const nextP = p === -1 ? 0 : p + roll;
      if (nextP === 29) return idx;
      const nextLoop = getLudoLoopIndex(color, nextP);
      if (nextLoop !== -1 && !LUDO_SAFE_INDICES.has(nextLoop)) {
        const captures = others.some((opp) =>
          [0, 1].some((oIdx) => getLudoLoopIndex(opp, ludo.tokens[opp][oIdx]) === nextLoop)
        );
        if (captures) return idx;
      }
    }
    const outIdx = movable.find((idx) => ludo.tokens[color][idx] === -1);
    if (outIdx !== undefined) return outIdx;
    return movable[0];
  }

  function moveLudoToken(color, tokenIdx) {
    const cur = getLudoCurrentPlayer();
    if (color !== cur || ludo.winner) return;
    const sid = gameState.sessionId;
    const roll = ludo.roll;
    const curP = ludo.tokens[color][tokenIdx];
    if (!canMoveLudoToken(curP, roll)) return;

    ludo.waitingForMove = false;
    const nextP = curP === -1 ? 0 : curP + roll;
    ludo.tokens[color][tokenIdx] = nextP;
    host().playCountNote && host().playCountNote(nextP % 10);

    let captured = false;
    const others = getActivePlayers().filter((p) => p !== color);
    const loopIdx = getLudoLoopIndex(color, nextP);
    if (loopIdx !== -1 && !LUDO_SAFE_INDICES.has(loopIdx)) {
      others.forEach((opp) => {
        [0, 1].forEach((oIdx) => {
          if (getLudoLoopIndex(opp, ludo.tokens[opp][oIdx]) === loopIdx) {
            ludo.tokens[opp][oIdx] = -1;
            captured = true;
          }
        });
      });
    }

    if (nextP === 29) {
      host().playSuccessMelody && host().playSuccessMelody();
      ludoStatusEl.textContent = `${PLAYER_META[color].emoji} ${gt('વાહ! એક ગોટી ઘરે પહોંચી ગઈ! 👑', 'Yay! Token reached Home! 👑')}`;
    } else if (captured) {
      host().playSuccessMelody && host().playSuccessMelody();
      ludoStatusEl.textContent = `${PLAYER_META[color].emoji} ${gt('💥 ગોટી કપાઈ! બોનસ ચાન્સ!', '💥 Captured! Bonus roll!')}`;
    }

    if (ludo.tokens[color][0] === 29 && ludo.tokens[color][1] === 29) {
      ludo.winner = color;
      ludoStatusEl.textContent = gt('🎉 અભિનંદન! લુડો જીતી લીધી!', '🎉 Congratulations! Ludo Winner!');
      host().playSuccessMelody && host().playSuccessMelody();
      host().launchConfetti && host().launchConfetti(85);
      if (!isBotPlayer(color)) {
        host().addStars && host().addStars(3);
      }
      renderLudoBoard();
      return;
    }

    renderLudoBoard();
    const bonus = roll === 6 || captured || nextP === 29;
    setTimeout(() => switchLudoTurn(sid, bonus), 450);
  }

  function switchLudoTurn(sid, bonusRoll) {
    if (sid !== gameState.sessionId || ludo.winner) return;
    const players = getActivePlayers();
    if (!bonusRoll) {
      ludo.turnIdx = (ludo.turnIdx + 1) % players.length;
    } else {
      ludoStatusEl.textContent = gt('🎉 બોનસ ચાન્સ! ફરી પાસો ફેંકો!', '🎉 Bonus Turn! Roll again!');
    }
    ludo.roll = null;
    updateLudoTurnUI();

    const nextPlayer = getLudoCurrentPlayer();
    if (isBotPlayer(nextPlayer)) {
      setTimeout(() => {
        if (sid === gameState.sessionId && gameState.activeBoard === 'ludo') {
          rollLudoDice();
        }
      }, 700);
    }
  }

  // =========================================================
  // GAME 3: TIC-TAC-TOE (ચોકડી-મીંડું)
  // =========================================================
  const TTT_WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  const ttt = {
    cells: Array(9).fill(null), // 'X' | 'O' | null
    turn: 'X',
    winLine: null,
    finished: false,
    busy: false,
    scores: { X: 0, O: 0, draw: 0 }
  };

  const tttBoardEl = document.getElementById('ttt-board');
  const tttTurnEl = document.getElementById('ttt-turn-pill');
  const tttStatusEl = document.getElementById('ttt-status');
  const tttScoreXEl = document.getElementById('ttt-score-x');
  const tttScoreOEl = document.getElementById('ttt-score-o');
  const tttScoreDrawEl = document.getElementById('ttt-score-draw');

  function isTttBotMode() {
    return gameState.playersMode === 'bot2' || gameState.playersMode === 'bot4';
  }

  function findTttWinLine(cells, mark) {
    return TTT_WIN_LINES.find((line) => line.every((i) => cells[i] === mark)) || null;
  }

  function renderTttBoard() {
    tttBoardEl.innerHTML = '';
    const winSet = new Set(ttt.winLine || []);

    ttt.cells.forEach((mark, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ttt-cell';
      if (mark === 'X') {
        btn.classList.add('mark-x');
        btn.textContent = '❌';
      } else if (mark === 'O') {
        btn.classList.add('mark-o');
        btn.textContent = '⭕';
      }
      if (winSet.has(idx)) {
        btn.classList.add('win');
      }
      btn.disabled = Boolean(mark) || ttt.finished || (isTttBotMode() && ttt.turn === 'O');
      btn.setAttribute('aria-label', `Square ${idx + 1}${mark ? ` ${mark}` : ''}`);
      btn.addEventListener('click', () => handleTttMove(idx));
      tttBoardEl.appendChild(btn);
    });

    tttScoreXEl.textContent = String(ttt.scores.X);
    tttScoreOEl.textContent = String(ttt.scores.O);
    tttScoreDrawEl.textContent = String(ttt.scores.draw);
    updateTttTurnUI();
  }

  function updateTttTurnUI() {
    const bot = isTttBotMode();
    if (ttt.finished) {
      if (ttt.winLine) {
        const winner = ttt.cells[ttt.winLine[0]];
        tttTurnEl.className = `turn-pill ${winner === 'X' ? 'red' : 'blue'}`;
        tttTurnEl.textContent =
          winner === 'X'
            ? gt('❌ તમે જીતી ગયા! 🏆', '❌ You Win! 🏆')
            : bot
            ? gt('🤖 કમ્પ્યુટર જીત્યું! ફરી રમો!', '🤖 Computer Wins!')
            : gt('⭕ જીતી ગયું! 🏆', '⭕ Wins! 🏆');
      } else {
        tttTurnEl.className = 'turn-pill yellow';
        tttTurnEl.textContent = gt('🤝 મેચ ટાઇ થઈ!', '🤝 Match Draw!');
      }
      return;
    }

    tttTurnEl.className = `turn-pill ${ttt.turn === 'X' ? 'red' : 'blue'}`;
    if (ttt.turn === 'X') {
      tttTurnEl.textContent = bot ? gt('❌ તમારો વારો', '❌ Your Turn') : gt('❌ X નો વારો', '❌ X Turn');
    } else {
      tttTurnEl.textContent = bot ? gt('🤖 કમ્પ્યુટરનો વારો...', '🤖 Computer Turn...') : gt('⭕ O નો વારો', '⭕ O Turn');
    }
  }

  function resetTttGame() {
    gameState.sessionId += 1;
    ttt.cells = Array(9).fill(null);
    ttt.turn = 'X';
    ttt.winLine = null;
    ttt.finished = false;
    ttt.busy = false;
    tttStatusEl.textContent = gt('ખાનામાં ટચ કરીને ❌ મૂકો!', 'Tap a square to place ❌!');
    renderTttBoard();
  }

  function handleTttMove(idx) {
    if (ttt.cells[idx] || ttt.finished || ttt.busy) return;
    const sid = gameState.sessionId;
    const mark = ttt.turn;

    ttt.cells[idx] = mark;
    host().playCountNote && host().playCountNote(mark === 'X' ? 3 : 6);

    const winLine = findTttWinLine(ttt.cells, mark);
    if (winLine) {
      ttt.winLine = winLine;
      ttt.finished = true;
      ttt.scores[mark] += 1;
      tttStatusEl.textContent = mark === 'X' ? gt('🎉 શાબાશ! ❌ જીતી ગયું!', '🎉 Yay! ❌ Wins!') : gt('🎉 ⭕ જીતી ગયું!', '🎉 ⭕ Wins!');
      host().playSuccessMelody && host().playSuccessMelody();
      host().launchConfetti && host().launchConfetti(65);
      if (mark === 'X' || !isTttBotMode()) {
        host().addStars && host().addStars(1);
      }
      renderTttBoard();
      return;
    }

    if (ttt.cells.every((c) => c !== null)) {
      ttt.finished = true;
      ttt.scores.draw += 1;
      tttStatusEl.textContent = gt('🤝 બંને સરખા! ફરી રમો!', '🤝 It is a tie! Play again!');
      host().playPopSound && host().playPopSound();
      renderTttBoard();
      return;
    }

    ttt.turn = mark === 'X' ? 'O' : 'X';
    tttStatusEl.textContent = ttt.turn === 'X' ? gt('❌ મૂકો!', 'Place ❌!') : gt('⭕ મૂકો!', 'Place ⭕!');
    renderTttBoard();

    if (isTttBotMode() && ttt.turn === 'O') {
      ttt.busy = true;
      setTimeout(() => {
        if (sid !== gameState.sessionId || gameState.activeBoard !== 'tictactoe') return;
        ttt.busy = false;
        const botIdx = pickKidFriendlyTttMove();
        if (botIdx !== -1) handleTttMove(botIdx);
      }, 520);
    }
  }

  function pickKidFriendlyTttMove() {
    const empty = [];
    ttt.cells.forEach((v, i) => {
      if (!v) empty.push(i);
    });
    if (!empty.length) return -1;

    // 1. Take winning move if available (~75% chance)
    if (Math.random() < 0.75) {
      for (const i of empty) {
        const copy = ttt.cells.slice();
        copy[i] = 'O';
        if (findTttWinLine(copy, 'O')) return i;
      }
    }
    // 2. Block X's winning move (~60% chance so kids still have fun winning!)
    if (Math.random() < 0.6) {
      for (const i of empty) {
        const copy = ttt.cells.slice();
        copy[i] = 'X';
        if (findTttWinLine(copy, 'X')) return i;
      }
    }
    return empty[Math.floor(Math.random() * empty.length)];
  }

  // =========================================================
  // WIRING & SUB-GAME SWITCHING
  // =========================================================
  function syncPlayerPillsForGame(gameId) {
    const isTtt = gameId === 'tictactoe';
    if (isTtt && (gameState.playersMode === 'bot4' || gameState.playersMode === '4p')) {
      gameState.playersMode = gameState.playersMode === 'bot4' ? 'bot2' : '2p';
    }
    document.querySelectorAll('[data-game-players]').forEach((btn) => {
      const modeVal = btn.dataset.gamePlayers;
      btn.style.display = isTtt && (modeVal === 'bot4' || modeVal === '4p') ? 'none' : '';
      btn.classList.toggle('active', modeVal === gameState.playersMode);
    });
  }

  function selectBoardGame(gameId) {
    gameState.activeBoard = gameId;
    syncPlayerPillsForGame(gameId);
    document.querySelectorAll('[data-board-game]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.boardGame === gameId);
    });
    document.querySelectorAll('.subgame-view').forEach((v) => {
      v.classList.toggle('active', v.id === `subgame-${gameId}`);
    });
    if (gameId === 'snake') {
      buildSnakeBoardSvg();
      renderSnakeBoard();
    } else if (gameId === 'ludo') {
      renderLudoBoard();
    } else {
      renderTttBoard();
    }
  }

  document.querySelectorAll('[data-board-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      host().playPopSound && host().playPopSound();
      selectBoardGame(btn.dataset.boardGame);
    });
  });

  document.querySelectorAll('[data-game-players]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gameState.playersMode = btn.dataset.gamePlayers;
      document.querySelectorAll('[data-game-players]').forEach((b) => {
        b.classList.toggle('active', b.dataset.gamePlayers === gameState.playersMode);
      });
      host().playPopSound && host().playPopSound();
      resetSnakeGame();
      resetLudoGame();
      resetTttGame();
    });
  });

  snakeRollBtn.addEventListener('click', rollSnakeDice);
  snakeDiceStageEl.addEventListener('click', () => {
    if (!snakeRollBtn.disabled) rollSnakeDice();
  });
  document.getElementById('snake-reset-btn').addEventListener('click', () => {
    host().playPopSound && host().playPopSound();
    resetSnakeGame();
  });

  ludoRollBtn.addEventListener('click', rollLudoDice);
  ludoDiceStageEl.addEventListener('click', () => {
    if (!ludoRollBtn.disabled) rollLudoDice();
  });
  document.getElementById('ludo-reset-btn').addEventListener('click', () => {
    host().playPopSound && host().playPopSound();
    resetLudoGame();
  });

  document.getElementById('ttt-reset-btn').addEventListener('click', () => {
    host().playPopSound && host().playPopSound();
    resetTttGame();
  });

  window.KIDS_GAMES = {
    onEnterGamesMode: function () {
      syncPlayerPillsForGame(gameState.activeBoard);
      if (gameState.activeBoard === 'snake') {
        buildSnakeBoardSvg();
        renderSnakeBoard();
      } else if (gameState.activeBoard === 'ludo') {
        renderLudoBoard();
      } else {
        renderTttBoard();
      }
    },
    onLanguageChange: function () {
      renderSnakeBoard();
      renderLudoBoard();
      renderTttBoard();
      if (!sl.winner && !sl.busy) {
        snakeStatusEl.textContent = gt('રમત શરૂ કરવા પાસો ફેંકો!', 'Tap Roll to start playing!');
      }
      if (!ludo.winner && !ludo.busy && !ludo.waitingForMove) {
        ludoStatusEl.textContent = gt('૧ કે ૬ આવે એટલે ગોટી બહાર નીકળશે!', 'Roll 1 or 6 to bring a token out!');
      }
      if (!ttt.finished) {
        tttStatusEl.textContent = gt('ખાનામાં ટચ કરીને ❌ મૂકો!', 'Tap a square to place ❌!');
      }
    }
  };

  resetSnakeGame();
  resetLudoGame();
  resetTttGame();
})();
