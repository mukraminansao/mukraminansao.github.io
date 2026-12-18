/* =========================================================
   MUKRAMIN.DEV — rendering + interactions + animations
   Content lives in js/data.js
   Built from src/main/*.js: edit those files, then run  node src/build-main.mjs
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- shared helpers (used by every part below) ---------------- */
  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  // Arrow keys / Home / End inside a row of tabs: returns the index to move to, or -1 for any other key.
  function rovingIndex(key, i, count) {
    if (key === 'ArrowRight') return (i + 1) % count;
    if (key === 'ArrowLeft') return (i + count - 1) % count;
    if (key === 'Home') return 0;
    if (key === 'End') return count - 1;
    return -1;
  }

  // Keeps Tab / Shift+Tab inside an open dialog by wrapping between its first and last control.
  function wrapFocus(e, first, last) {
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  // Freezes (or releases) page scrolling behind a modal: native scroll and the Lenis smooth scroller.
  // `lenis` is declared in 11-animations.js; it is always set up before any modal can be opened.
  function lockPage(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
    if (lenis) { if (locked) lenis.stop(); else lenis.start(); }
  }

  // Adds `is-in` to an element the first time it scrolls into view (CSS runs the entrance animation).
  function revealOnce(el) {
    if (!el || reduced || !('IntersectionObserver' in window)) return;
    el.classList.add('will-reveal');
    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { el.classList.add('is-in'); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
  }

  // A soft light that follows the mouse across each card (read in CSS as --mx / --my).
  function followPointer(cards) {
    if (!finePointer) return;
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // Current time in Pasig (Asia/Manila), e.g. "3:07 PM". Empty if the browser lacks time-zone support.
  function manilaTime() {
    try { return new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' }).format(new Date()); }
    catch (e) { return ''; }
  }

