// ============================================================
// Bug hunt: 5 hidden interactions, tracked in localStorage.
// Each bug has an id, a "found" toast message, and a resolve()
// that runs once when clicked. Progress persists across visits.
// ============================================================
(function () {
  'use strict';

  var STORAGE_KEY = 'qa-portfolio-bugs-found';
  var TOTAL_BUGS = 5;

  var found = loadFound();

  var counterEl = document.getElementById('bug-count');
  var toastEl = document.getElementById('toast');
  var winModal = document.getElementById('win-modal');
  var winClose = document.getElementById('win-close');

  function loadFound() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function saveFound() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    } catch (e) {
      /* localStorage unavailable (private mode etc) — progress just won't persist */
    }
  }

  function isFound(id) {
    return found.indexOf(id) !== -1;
  }

  function updateCounter() {
    counterEl.textContent = found.length;
  }

  var toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2600);
  }

  function markFound(id, message) {
    if (isFound(id)) return;
    found.push(id);
    saveFound();
    updateCounter();
    showToast(message);
    if (found.length >= TOTAL_BUGS) {
      setTimeout(openWinModal, 900);
    }
  }

  function openWinModal() {
    winModal.hidden = false;
  }
  winClose.addEventListener('click', function () {
    winModal.hidden = true;
  });
  winModal.addEventListener('click', function (e) {
    if (e.target === winModal) winModal.hidden = true;
  });

  // ---------- Bug 2: the off word in the bio ----------
  var wordEl = document.querySelector('[data-bug="word"]');
  function resolveWord() {
    if (isFound('word') || !wordEl) return;
    wordEl.classList.add('strike');
    setTimeout(function () {
      wordEl.classList.remove('strike');
      wordEl.classList.add('fixed');
      markFound('word', 'Noticed the odd one out. That’s the job.');
    }, 500);
  }
  if (wordEl) {
    wordEl.addEventListener('click', resolveWord);
    wordEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); resolveWord(); }
    });
  }

  // ---------- Bug 3: misaligned project badge ----------
  var badgeEl = document.querySelector('[data-bug="misalign"]');
  function resolveMisalign() {
    if (isFound('misalign') || !badgeEl) return;
    badgeEl.classList.add('aligned');
    markFound('misalign', 'Off-by-one errors: the classic.');
  }
  if (badgeEl) {
    badgeEl.addEventListener('click', resolveMisalign);
  }

  // ---------- Bug 4: broken image, graceful fallback ----------
  var fallbackEls = document.querySelectorAll('[data-bug="image"].fallback-content');
  function resolveImage() {
    if (isFound('image')) return;
    fallbackEls.forEach(function (el) {
      el.classList.add('resolved');
      el.querySelector('.fallback-text').textContent = 'Handled gracefully. As it should be.';
    });
    markFound('image', 'A 404 that fails gracefully instead of breaking the layout.');
  }
  fallbackEls.forEach(function (el) {
    el.addEventListener('click', resolveImage);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); resolveImage(); }
    });
  });

  // ---------- Bug 5: stale tooltip / stat ----------
  var statEl = document.querySelector('[data-bug="tooltip"]');
  function resolveTooltip() {
    if (isFound('tooltip') || !statEl) return;
    statEl.querySelector('.stat-value').textContent = '100%';
    statEl.querySelector('.stat-tooltip').textContent = 'Last run: just now · 0 flaky tests';
    statEl.classList.add('resolved');
    markFound('tooltip', 'Stale test data is still a bug. Good catch.');
  }
  if (statEl) {
    statEl.addEventListener('click', resolveTooltip);
    statEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); resolveTooltip(); }
    });
  }

  // ---------- Bug 1: crawling bug icon ----------
  var crawlerEl = document.getElementById('crawler');
  var crawlerTimer = null;

  function randomSpot() {
    var margin = 60;
    var maxX = window.innerWidth - margin;
    var maxY = window.innerHeight - margin;
    return {
      x: margin + Math.random() * Math.max(maxX - margin, 100),
      y: 100 + Math.random() * Math.max(maxY - 160, 100)
    };
  }

  function spawnCrawler() {
    if (isFound('crawler')) return;
    var start = randomSpot();
    crawlerEl.style.transition = 'none';
    crawlerEl.style.left = start.x + 'px';
    crawlerEl.style.top = start.y + 'px';
    crawlerEl.hidden = false;
    crawlerEl.classList.remove('squash');
    // force reflow so the next position change animates
    void crawlerEl.offsetWidth;
    crawlerEl.style.transition = '';

    var end = randomSpot();
    requestAnimationFrame(function () {
      crawlerEl.style.left = end.x + 'px';
      crawlerEl.style.top = end.y + 'px';
    });

    // give up and hide if not clicked during the crawl
    clearTimeout(crawlerTimer);
    crawlerTimer = setTimeout(function () {
      if (!isFound('crawler')) {
        crawlerEl.hidden = true;
        scheduleCrawler();
      }
    }, 3200);
  }

  function scheduleCrawler() {
    if (isFound('crawler')) return;
    var delay = 20000 + Math.random() * 10000; // 20-30s
    setTimeout(spawnCrawler, delay);
  }

  crawlerEl.addEventListener('click', function () {
    if (isFound('crawler')) return;
    clearTimeout(crawlerTimer);
    crawlerEl.classList.add('squash');
    setTimeout(function () {
      crawlerEl.hidden = true;
      markFound('crawler', 'Found it. Did you?');
    }, 350);
  });

  // ---------- init ----------
  updateCounter();
  if (found.length >= TOTAL_BUGS) {
    // already completed on a previous visit — no modal spam, just leave the counter full
  } else {
    scheduleCrawler();
  }
})();
