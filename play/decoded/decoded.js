// Decoded: a daily cryptogram. Every letter of a famous quote is swapped for
// another letter. Progress is saved in this browser only.
(function () {
  'use strict';
  var BANK = window.DECODED_BANK, SCHEDULE = window.DECODED_SCHEDULE || {};
  var KEY = 'ssgseale.decoded.v1', MAX_HINTS = 3;
  var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var $ = function (id) { return document.getElementById(id); };
  var byId = {}; BANK.forEach(function (q) { byId[q.id] = q; });

  function todayEastern() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function rng(seed) {
    var t = seed >>> 0;
    return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  }
  var today = todayEastern();
  var dayNum = Math.round(Date.parse(today + 'T00:00:00Z') / 86400000);
  var quote = byId[SCHEDULE[today]] || BANK[Math.floor(rng(dayNum)() * BANK.length)];
  var text = quote.q.toUpperCase();

  // Today's code: no letter maps to itself.
  var rand = rng(dayNum * 31 + 7), key;
  do {
    key = A.split('');
    for (var i = key.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = key[i]; key[i] = key[j]; key[j] = t; }
  } while (key.some(function (c, n) { return c === A[n]; }));
  var enc = {}, dec = {};
  A.split('').forEach(function (p, n) { enc[p] = key[n]; dec[key[n]] = p; });
  var order = [];
  text.split('').forEach(function (ch) { if (enc[ch] && order.indexOf(enc[ch]) < 0) order.push(enc[ch]); });

  // Saved state
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var st = load();
  if (st.date !== today) {
    var yesterday = new Date(Date.parse(today + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
    st = { date: today, g: {}, locked: {}, hints: 0, checks: 0, start: Date.now(), done: false, secs: 0,
      streak: (st.date === yesterday && st.done) ? (st.streak || 0) : 0 };
    save();
  }
  var sel = order.filter(function (c) { return !st.locked[c]; })[0] || order[0];
  var wrongShown = {};

  $('dc-date').textContent = new Date(today + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

  // ---------- Board ----------
  var cells = {};
  function buildBoard() {
    var board = $('dc-board');
    board.innerHTML = '';
    text.split(' ').forEach(function (word) {
      var w = document.createElement('span');
      w.className = 'dc-word';
      word.split('').forEach(function (ch) {
        if (!enc[ch]) { var p = document.createElement('span'); p.className = 'dc-punct'; p.textContent = ch; w.appendChild(p); return; }
        var c = enc[ch];
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dc-cell';
        b.innerHTML = '<span class="g"></span><span class="c"></span>';
        b.querySelector('.c').textContent = c;
        b.addEventListener('click', function () { select(c); });
        (cells[c] = cells[c] || []).push(b);
        w.appendChild(b);
      });
      board.appendChild(w);
    });
  }
  function render() {
    var used = {};
    Object.keys(st.g).forEach(function (c) { used[st.g[c]] = true; });
    Object.keys(cells).forEach(function (c) {
      cells[c].forEach(function (b) {
        b.querySelector('.g').textContent = st.g[c] || '';
        b.classList.toggle('sel', c === sel && !st.done);
        b.classList.toggle('locked', !!st.locked[c]);
        b.classList.toggle('wrong', !!wrongShown[c] && st.g[c] && st.g[c] !== dec[c]);
        b.setAttribute('aria-label', 'Code letter ' + c + (st.g[c] ? ', your guess ' + st.g[c] : ', empty') + (st.locked[c] ? ', revealed' : ''));
      });
    });
    document.querySelectorAll('#dc-keys button[data-k]').forEach(function (k) {
      k.classList.toggle('used', !!used[k.getAttribute('data-k')]);
    });
    $('dc-hint').textContent = 'Hint (' + (MAX_HINTS - st.hints) + ' left)';
    $('dc-hint').disabled = st.hints >= MAX_HINTS || st.done;
    var filled = order.filter(function (c) { return st.g[c]; }).length;
    $('dc-count').textContent = filled + ' of ' + order.length + ' letters filled';
  }
  function select(c) { if (st.done) return; sel = c; render(); }
  function nextOpen(from) {
    var start = order.indexOf(from);
    for (var k = 1; k <= order.length; k++) {
      var c = order[(start + k) % order.length];
      if (!st.g[c] && !st.locked[c]) return c;
    }
    return from;
  }
  function move(step) {
    var n = order.indexOf(sel);
    for (var k = 1; k <= order.length; k++) {
      var c = order[(n + step * k + order.length * k) % order.length];
      if (!st.locked[c]) { sel = c; break; }
    }
    render();
  }
  function type(letter) {
    if (st.done || st.locked[sel]) return;
    Object.keys(st.g).forEach(function (c) { if (st.g[c] === letter && !st.locked[c]) delete st.g[c]; });
    st.g[sel] = letter;
    delete wrongShown[sel];
    $('dc-msg').textContent = '';
    save();
    if (!checkWin()) { sel = nextOpen(sel); render(); }
  }
  function erase() {
    if (st.done || st.locked[sel]) return;
    delete st.g[sel]; save(); render();
  }
  function hint() {
    if (st.hints >= MAX_HINTS || st.done) return;
    var c = (!st.locked[sel] && st.g[sel] !== dec[sel]) ? sel
      : order.filter(function (x) { return !st.locked[x] && st.g[x] !== dec[x]; })[0];
    if (!c) return;
    Object.keys(st.g).forEach(function (x) { if (st.g[x] === dec[c] && x !== c) delete st.g[x]; });
    st.g[c] = dec[c]; st.locked[c] = true; st.hints++;
    save();
    if (!checkWin()) { sel = nextOpen(c); render(); }
  }
  function check() {
    if (st.done) return;
    st.checks++;
    var wrong = 0;
    order.forEach(function (c) { if (st.g[c] && st.g[c] !== dec[c]) { wrongShown[c] = true; wrong++; } });
    save();
    $('dc-msg').textContent = wrong ? wrong + (wrong === 1 ? ' letter is' : ' letters are') + ' wrong. They are marked in red.' : 'Everything so far is right. Keep going.';
    render();
  }
  function checkWin() {
    var full = order.every(function (c) { return st.g[c]; });
    if (!full) return false;
    var right = order.every(function (c) { return st.g[c] === dec[c]; });
    if (!right) { $('dc-msg').textContent = 'Every letter is filled, but something is off. Try Check.'; render(); return true; }
    st.done = true;
    st.secs = Math.round((Date.now() - st.start) / 1000);
    st.streak = (st.streak || 0) + 1;
    save();
    finish();
    return true;
  }
  function fmt(s) { var m = Math.floor(s / 60); return m + ':' + ('0' + (s % 60)).slice(-2); }
  function finish() {
    render();
    $('dc-play').hidden = true;
    $('dc-end').hidden = false;
    $('dc-quote').textContent = '“' + quote.q + '”';
    $('dc-author').textContent = '— ' + quote.a;
    var bits = ['Solved in ' + fmt(st.secs)];
    bits.push(st.hints ? st.hints + (st.hints === 1 ? ' hint' : ' hints') : 'no hints');
    if (st.streak > 1) bits.push(st.streak + ' day streak');
    $('dc-stats').textContent = bits.join(' · ');
  }

  // ---------- Keyboard ----------
  var kb = $('dc-keys');
  ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach(function (row, r) {
    var d = document.createElement('div');
    d.className = 'dc-krow';
    row.split('').forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = k; b.setAttribute('data-k', k);
      b.addEventListener('click', function () { type(k); });
      d.appendChild(b);
    });
    if (r === 2) {
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'wide'; del.textContent = 'Delete'; del.setAttribute('aria-label', 'Delete letter');
      del.addEventListener('click', erase);
      d.appendChild(del);
    }
    kb.appendChild(d);
  });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || st.done) return;
    var k = e.key;
    if (/^[a-zA-Z]$/.test(k)) { e.preventDefault(); type(k.toUpperCase()); }
    else if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); erase(); }
    else if (k === 'ArrowRight') { e.preventDefault(); move(1); }
    else if (k === 'ArrowLeft') { e.preventDefault(); move(-1); }
  });
  $('dc-hint').addEventListener('click', hint);
  $('dc-check').addEventListener('click', check);
  $('dc-share').addEventListener('click', function () {
    var text = 'Decoded ' + $('dc-date').textContent + ' 🔓 ' + $('dc-stats').textContent + '\nssgseale.com/play/decoded';
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { $('dc-share').textContent = 'Copied'; });
  });

  buildBoard();
  if (st.done) finish(); else render();
})();
