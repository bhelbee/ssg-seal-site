// Bridge: daily word puzzle. No accounts; progress and streaks live in this browser only.
(function () {
  'use strict';

  var BANK = window.BRIDGES;
  var KEY = 'ssgseale.bridge.v1';

  // Today's date in US Eastern time, so everyone gets the same puzzle at the same time.
  function todayEastern() {
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    return parts; // YYYY-MM-DD
  }
  function dayNumber(iso) {
    return Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);
  }

  // Small seeded random generator so the daily pick is the same for everyone.
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Each tier is shuffled once per cycle; days walk through it so repeats are rare.
  function pickFrom(list, day, count, salt) {
    var perCycle = Math.floor(list.length / count);
    var cycle = Math.floor(day / perCycle);
    var slot = day % perCycle;
    var order = list.map(function (_, i) { return i; });
    var rand = rng(cycle * 7919 + salt);
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    return order.slice(slot * count, slot * count + count).map(function (i) { return list[i]; });
  }
  function puzzlesFor(iso) {
    // Hand-picked puzzles for this date win; otherwise draw from the bank.
    var planned = window.BRIDGE_SCHEDULE && window.BRIDGE_SCHEDULE[iso];
    if (planned && planned.length === 5) return planned;
    var d = dayNumber(iso);
    return pickFrom(BANK[1], d, 2, 1).concat(pickFrom(BANK[2], d, 2, 2), pickFrom(BANK[3], d, 1, 3));
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode: play without saving */ }
  }

  var today = todayEastern();
  var puzzles = puzzlesFor(today);
  var store = load();
  if (store.date !== today) {
    var yesterday = new Date(Date.parse(today + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
    var keepStreak = store.date === yesterday && store.done;
    store = { date: today, idx: 0, shown: 0, hints: 0, done: false, streak: keepStreak ? (store.streak || 0) : 0 };
    save(store);
  }

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    date: $('bridge-date'), dots: $('dots'), progress: $('progress'), playing: $('playing'), finished: $('finished'),
    num: $('num'), left: $('left'), right: $('right'), slot: $('slot'), msg: $('msg'), len: $('len'),
    form: $('guess-form'), input: $('guess'), hint: $('hint'), summary: $('summary'), share: $('share'), list: $('solved-list')
  };
  els.date.textContent = new Date(today + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

  function render() {
    var idx = store.idx;
    els.dots.innerHTML = '';
    puzzles.forEach(function (_, i) {
      var s = document.createElement('span');
      if (i < idx) s.className = 'done'; else if (i === idx && !store.done) s.className = 'now';
      els.dots.appendChild(s);
    });
    els.progress.textContent = idx + ' of 5 solved';

    els.list.innerHTML = '';
    puzzles.slice(0, idx).forEach(function (p) {
      var li = document.createElement('li');
      li.append(p[0] + ' → ');
      var b = document.createElement('b'); b.textContent = p[1]; li.appendChild(b);
      li.append(' → ' + p[2]);
      els.list.appendChild(li);
    });

    if (store.done) {
      els.playing.hidden = true;
      els.finished.hidden = false;
      els.summary.textContent = 'You used ' + store.hints + (store.hints === 1 ? ' hint' : ' hints') + '. Streak: ' + store.streak + (store.streak === 1 ? ' day' : ' days') + '. New bridges tomorrow.';
      return;
    }
    var p = puzzles[idx];
    var ans = p[1];
    els.num.textContent = idx + 1;
    els.left.textContent = p[0];
    els.right.textContent = p[2];
    els.len.textContent = ans.length;
    els.input.maxLength = ans.length;
    var slot = '';
    for (var i = 0; i < ans.length; i++) slot += (i < store.shown ? ans[i] : '_') + (i < ans.length - 1 ? ' ' : '');
    els.slot.textContent = slot;
    els.hint.disabled = store.shown >= ans.length - 1;
  }

  els.form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (store.done) return;
    var guess = els.input.value.trim().toUpperCase();
    var ans = puzzles[store.idx][1];
    if (!guess) return;
    if (guess === ans) {
      store.idx += 1;
      store.shown = 0;
      els.msg.textContent = 'Nice. ' + puzzles[store.idx - 1][0] + ans + ' and ' + ans + puzzles[store.idx - 1][2] + '.';
      if (store.idx >= puzzles.length) { store.done = true; store.streak = (store.streak || 0) + 1; }
      els.input.value = '';
      save(store);
      render();
      if (!store.done) els.input.focus();
    } else {
      els.msg.textContent = guess.length !== ans.length ? 'That word needs ' + ans.length + ' letters.' : 'Not quite. Try again or take a hint.';
      els.form.classList.remove('shake'); void els.form.offsetWidth; els.form.classList.add('shake');
    }
  });

  els.hint.addEventListener('click', function () {
    var ans = puzzles[store.idx][1];
    if (store.shown < ans.length - 1) {
      store.shown += 1; store.hints += 1; save(store);
      els.msg.textContent = '';
      render();
    }
  });

  els.share.addEventListener('click', function () {
    var text = 'Bridge ' + els.date.textContent + ': 5/5 with ' + store.hints + (store.hints === 1 ? ' hint' : ' hints') + '\n' + location.origin + '/play/bridge/';
    function done() { els.share.textContent = 'Copied'; }
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
  });

  render();
})();
