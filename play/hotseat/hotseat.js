// Hot Seat: five timed board questions a day. Progress is saved in this browser only.
(function () {
  'use strict';
  var BANK = window.HOTSEAT_BANK, SCHEDULE = window.HOTSEAT_SCHEDULE || {};
  var KEY = 'ssgseale.hotseat.v1', SECONDS = 30;
  var byId = {};
  BANK.forEach(function (q) { byId[q.id] = q; });

  function todayEastern() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function rng(seed) {
    var t = seed >>> 0;
    return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  }
  function fallback(iso) {
    var day = Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);
    var rand = rng(day), ids = BANK.map(function (q) { return q.id; });
    for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    return ids.slice(0, 5);
  }
  function questionsFor(iso) {
    var ids = (SCHEDULE[iso] || []).filter(function (id) { return byId[id]; });
    if (ids.length < 5) ids = fallback(iso);
    return ids.map(function (id) { return byId[id]; });
  }
  function pubLink(pub) { return 'https://www.google.com/search?q=' + encodeURIComponent('site:armypubs.army.mil "' + pub + '"'); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  var today = todayEastern();
  var qs = questionsFor(today);
  var st = load();
  if (st.date !== today) {
    var yesterday = new Date(Date.parse(today + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
    st = { date: today, idx: 0, results: [], done: false, streak: (st.date === yesterday && st.done) ? (st.streak || 0) : 0 };
    save(st);
  }

  var $ = function (id) { return document.getElementById(id); };
  var timer = null, left = SECONDS, answered = false;
  $('hs-date').textContent = new Date(today + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

  function dots() {
    var box = $('hs-dots'); box.innerHTML = '';
    qs.forEach(function (_, i) {
      var s = document.createElement('span');
      if (i < st.results.length) s.className = st.results[i] ? 'right' : 'wrong';
      else if (i === st.idx && !st.done) s.className = 'now';
      box.appendChild(s);
    });
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    left -= 1;
    $('hs-time').textContent = '0:' + (left < 10 ? '0' : '') + Math.max(left, 0);
    $('hs-timebar').style.width = (Math.max(left, 0) / SECONDS * 100) + '%';
    if (left <= 0) choose(-1);
  }
  function showQuestion() {
    dots();
    if (st.done) return finish();
    $('hs-start').hidden = true; $('hs-play').hidden = false; $('hs-end').hidden = true;
    var q = qs[st.idx];
    answered = false; left = SECONDS;
    $('hs-num').textContent = st.idx + 1;
    $('hs-q').textContent = q.q;
    $('hs-time').textContent = '0:30';
    $('hs-timebar').style.width = '100%';
    $('hs-feedback').hidden = true;
    var box = $('hs-choices'); box.innerHTML = '';
    q.choices.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'choice'; b.textContent = c;
      b.addEventListener('click', function () { choose(i); });
      box.appendChild(b);
    });
    stopTimer(); timer = setInterval(tick, 1000);
    box.firstChild.focus();
  }
  function choose(i) {
    if (answered) return;
    answered = true; stopTimer();
    var q = qs[st.idx], right = i === q.answer;
    var buttons = $('hs-choices').querySelectorAll('.choice');
    buttons.forEach(function (b, k) {
      b.disabled = true;
      if (k === q.answer) b.classList.add('correct');
      else if (k === i) b.classList.add('incorrect');
    });
    st.results.push(right); st.idx += 1;
    if (st.idx >= qs.length) { st.done = true; st.streak = (st.streak || 0) + 1; }
    save(st);
    $('hs-verdict').textContent = right ? 'Correct.' : (i === -1 ? 'Time’s up.' : 'Not quite.');
    $('hs-answer').textContent = 'Answer: ' + q.choices[q.answer];
    var src = $('hs-src'); src.textContent = q.pub + ' on Army Pubs'; src.href = pubLink(q.pub);
    $('hs-next').textContent = st.done ? 'See your score' : 'Next question';
    $('hs-feedback').hidden = false;
    dots();
    $('hs-next').focus();
  }
  function finish() {
    stopTimer();
    $('hs-start').hidden = true; $('hs-play').hidden = true; $('hs-end').hidden = false;
    var score = st.results.filter(Boolean).length;
    $('hs-score').textContent = score + ' of 5';
    $('hs-summary').textContent = 'Streak: ' + st.streak + (st.streak === 1 ? ' day' : ' days') + '. Today’s questions join the Board prep flashcards, so you can keep studying them.';
  }

  $('hs-begin').addEventListener('click', showQuestion);
  $('hs-next').addEventListener('click', showQuestion);
  $('hs-share').addEventListener('click', function () {
    var marks = st.results.map(function (r) { return r ? '✅' : '❌'; }).join('');
    var text = 'Hot Seat ' + $('hs-date').textContent + ': ' + st.results.filter(Boolean).length + '/5 ' + marks + '\n' + location.origin + '/play/hotseat/';
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { $('hs-share').textContent = 'Copied'; });
  });

  dots();
  if (st.done) finish();
  else if (st.idx > 0) { $('hs-begin').textContent = 'Keep going'; }
})();
