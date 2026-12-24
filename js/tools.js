// tools.js — CSP-safe interactions for the Free Tools pages (no inline handlers).
// 1. Copy button on prompt cards (Clipboard API + fallback + screen-reader announcement).
// 2. Category filter on the Prompt Library (with live count announcement).
(function () {
  'use strict';

  function getLang() {
    var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    return ['en', 'sk', 'cs', 'de', 'pl'].indexOf(l) !== -1 ? l : 'en';
  }

  var MSG = {
    en: { copied: 'Prompt copied to clipboard.', copyFail: 'Could not copy prompt.', showing: function (n) { return 'Showing ' + n + (n === 1 ? ' prompt.' : ' prompts.'); } },
    sk: { copied: 'Prompt skopírovaný do schránky.', copyFail: 'Prompt sa nepodarilo skopírovať.', showing: function (n) { return 'Zobrazených promptov: ' + n + '.'; } },
    cs: { copied: 'Prompt zkopírován do schránky.', copyFail: 'Prompt se nepodařilo zkopírovat.', showing: function (n) { return 'Zobrazených promptů: ' + n + '.'; } },
    de: { copied: 'Prompt in die Zwischenablage kopiert.', copyFail: 'Prompt konnte nicht kopiert werden.', showing: function (n) { return n + (n === 1 ? ' Prompt angezeigt.' : ' Prompts angezeigt.'); } },
    pl: { copied: 'Prompt skopiowany do schowka.', copyFail: 'Nie udało się skopiować promptu.', showing: function (n) { return 'Wyświetlane prompty: ' + n + '.'; } }
  };

  function announce(text) {
    var el = document.getElementById('toolsLiveStatus');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toolsLiveStatus';
      el.className = 'visually-hidden';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      document.body.appendChild(el);
    }
    el.textContent = '';
    setTimeout(function () { el.textContent = text; }, 20);
  }

  function copyText(text, btn) {
    var strings = MSG[getLang()];
    var done = function () {
      var label = btn.querySelector('[data-i18n]') || btn;
      var original = label.textContent;
      btn.classList.add('copied');
      label.textContent = '✓';
      announce(strings.copied);
      setTimeout(function () {
        btn.classList.remove('copied');
        label.textContent = original;
      }, 1200);
    };
    var fail = function () {
      // Fallback for non-secure contexts / older browsers
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'sr-honeypot';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) done();
        else announce(strings.copyFail);
      } catch (e) {
        announce(strings.copyFail);
      }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      fail();
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.copy-btn') : null;
    if (btn) {
      var target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (target) copyText(target.textContent, btn);
      return;
    }

    var filter = e.target && e.target.closest ? e.target.closest('.filter-btn') : null;
    if (filter) {
      var f = filter.getAttribute('data-filter');
      var row = filter.closest('.filter-row');
      if (row) {
        row.querySelectorAll('.filter-btn').forEach(function (b) {
          var active = b === filter;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      document.querySelectorAll('.prompt-card').forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-category') === f;
        card.hidden = !show;
      });
      var grid = document.querySelector('.prompt-grid');
      var visible = grid ? grid.querySelectorAll('.prompt-card:not([hidden])').length : 0;
      var empty = document.getElementById('plEmpty');
      if (empty) empty.hidden = visible !== 0;
      announce(MSG[getLang()].showing(visible));
    }
  });
})();
