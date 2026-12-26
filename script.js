/* ==========================================================================
   Anong Sagot? — Website Interactivity
   - Banig Light / Gabi Dark Theme Sync (also swaps hero phone screenshots!)
   - Screenshot Gallery Filters & Lightbox
   - Playable Mini-Riddle Demo
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'anong_sagot_theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {}

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'dark' ? '☀️ <span>Banig</span>' : '🌙 <span>Gabi</span>';
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to Banig Light mode' : 'Switch to Gabi Dark mode'
      );
    }

    // Swap hero phone screenshots to match the active theme!
    document.querySelectorAll('img[data-light-src][data-dark-src]').forEach((img) => {
      img.src = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
    });
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  })();

  const initialTheme =
    savedTheme ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light');

  applyTheme(initialTheme);

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Screenshot Gallery Filtering
  const filterChips = document.querySelectorAll('.filter-chip');
  const shotCards = document.querySelectorAll('.shot-card');
  if (filterChips.length && shotCards.length) {
    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        filterChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.dataset.filter;
        shotCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.group === filter;
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  // Lightbox for full-size screenshot inspection
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('.shot-phone').forEach((el) => {
      el.addEventListener('click', () => {
        const img = el.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = el.dataset.caption || img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  // Playable Mini-Bugtong Teaser
  const demoRoot = document.getElementById('playableDemo');
  if (demoRoot) {
    const puzzles = [
      {
        id: 'bugtong',
        label: '🧩 Bugtong',
        accent: '#C84B31',
        clueTl: '“Isang prinsesa, nakaupo sa tasa.”',
        clueEn: '“A princess sitting on a cup.”',
        answer: 'KASOY',
        letters: ['K', 'O', 'A', 'Y', 'S', 'M', 'A', 'P', 'T', 'L'],
        funFact:
          'Ang kasoy (cashew) ay kakaiba dahil ang buto nito ay nakalabas sa ilalim ng prutas — parang prinsesang nakaupo sa tasa!',
      },
      {
        id: 'kasaysayan',
        label: '📜 Kasaysayan',
        accent: '#2563EB',
        clueTl: '“Pambansang bayani ng Pilipinas na sumulat ng Noli Me Tangere.”',
        clueEn: '“National hero of the Philippines who wrote Noli Me Tangere.”',
        answer: 'RIZAL',
        letters: ['Z', 'R', 'L', 'A', 'I', 'B', 'O', 'N', 'S', 'E'],
        funFact:
          'Inilathala ni Dr. Jose Rizal ang Noli Me Tangere noong 1887 sa Berlin, Germany — at naging mitsa ito ng pambansang kamalayan.',
      },
      {
        id: 'pagkain',
        label: '🍲 Pagkain',
        accent: '#D97706',
        clueTl: '“Sikat na ulam ng mga Pilipino na niluluto sa toyo, suka, bawang, at dahon ng laurel.”',
        clueEn: '“Iconic Filipino dish braised in soy sauce, vinegar, garlic, and bay leaves.”',
        answer: 'ADOBO',
        letters: ['D', 'O', 'A', 'B', 'O', 'S', 'I', 'G', 'N', 'K'],
        funFact:
          'Bago pa dumating ang mga Espanyol, gumagamit na ng suka at asin ang mga sinaunang Pilipino upang mapreserba ang pagkain sa mainit na klima.',
      },
    ];

    let currentIdx = 0;
    let showEnglish = false;
    let placed = []; // array of { char, tileIndex } or null
    let solved = false;

    const clueBox = document.getElementById('demoClueBox');
    const clueTlEl = document.getElementById('demoClueTl');
    const clueEnEl = document.getElementById('demoClueEn');
    const slotsEl = document.getElementById('demoSlots');
    const keyboardEl = document.getElementById('demoKeyboard');
    const feedbackEl = document.getElementById('demoFeedback');
    const feedbackTitle = document.getElementById('demoFeedbackTitle');
    const feedbackText = document.getElementById('demoFeedbackText');
    const langBtn = document.getElementById('demoLangBtn');
    const clearBtn = document.getElementById('demoClearBtn');
    const tabs = demoRoot.querySelectorAll('.demo-tab');

    function loadPuzzle(idx) {
      currentIdx = idx;
      solved = false;
      const p = puzzles[idx];
      placed = Array(p.answer.length).fill(null);

      tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
      clueBox.style.borderTopColor = p.accent;
      clueTlEl.textContent = p.clueTl;
      clueEnEl.textContent = p.clueEn;
      clueEnEl.style.display = showEnglish ? 'block' : 'none';
      feedbackEl.classList.remove('show');
      render();
    }

    function render() {
      const p = puzzles[currentIdx];
      slotsEl.innerHTML = '';
      placed.forEach((entry, slotIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'demo-slot' + (entry ? ' filled' : '') + (solved ? ' correct' : '');
        btn.textContent = entry ? entry.char : '';
        btn.setAttribute('aria-label', entry ? `Remove letter ${entry.char}` : 'Empty letter slot');
        if (entry && !solved) {
          btn.addEventListener('click', () => {
            placed[slotIdx] = null;
            render();
          });
        }
        slotsEl.appendChild(btn);
      });

      const usedTileIndices = new Set(placed.filter(Boolean).map((e) => e.tileIndex));
      keyboardEl.innerHTML = '';
      p.letters.forEach((char, tileIdx) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'demo-tile';
        tile.textContent = char;
        tile.disabled = solved || usedTileIndices.has(tileIdx);
        tile.addEventListener('click', () => onTileTap(char, tileIdx));
        keyboardEl.appendChild(tile);
      });
    }

    function onTileTap(char, tileIdx) {
      if (solved) return;
      const emptyIdx = placed.findIndex((e) => e === null);
      if (emptyIdx === -1) return;
      placed[emptyIdx] = { char, tileIndex: tileIdx };
      render();

      if (placed.every(Boolean)) {
        const guess = placed.map((e) => e.char).join('');
        const p = puzzles[currentIdx];
        if (guess === p.answer) {
          solved = true;
          render();
          feedbackTitle.textContent = `🎉 Tama ka! ${p.answer} — Alam Mo Ba?`;
          feedbackText.textContent = p.funFact;
          feedbackEl.classList.add('show');
        } else {
          slotsEl.classList.remove('shake');
          void slotsEl.offsetWidth;
          slotsEl.classList.add('shake');
          setTimeout(() => {
            placed = Array(p.answer.length).fill(null);
            render();
          }, 420);
        }
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => loadPuzzle(idx));
    });

    if (langBtn) {
      langBtn.addEventListener('click', () => {
        showEnglish = !showEnglish;
        langBtn.textContent = showEnglish ? '🇵🇭 Hide EN' : '🇬🇧 Show EN';
        clueEnEl.style.display = showEnglish ? 'block' : 'none';
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (solved) {
          loadPuzzle((currentIdx + 1) % puzzles.length);
        } else {
          placed = Array(puzzles[currentIdx].answer.length).fill(null);
          render();
        }
      });
    }

    loadPuzzle(0);
  }
})();
