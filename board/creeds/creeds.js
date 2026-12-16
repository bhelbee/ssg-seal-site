// Creeds and Army Song: read, or memorize with blanks / first words. Tap to reveal.
(function () {
  'use strict';
  var CREEDS = window.CREEDS || [];
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.hash.slice(1));
  var state = { id: params.get('text') || 'soldier', mode: 'read', seed: 1 };
  if (!CREEDS.some(function (c) { return c.id === state.id; })) state.id = 'soldier';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  // Small seeded RNG so "Some blanks" changes only when asked.
  function rng(seed) { return function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }

  function blankLine(line, r) {
    var frag = document.createDocumentFragment();
    line.split(/(\s+)/).forEach(function (tok) {
      var m = tok.match(/^([^A-Za-z']*)([A-Za-z'’]+)([^A-Za-z']*)$/);
      if (m && m[2].length >= 4 && r() < 0.3) {
        if (m[1]) frag.appendChild(document.createTextNode(m[1]));
        var b = el('button', 'blank');
        b.type = 'button';
        b.textContent = m[2];
        b.setAttribute('aria-label', 'Hidden word, tap to reveal');
        b.addEventListener('click', function () { b.classList.add('shown'); b.removeAttribute('aria-label'); });
        frag.appendChild(b);
        if (m[3]) frag.appendChild(document.createTextNode(m[3]));
      } else {
        frag.appendChild(document.createTextNode(tok));
      }
    });
    return frag;
  }
  function firstWordsLine(line) {
    // Show the first two words (most creed lines start with "I"), or one word on very short lines.
    var words = line.split(' ');
    var n = words.length > 3 ? 2 : 1;
    var sp = words.length > 1 ? words.slice(0, n).join(' ').length : -1;
    var b = el('button', 'hideline');
    b.type = 'button';
    var first = sp < 0 ? line : line.slice(0, sp);
    b.appendChild(el('strong', null, first));
    var rest = el('span', 'rest', sp < 0 ? '' : line.slice(sp));
    b.appendChild(rest);
    b.setAttribute('aria-label', first + '... tap to reveal the line');
    b.addEventListener('click', function () { b.classList.add('shown'); b.removeAttribute('aria-label'); });
    return b;
  }

  function render() {
    var c = CREEDS.filter(function (x) { return x.id === state.id; })[0];
    document.querySelectorAll('[data-text]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-text') === state.id ? 'true' : 'false');
    });
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.mode ? 'true' : 'false');
    });
    $('cr-title').textContent = c.name;
    $('cr-sub').textContent = c.subtitle || '';
    $('cr-sub').hidden = !c.subtitle;
    $('cr-note').textContent = c.note || '';
    $('cr-note').hidden = !c.note;
    $('cr-src').textContent = c.source.label;
    $('cr-src').href = c.source.href;
    $('cr-tools').hidden = state.mode === 'read';
    $('cr-newblanks').hidden = state.mode !== 'blanks';
    $('cr-tip').textContent = state.mode === 'first' ? 'Say each line out loud, then tap it to check yourself.' : 'Say it out loud. Tap a blank to check yourself.';
    var r = rng(state.seed * 7919 + state.id.length);
    var body = $('cr-body');
    body.innerHTML = '';
    body.className = 'creed-text mode-' + state.mode;
    c.sections.forEach(function (s) {
      var lines = s.lines || (c.sections[s.repeat] && c.sections[s.repeat].lines) || [];
      var sec = el('section', 'creed-sec');
      if (s.label) sec.appendChild(el('h3', null, s.label));
      var ol = el('div', 'creed-lines');
      lines.forEach(function (line) {
        var p = el('p', 'creed-line');
        if (state.mode === 'blanks') p.appendChild(blankLine(line, r));
        else if (state.mode === 'first') p.appendChild(firstWordsLine(line));
        else p.textContent = line;
        ol.appendChild(p);
      });
      sec.appendChild(ol);
      body.appendChild(sec);
    });
  }

  document.querySelectorAll('[data-text]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.id = b.getAttribute('data-text');
      history.replaceState(null, '', '#text=' + state.id);
      render();
    });
  });
  document.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () { state.mode = b.getAttribute('data-mode'); render(); });
  });
  $('cr-reveal').addEventListener('click', function () {
    document.querySelectorAll('#cr-body .blank, #cr-body .hideline').forEach(function (b) { b.classList.add('shown'); });
  });
  $('cr-hide').addEventListener('click', render);
  $('cr-newblanks').addEventListener('click', function () { state.seed++; render(); });
  render();
})();
