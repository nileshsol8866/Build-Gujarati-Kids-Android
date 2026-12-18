(function () {
  'use strict';

  const READING_DATA = {
    words: [
      { gu: 'ઘર', parts: ['ઘ', 'ર'], roman: 'Ghar', en: 'House', emoji: '🏠', color: '#FFE5D9' },
      { gu: 'જળ', parts: ['જ', 'ળ'], roman: 'Jal', en: 'Water', emoji: '💧', color: '#E0F2FE' },
      { gu: 'ફળ', parts: ['ફ', 'ળ'], roman: 'Phal', en: 'Fruit', emoji: '🍇', color: '#F3E8FF' },
      { gu: 'નળ', parts: ['ન', 'ળ'], roman: 'Nal', en: 'Tap', emoji: '🚰', color: '#DCFCE7' },
      { gu: 'કમળ', parts: ['ક', 'મ', 'ળ'], roman: 'Kamal', en: 'Lotus', emoji: '🪷', color: '#FCE7F3' },
      { gu: 'મગર', parts: ['મ', 'ગ', 'ર'], roman: 'Magar', en: 'Crocodile', emoji: '🐊', color: '#D8F3DC' },
      { gu: 'બતક', parts: ['બ', 'ત', 'ક'], roman: 'Batak', en: 'Duck', emoji: '🦆', color: '#FEF9C3' },
      { gu: 'નગર', parts: ['ન', 'ગ', 'ર'], roman: 'Nagar', en: 'Town', emoji: '🏘️', color: '#E0E7FF' },
      { gu: 'રમત', parts: ['ર', 'મ', 'ત'], roman: 'Ramat', en: 'Game', emoji: '🎲', color: '#FFE4E6' },
      { gu: 'ચમચી', parts: ['ચ', 'મ', 'ચી'], roman: 'Chamchi', en: 'Spoon', emoji: '🥄', color: '#F1F5F9' },
      { gu: 'દડો', parts: ['દ', 'ડો'], roman: 'Dado', en: 'Ball', emoji: '⚽', color: '#FEF3C7' },
      { gu: 'સસલું', parts: ['સ', 'સ', 'લું'], roman: 'Saslu', en: 'Rabbit', emoji: '🐰', color: '#FFE8F4' },
      { gu: 'માતા', parts: ['મા', 'તા'], roman: 'Mata', en: 'Mother', emoji: '👩', color: '#FFEDD5' },
      { gu: 'પિતા', parts: ['પિ', 'તા'], roman: 'Pita', en: 'Father', emoji: '👨', color: '#DBEAFE' },
      { gu: 'શાળા', parts: ['શા', 'ળા'], roman: 'Shala', en: 'School', emoji: '🏫', color: '#E6FAEE' },
      { gu: 'પુસ્તક', parts: ['પુ', 'સ્ત', 'ક'], roman: 'Pustak', en: 'Book', emoji: '📖', color: '#EDE9FE' },
      { gu: 'સૂરજ', parts: ['સૂ', 'ર', 'જ'], roman: 'Suraj', en: 'Sun', emoji: '☀️', color: '#FFF3B0' },
      { gu: 'ચાંદો', parts: ['ચાં', 'દો'], roman: 'Chando', en: 'Moon', emoji: '🌙', color: '#E2E8F0' }
    ],

    sentences: [
      {
        gu: 'આ મારું ઘર છે.',
        words: ['આ', 'મારું', 'ઘર', 'છે.'],
        roman: 'Aa maru ghar chhe.',
        en: 'This is my house.',
        emoji: '🏠'
      },
      {
        gu: 'હું રોજ શાળાએ જાઉં છું.',
        words: ['હું', 'રોજ', 'શાળાએ', 'જાઉં', 'છું.'],
        roman: 'Hu roj shala-e jaun chhu.',
        en: 'I go to school every day.',
        emoji: '🏫'
      },
      {
        gu: 'માતા અને પિતાને પ્રણામ.',
        words: ['માતા', 'અને', 'પિતાને', 'પ્રણામ.'],
        roman: 'Mata ane pita-ne pranam.',
        en: 'Respect mother and father.',
        emoji: '🙏'
      },
      {
        gu: 'કમળ પાણીમાં ખીલે છે.',
        words: ['કમળ', 'પાણીમાં', 'ખીલે', 'છે.'],
        roman: 'Kamal panima khile chhe.',
        en: 'The lotus blooms in water.',
        emoji: '🪷'
      },
      {
        gu: 'સવારમાં સૂરજ ઊગે છે.',
        words: ['સવારમાં', 'સૂરજ', 'ઊગે', 'છે.'],
        roman: 'Savarma suraj uge chhe.',
        en: 'The sun rises in the morning.',
        emoji: '☀️'
      },
      {
        gu: 'ચકલી દાણા ચણે છે.',
        words: ['ચકલી', 'દાણા', 'ચણે', 'છે.'],
        roman: 'Chakli dana chane chhe.',
        en: 'The sparrow pecks grains.',
        emoji: '🐦'
      },
      {
        gu: 'મને લાલ સફરજન ભાવે છે.',
        words: ['મને', 'લાલ', 'સફરજન', 'ભાવે', 'છે.'],
        roman: 'Mane laal safarjan bhave chhe.',
        en: 'I like red apples.',
        emoji: '🍎'
      },
      {
        gu: 'હું દરરોજ દૂધ પીઉં છું.',
        words: ['હું', 'દરરોજ', 'દૂધ', 'પીઉં', 'છું.'],
        roman: 'Hu darroj doodh piun chhu.',
        en: 'I drink milk every day.',
        emoji: '🥛'
      },
      {
        gu: 'પોપટ મીઠું બોલે છે.',
        words: ['પોપટ', 'મીઠું', 'બોલે', 'છે.'],
        roman: 'Popat mithu bole chhe.',
        en: 'The parrot speaks sweetly.',
        emoji: '🦜'
      },
      {
        gu: 'આપણે સાથે મળીને રમીએ.',
        words: ['આપણે', 'સાથે', 'મળીને', 'રમીએ.'],
        roman: 'Aapne sathe maline ramiye.',
        en: 'Let us play together.',
        emoji: '🤝'
      },
      {
        gu: 'હંમેશા સાચું બોલવું જોઈએ.',
        words: ['હંમેશા', 'સાચું', 'બોલવું', 'જોઈએ.'],
        roman: 'Hammesha sachu bolvu joiye.',
        en: 'We should always speak the truth.',
        emoji: '🌟'
      },
      {
        gu: 'રાત્રે આકાશમાં તારા ચમકે છે.',
        words: ['રાત્રે', 'આકાશમાં', 'તારા', 'ચમકે', 'છે.'],
        roman: 'Ratre akashma tara chamke chhe.',
        en: 'Stars twinkle in the sky at night.',
        emoji: '✨'
      }
    ],

    paragraphs: [
      {
        titleGu: 'મારું સુંદર ઘર',
        titleEn: 'My Sweet Home',
        emoji: '🏡',
        lines: [
          { gu: 'આ મારું નાનું અને સુંદર ઘર છે.', roman: 'Aa maru nanu ane sundar ghar chhe.', en: 'This is my small and beautiful home.' },
          { gu: 'ઘરમાં મારા મમ્મી, પપ્પા અને દાદા-દાદી રહે છે.', roman: 'Gharma mara mummy, pappa ane dada-dadi rahe chhe.', en: 'My mom, dad, and grandparents live at home.' },
          { gu: 'અમારા ઘર પાસે એક લીલુંછમ ઝાડ છે.', roman: 'Amara ghar pase ek liluchham jhaad chhe.', en: 'Near our house there is a green tree.' },
          { gu: 'અમે બધા સાથે બેસીને પ્રેમથી જમીએ છીએ.', roman: 'Ame badha sathe besine premthi jamiye chhiye.', en: 'We all sit together and eat with love.' }
        ]
      },
      {
        titleGu: 'મારી શાળા અને મિત્રો',
        titleEn: 'My School & Friends',
        emoji: '🏫',
        lines: [
          { gu: 'હું સવારે વહેલો ઊઠીને શાળાએ જાઉં છું.', roman: 'Hu savare vahelo uthine shala-e jaun chhu.', en: 'I wake up early in the morning and go to school.' },
          { gu: 'મારી શાળામાં ઘણા બધા સારા મિત્રો છે.', roman: 'Mari shalama ghana badha sara mitro chhe.', en: 'I have many good friends in my school.' },
          { gu: 'અમારા શિક્ષક અમને પ્રેમથી ગુજરાતી અને ગણિત શીખવે છે.', roman: 'Amara shikshak amne premthi Gujarati ane ganit shikhve chhe.', en: 'Our teacher lovingly teaches us Gujarati and math.' },
          { gu: 'રિસેસમાં અમે બગીચામાં દડો રમીએ છીએ.', roman: 'Recessma ame bagichama dado ramiye chhiye.', en: 'During recess we play ball in the garden.' }
        ]
      },
      {
        titleGu: 'સુંદર સવાર',
        titleEn: 'A Beautiful Morning',
        emoji: '🌅',
        lines: [
          { gu: 'પૂર્વ દિશામાં સોનેરી સૂરજ ઊગે છે.', roman: 'Purva dishama soneri suraj uge chhe.', en: 'The golden sun rises in the east.' },
          { gu: 'વહેલી સવારે ઠંડો અને તાજો પવન વાય છે.', roman: 'Vaheli savare thando ane tajo pavan vay chhe.', en: 'Cool and fresh breeze blows early in the morning.' },
          { gu: 'બગીચામાં રંગબેરંગી ફૂલો અને પતંગિયા ઉડે છે.', roman: 'Bagichama rangberangi phoolo ane patangiya ude chhe.', en: 'Colorful flowers bloom and butterflies fly in the garden.' },
          { gu: 'પક્ષીઓ મીઠા ગીતો ગાઈને દિવસની શરૂઆત કરે છે.', roman: 'Pakshio mitha gito gaine divasni sharuat kare chhe.', en: 'Birds start the day by singing sweet songs.' }
        ]
      },
      {
        titleGu: 'સારી ટેવો',
        titleEn: 'Good Habits',
        emoji: '✨',
        lines: [
          { gu: 'દરરોજ સવારે બ્રશ કરીને નાહવું જોઈએ.', roman: 'Darroj savare brush karine nahvu joiye.', en: 'We should brush and bathe every morning.' },
          { gu: 'જમતા પહેલા અને પછી હાથ સાબુથી ધોવા જોઈએ.', roman: 'Jamta pahela ane pachhi hath sabuthi dhova joiye.', en: 'We should wash hands with soap before and after eating.' },
          { gu: 'વડીલોને માન આપવું અને સૌની મદદ કરવી જોઈએ.', roman: 'Vadilone maan aapvu ane sauni madad karvi joiye.', en: 'We should respect elders and help everyone.' },
          { gu: 'રોજ થોડું વાંચન કરીને સમયસર સૂઈ જવું જોઈએ.', roman: 'Roj thodu vanchan karine samaysar sui javu joiye.', en: 'We should read a little daily and sleep on time.' }
        ]
      },
      {
        titleGu: 'તરસ્યો કાગડો (ટૂંકી વાર્તા)',
        titleEn: 'The Thirsty Crow (Story)',
        emoji: '🐦‍⬛',
        lines: [
          { gu: 'એક ઉનાળાના દિવસે એક કાગડાને ખૂબ તરસ લાગી.', roman: 'Ek unalana divse ek kagdane khub taras lagi.', en: 'On a summer day a crow felt very thirsty.' },
          { gu: 'તેને એક કુંજામાં થોડું પાણી દેખાયું, પણ પાણી નીચે હતું.', roman: 'Tene ek kunjama thodu pani dekhayu, pan pani niche hatu.', en: 'He saw some water in a pot, but the water was very low.' },
          { gu: 'કાગડાએ યુક્તિ કરી અને કુંજામાં નાના કાંકરા નાખ્યા.', roman: 'Kagdae yukti kari ane kunjama nana kankara nakhya.', en: 'The crow used a clever trick and dropped small pebbles into the pot.' },
          { gu: 'પાણી ઉપર આવ્યું અને કાગડાએ ખુશ થઈને પાણી પીધું!', roman: 'Pani upar avyu ane kagdae khush thaine pani pidhu!', en: 'The water rose up and the happy crow drank the water!' }
        ]
      }
    ]
  };

  function host() {
    return window.GAME_HOST || {};
  }

  function isEn() {
    return host().getAppLang && host().getAppLang() === 'en';
  }

  function rt(gu, en) {
    return isEn() ? en : gu;
  }

  const readState = {
    subMode: 'words', // 'words' | 'sentences' | 'paragraphs'
    speed: 'normal',  // 'normal' | 'slow'
    sentenceIdx: 0,
    paragraphIdx: 0,
    activeLineIdx: -1,
    playToken: 0,
    practicedKeys: new Set()
  };

  const wordsGridEl = document.getElementById('read-words-grid');
  const sentenceCardEl = document.getElementById('read-sentence-card');
  const paragraphCardEl = document.getElementById('read-paragraph-card');
  const readFeedbackEl = document.getElementById('read-feedback');

  function getSpeechRate() {
    return readState.speed === 'slow' ? 0.62 : 0.85;
  }

  function speakGujarati(guText, romanFallback) {
    host().playPopSound && host().playPopSound();
    if (host().speakText) {
      host().speakText(guText, true, romanFallback || guText, getSpeechRate());
    }
  }

  function awardPractice(key, pts, msgGu, msgEn) {
    if (!readState.practicedKeys.has(key)) {
      readState.practicedKeys.add(key);
      host().addStars && host().addStars(pts);
    }
    host().playSuccessMelody && host().playSuccessMelody();
    host().launchConfetti && host().launchConfetti(35);
    readFeedbackEl.classList.remove('oops');
    readFeedbackEl.textContent = rt(msgGu, msgEn);
  }

  function canUseSpeechRecognition() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startMicPractice(targetGu, key, pts) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      // Friendly Repeat-After-Me mode when microphone recognition isn't available
      speakGujarati(targetGu, targetGu);
      readFeedbackEl.classList.remove('oops');
      readFeedbackEl.textContent = rt(
        'સાંભળીને મોટેથી બોલો અને "મેં બોલ્યું ✓" દબાવો! 🗣️',
        'Listen, repeat aloud, then tap "I Spoke It ✓"! 🗣️'
      );
      return;
    }

    try {
      const rec = new SR();
      rec.lang = 'gu-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 3;

      readFeedbackEl.classList.remove('oops');
      readFeedbackEl.textContent = rt('🎤 બોલો... સાંભળી રહ્યો છું!', '🎤 Listening... Please speak!');

      rec.onresult = (event) => {
        const spoken = Array.from(event.results[0] || [])
          .map((r) => (r.transcript || '').trim())
          .join(' ');
        const cleanTarget = targetGu.replace(/[.,!?]/g, '').trim();
        const matched = spoken.includes(cleanTarget) || cleanTarget.split(' ').some((w) => w.length > 1 && spoken.includes(w));

        if (matched || spoken.length > 0) {
          awardPractice(
            key,
            pts,
            `શાબાશ! 🎉 તમે બોલ્યા: "${spoken}" (+${pts} ⭐)`,
            `Awesome! 🎉 Heard: "${spoken}" (+${pts} ⭐)`
          );
        }
      };

      rec.onerror = () => {
        readFeedbackEl.classList.add('oops');
        readFeedbackEl.textContent = rt(
          'માઈક ઉપલબ્ધ નથી — સાંભળીને "મેં બોલ્યું ✓" દબાવો!',
          'Mic unavailable — listen & tap "I Spoke It ✓"!'
        );
      };

      rec.start();
    } catch (_) {
      readFeedbackEl.classList.add('oops');
      readFeedbackEl.textContent = rt(
        'માઈક ઉપલબ્ધ નથી — સાંભળીને "મેં બોલ્યું ✓" દબાવો!',
        'Mic unavailable — listen & tap "I Spoke It ✓"!'
      );
    }
  }

  // =========================================================
  // TAB 1: SIMPLE WORDS (સરળ શબ્દો)
  // =========================================================
  function renderWords() {
    wordsGridEl.innerHTML = '';
    READING_DATA.words.forEach((w, idx) => {
      const card = document.createElement('div');
      card.className = 'word-read-card';
      card.style.background = w.color;

      const breakdown = w.parts.join(' + ');
      card.innerHTML = `
        <div class="word-read-top">
          <span class="word-read-emoji">${w.emoji}</span>
          <span class="word-read-gu">${w.gu}</span>
        </div>
        <div class="word-read-parts">${breakdown} = ${w.gu}</div>
        <div class="word-read-sub">${w.roman} • ${w.en}</div>
        <div class="word-read-actions">
          <button type="button" class="action-btn primary small-btn" data-word-listen="${idx}">
            ${rt('🔊 સાંભળો', '🔊 Listen')}
          </button>
          <button type="button" class="action-btn success small-btn" data-word-spoke="${idx}">
            ${rt('🗣️ મેં બોલ્યું ✓', '🗣️ Spoke ✓')}
          </button>
        </div>
      `;

      card.querySelector('[data-word-listen]').addEventListener('click', () => {
        speakGujarati(w.gu, w.roman);
      });
      card.querySelector('[data-word-spoke]').addEventListener('click', () => {
        awardPractice(
          `word:${w.gu}`,
          5,
          `શાબાશ! 🎉 "${w.gu}" બોલ્યા (+5 ⭐)`,
          `Great job speaking "${w.gu}"! (+5 ⭐)`
        );
      });

      wordsGridEl.appendChild(card);
    });
  }

  // =========================================================
  // TAB 2: SIMPLE SENTENCES (ગુજરાતી વાક્યો)
  // =========================================================
  function renderSentenceCard() {
    const list = READING_DATA.sentences;
    readState.sentenceIdx = (readState.sentenceIdx + list.length) % list.length;
    const item = list[readState.sentenceIdx];

    sentenceCardEl.innerHTML = `
      <div class="sentence-progress">${rt('વાક્ય', 'Sentence')} ${readState.sentenceIdx + 1} / ${list.length}</div>
      <div class="sentence-emoji">${item.emoji}</div>
      <p class="sentence-tap-hint">${rt('દરેક શબ્દ પર ટચ કરીને પણ સાંભળી શકો છો 👇', 'Tap any word below to hear it individually 👇')}</p>
      <div id="sentence-word-chips" class="sentence-word-chips"></div>
      <div class="sentence-roman">${item.roman}</div>
      <div class="sentence-en">${item.en}</div>
      <div class="sentence-actions">
        <button type="button" id="sent-prev" class="action-btn soft">${rt('⬅️ પાછળ', '⬅️ Prev')}</button>
        <button type="button" id="sent-listen" class="action-btn primary">${rt('🔊 આખું વાક્ય સાંભળો', '🔊 Listen Sentence')}</button>
        <button type="button" id="sent-mic" class="action-btn secondary">${canUseSpeechRecognition() ? rt('🎤 માઈકથી બોલો', '🎤 Speak Mic') : rt('🗣️ સાંભળીને બોલો', '🗣️ Repeat Aloud')}</button>
        <button type="button" id="sent-spoke" class="action-btn success">${rt('✓ મેં બોલ્યું (+5 ⭐)', '✓ I Spoke It (+5 ⭐)')}</button>
        <button type="button" id="sent-next" class="action-btn soft">${rt('આગળ ➡️', 'Next ➡️')}</button>
      </div>
    `;

    const chipsWrap = document.getElementById('sentence-word-chips');
    item.words.forEach((wordText) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'sentence-word-chip';
      chip.textContent = wordText;
      chip.addEventListener('click', () => {
        chip.classList.add('speaking');
        setTimeout(() => chip.classList.remove('speaking'), 450);
        speakGujarati(wordText, wordText);
      });
      chipsWrap.appendChild(chip);
    });

    document.getElementById('sent-prev').addEventListener('click', () => {
      readState.sentenceIdx -= 1;
      readFeedbackEl.textContent = '';
      host().playPopSound && host().playPopSound();
      renderSentenceCard();
    });
    document.getElementById('sent-next').addEventListener('click', () => {
      readState.sentenceIdx += 1;
      readFeedbackEl.textContent = '';
      host().playPopSound && host().playPopSound();
      renderSentenceCard();
    });
    document.getElementById('sent-listen').addEventListener('click', () => {
      speakGujarati(item.gu, item.roman);
    });
    document.getElementById('sent-mic').addEventListener('click', () => {
      startMicPractice(item.gu, `sent:${readState.sentenceIdx}`, 5);
    });
    document.getElementById('sent-spoke').addEventListener('click', () => {
      awardPractice(
        `sent:${readState.sentenceIdx}`,
        5,
        'વાહ! 🎉 વાક્ય બોલવાનો સરસ પ્રયાસ! (+5 ⭐)',
        'Awesome! 🎉 Great sentence practice! (+5 ⭐)'
      );
    });
  }

  // =========================================================
  // TAB 3: PARAGRAPHS & STORIES (મોટા ફકરા)
  // =========================================================
  function renderParagraphCard() {
    const list = READING_DATA.paragraphs;
    readState.paragraphIdx = (readState.paragraphIdx + list.length) % list.length;
    const para = list[readState.paragraphIdx];

    paragraphCardEl.innerHTML = `
      <div class="sentence-progress">${rt('ફકરો', 'Paragraph')} ${readState.paragraphIdx + 1} / ${list.length}</div>
      <div class="para-header">
        <span class="para-emoji">${para.emoji}</span>
        <div>
          <h3 class="para-title">${para.titleGu}</h3>
          <div class="para-subtitle">${para.titleEn}</div>
        </div>
      </div>
      <p class="sentence-tap-hint">${rt('કોઈ પણ લાઇન પર ટચ કરો અથવા આખો ફકરો સાથે સાંભળો 👇', 'Tap any line to listen, or play the whole paragraph 👇')}</p>
      <div id="para-lines-wrap" class="para-lines-wrap"></div>
      <div class="sentence-actions">
        <button type="button" id="para-prev" class="action-btn soft">${rt('⬅️ પાછળ', '⬅️ Prev')}</button>
        <button type="button" id="para-listen-all" class="action-btn primary">${rt('🔊 આખો ફકરો સાંભળો', '🔊 Read Full Paragraph')}</button>
        <button type="button" id="para-spoke" class="action-btn success">${rt('✓ મેં વાંચ્યું-બોલ્યું (+10 ⭐)', '✓ Finished Reading (+10 ⭐)')}</button>
        <button type="button" id="para-next" class="action-btn soft">${rt('આગળ ➡️', 'Next ➡️')}</button>
      </div>
    `;

    const linesWrap = document.getElementById('para-lines-wrap');
    para.lines.forEach((line, idx) => {
      const lineBtn = document.createElement('button');
      lineBtn.type = 'button';
      lineBtn.className = 'para-line-btn' + (readState.activeLineIdx === idx ? ' active-line' : '');
      lineBtn.innerHTML = `
        <span class="para-line-gu">${line.gu}</span>
        <span class="para-line-sub">${line.roman} • ${line.en}</span>
      `;
      lineBtn.addEventListener('click', () => {
        readState.playToken += 1;
        readState.activeLineIdx = idx;
        highlightActiveLine(idx);
        speakGujarati(line.gu, line.roman);
      });
      linesWrap.appendChild(lineBtn);
    });

    document.getElementById('para-prev').addEventListener('click', () => {
      readState.playToken += 1;
      readState.activeLineIdx = -1;
      readState.paragraphIdx -= 1;
      readFeedbackEl.textContent = '';
      host().playPopSound && host().playPopSound();
      renderParagraphCard();
    });
    document.getElementById('para-next').addEventListener('click', () => {
      readState.playToken += 1;
      readState.activeLineIdx = -1;
      readState.paragraphIdx += 1;
      readFeedbackEl.textContent = '';
      host().playPopSound && host().playPopSound();
      renderParagraphCard();
    });
    document.getElementById('para-listen-all').addEventListener('click', () => {
      playParagraphSequence(para);
    });
    document.getElementById('para-spoke').addEventListener('click', () => {
      awardPractice(
        `para:${readState.paragraphIdx}`,
        10,
        'શાબાશ! 🌟 આખો ફકરો વાંચ્યો અને બોલ્યા! (+10 ⭐)',
        'Amazing! 🌟 Completed the full paragraph! (+10 ⭐)'
      );
    });
  }

  function highlightActiveLine(activeIdx) {
    document.querySelectorAll('#para-lines-wrap .para-line-btn').forEach((btn, idx) => {
      btn.classList.toggle('active-line', idx === activeIdx);
    });
  }

  function playParagraphSequence(para) {
    readState.playToken += 1;
    const token = readState.playToken;
    const delayMs = readState.speed === 'slow' ? 4200 : 3000;

    function playLineAt(idx) {
      if (token !== readState.playToken) return;
      if (idx >= para.lines.length) {
        readState.activeLineIdx = -1;
        highlightActiveLine(-1);
        return;
      }
      readState.activeLineIdx = idx;
      highlightActiveLine(idx);
      const line = para.lines[idx];
      if (host().speakText) {
        host().speakText(line.gu, true, line.roman, getSpeechRate());
      }
      setTimeout(() => playLineAt(idx + 1), delayMs);
    }

    host().playPopSound && host().playPopSound();
    playLineAt(0);
  }

  // =========================================================
  // SUB-MODE & SPEED SWITCHING
  // =========================================================
  function selectReadSubMode(subMode) {
    readState.subMode = subMode;
    readState.playToken += 1;
    readState.activeLineIdx = -1;
    readFeedbackEl.textContent = '';

    document.querySelectorAll('[data-read-sub]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.readSub === subMode);
    });
    document.querySelectorAll('.subread-view').forEach((view) => {
      view.classList.toggle('active', view.id === `subread-${subMode}`);
    });

    if (subMode === 'words') renderWords();
    if (subMode === 'sentences') renderSentenceCard();
    if (subMode === 'paragraphs') renderParagraphCard();
  }

  document.querySelectorAll('[data-read-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      host().playPopSound && host().playPopSound();
      selectReadSubMode(btn.dataset.readSub);
    });
  });

  document.querySelectorAll('[data-read-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      readState.speed = btn.dataset.readSpeed;
      document.querySelectorAll('[data-read-speed]').forEach((b) => {
        b.classList.toggle('active', b.dataset.readSpeed === readState.speed);
      });
      host().playPopSound && host().playPopSound();
    });
  });

  window.KIDS_READING = {
    onEnterReadMode: function () {
      selectReadSubMode(readState.subMode);
    },
    onLanguageChange: function () {
      renderWords();
      renderSentenceCard();
      renderParagraphCard();
    }
  };

  renderWords();
  renderSentenceCard();
  renderParagraphCard();
})();
