// Board study: flashcards by topic (self-graded, saved on this device), a quick
// multiple-choice quiz, and a reg library. Sources link to Army Pubs.
(function () {
  'use strict';
  var TOPICS = window.BOARD_TOPICS, CARDS = window.BOARD_CARDS.slice();
  var STORE = 'ssgseale.board.v1';
  var $ = function (id) { return document.getElementById(id); };
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

  // Add questions from past Hot Seats (and today's, once it's been played).
  (function addHotSeat() {
    var bank = window.HOTSEAT_BANK || [], sched = window.HOTSEAT_SCHEDULE || {};
    var playedToday = false;
    try { var hs = JSON.parse(localStorage.getItem('ssgseale.hotseat.v1')) || {}; playedToday = hs.date === today && hs.done; } catch (e) {}
    var byId = {}; bank.forEach(function (q) { byId[q.id] = q; });
    var seen = {}; CARDS.forEach(function (c) { seen[c.q] = true; });
    Object.keys(sched).sort().forEach(function (d) {
      if (d > today || (d === today && !playedToday)) return;
      sched[d].forEach(function (id) {
        var q = byId[id];
        if (!q || seen[q.q]) return;
        seen[q.q] = true;
        CARDS.push({ t: q.t, q: q.q, a: q.choices[q.answer], pub: q.pub, choices: q.choices, answer: q.answer });
      });
    });
  })();

  // ---------- Saved progress ----------
  var save = { m: {}, last: '', streak: 0 };
  try { var s = JSON.parse(localStorage.getItem(STORE)); if (s && s.m) save = s; } catch (e) {}
  function key(c) { return c.q; }
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(save)); } catch (e) {} }
  function dayBefore(d) { var t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - 1); return t.toISOString().slice(0, 10); }
  function studied() {
    if (save.last !== today) { save.streak = save.last === dayBefore(today) ? (save.streak || 0) + 1 : 1; save.last = today; }
  }
  function mark(c, ok) {
    if (ok) save.m[key(c)] = 1; else delete save.m[key(c)];
    studied(); persist(); refresh();
  }
  function cardsFor(topic) { return CARDS.filter(function (c) { return topic === 'all' || c.t === topic; }); }
  function masteredIn(list) { return list.filter(function (c) { return save.m[key(c)]; }).length; }
  function topicOf(id) { return TOPICS.filter(function (t) { return t.id === id; })[0] || { name: '', abbr: '' }; }
  function pubLink(pub) {
    if (pub === 'MCM') return 'https://www.google.com/search?q=' + encodeURIComponent('Manual for Courts-Martial current edition site:jsc.defense.gov');
    return 'https://www.google.com/search?q=' + encodeURIComponent('site:armypubs.army.mil "' + pub + '"');
  }
  function pubLabel(pub) { return pub === 'MCM' ? 'Look up the Manual for Courts-Martial' : 'Look up ' + pub + ' on Army Pubs'; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // ---------- Stats and topic list ----------
  var state = { topic: 'all', deck: [], i: 0, firstTry: 0, seen: 0, flipped: false, tab: 'cards' };
  var topicBtns = {};
  function refresh() {
    var streak = (save.last === today || save.last === dayBefore(today)) ? save.streak : 0;
    $('st-mastered').textContent = masteredIn(CARDS);
    $('st-deck').textContent = CARDS.length;
    $('st-streak').textContent = streak;
    Object.keys(topicBtns).forEach(function (id) {
      var list = cardsFor(id), pct = list.length ? Math.round(masteredIn(list) / list.length * 100) : 0;
      var b = topicBtns[id];
      b.querySelector('.count').textContent = masteredIn(list) + '/' + list.length;
      b.querySelector('.meter span').style.width = pct + '%';
      b.setAttribute('aria-pressed', id === state.topic ? 'true' : 'false');
    });
  }
  var list = $('study-topics');
  [{ id: 'all', name: 'All topics', abbr: 'ALL' }].concat(TOPICS).forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'topic-btn';
    b.innerHTML = '<span class="abbr"></span><span class="info"><span class="row"><span class="name"></span><span class="count"></span></span><span class="meter"><span></span></span></span>';
    b.querySelector('.abbr').textContent = t.abbr;
    b.querySelector('.name').textContent = t.name;
    b.addEventListener('click', function () { state.topic = t.id; startCards(cardsFor(t.id)); refresh(); });
    topicBtns[t.id] = b;
    list.appendChild(b);
  });

  // ---------- Flashcards ----------
  function startCards(cards) {
    state.deck = shuffle(cards); state.i = 0; state.firstTry = 0; state.seen = 0; state.flipped = false;
    state.deck.forEach(function (c) { c._again = 0; });
    renderCard();
  }
  function renderCard() {
    var done = state.i >= state.deck.length;
    $('fc-stage').hidden = done;
    $('fc-done').hidden = !done;
    var name = state.topic === 'all' ? 'All topics' : topicOf(state.topic).name;
    if (done) {
      $('fc-score').textContent = state.seen ? 'You worked through ' + state.seen + ' cards and got ' + state.firstTry + ' on the first try.' : 'No cards here yet.';
      var left = cardsFor(state.topic).filter(function (c) { return !save.m[key(c)]; }).length;
      $('fc-unmastered').hidden = left === 0;
      $('fc-unmastered').textContent = 'Study the ' + left + ' not mastered yet';
      $('fc-bar').style.width = '100%';
      $('fc-progress').textContent = name + ' · deck complete';
      return;
    }
    var c = state.deck[state.i], f = state.flipped;
    $('fc-progress').textContent = 'Card ' + (state.i + 1) + ' of ' + state.deck.length + ' · ' + name;
    $('fc-bar').style.width = (state.i / state.deck.length * 100) + '%';
    var card = $('fc');
    card.classList.toggle('flipped', f);
    card.setAttribute('aria-label', f ? 'Answer. Tap to see the question again.' : 'Question. Tap to see the answer.');
    $('fc-side').textContent = f ? 'Answer' : 'Question';
    $('fc-topic').textContent = topicOf(c.t).name;
    $('fc-pub').textContent = c.pub;
    $('fc-text').textContent = f ? c.a : c.q;
    $('fc-hint').textContent = f ? 'Did you get it? Grade yourself below.' : 'Say your answer out loud, then tap to flip.';
    $('fc-src').href = pubLink(c.pub);
    $('fc-src').textContent = pubLabel(c.pub);
    $('fc-src-row').hidden = !f;
    $('fc-show').hidden = f;
    $('fc-grade').hidden = !f;
  }
  function flip() { if (state.i < state.deck.length) { state.flipped = !state.flipped; renderCard(); } }
  function grade(ok) {
    if (!state.flipped || state.i >= state.deck.length) return;
    var c = state.deck[state.i];
    if (!c._again) state.seen++;
    if (ok && !c._again) state.firstTry++;
    if (!ok && c._again < 2) { c._again++; state.deck.splice(Math.min(state.i + 4, state.deck.length), 0, c); }
    mark(c, ok);
    state.i++; state.flipped = false; renderCard();
    $(state.i < state.deck.length ? 'fc' : 'fc-restart').focus();
  }
  $('fc').addEventListener('click', flip);
  $('fc-show').addEventListener('click', function () { flip(); $('fc-got').focus(); });
  $('fc-got').addEventListener('click', function () { grade(true); });
  $('fc-again').addEventListener('click', function () { grade(false); });
  $('fc-restart').addEventListener('click', function () { startCards(cardsFor(state.topic)); });
  $('fc-unmastered').addEventListener('click', function () { startCards(cardsFor(state.topic).filter(function (c) { return !save.m[key(c)]; })); });
  document.addEventListener('keydown', function (e) {
    if (state.tab !== 'cards' || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === ' ' && tag !== 'button' && tag !== 'a') { e.preventDefault(); flip(); }
    else if (e.key === '1') grade(false);
    else if (e.key === '2') grade(true);
  });

  // ---------- Quick quiz ----------
  var quiz = { qs: [], i: 0, score: 0 };
  var sel = $('quiz-topic');
  TOPICS.forEach(function (t) { var o = document.createElement('option'); o.value = t.id; o.textContent = t.name; sel.appendChild(o); });
  function choicesFor(c) {
    if (c.choices) return { list: c.choices.slice(), answer: c.answer };
    // Prefer wrong answers from the same topic that look like the right one (similar length, same "Article"/"DA Form" style).
    function score(a) {
      var sameStart = a.split(' ')[0] === c.a.split(' ')[0] ? 0 : 0.5;
      return Math.abs(Math.log((a.length + 5) / (c.a.length + 5))) + sameStart + Math.random() * 0.35;
    }
    var pool = cardsFor(c.t).filter(function (o) { return o.a !== c.a; }).map(function (o) { return o.a; });
    if (pool.length < 3) pool = pool.concat(CARDS.filter(function (o) { return o.t !== c.t; }).map(function (o) { return o.a; }));
    pool = pool.map(function (a) { return { a: a, s: score(a) }; }).sort(function (x, y) { return x.s - y.s; }).map(function (x) { return x.a; });
    var list = shuffle([c.a].concat(pool.slice(0, 3)));
    return { list: list, answer: list.indexOf(c.a) };
  }
  function startQuiz() {
    quiz.qs = shuffle(cardsFor(sel.value)).slice(0, 10).map(function (c) { return { c: c, ch: choicesFor(c) }; });
    quiz.i = 0; quiz.score = 0;
    $('quiz-intro').hidden = true; $('quiz-end').hidden = true; $('quiz-play').hidden = false;
    renderQ();
  }
  function renderQ() {
    var item = quiz.qs[quiz.i];
    $('quiz-num').textContent = 'Question ' + (quiz.i + 1) + ' of ' + quiz.qs.length + ' · ' + topicOf(item.c.t).name;
    $('quiz-bar').style.width = (quiz.i / quiz.qs.length * 100) + '%';
    $('quiz-q').textContent = item.c.q;
    var box = $('quiz-choices'); box.innerHTML = '';
    item.ch.list.forEach(function (text, n) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'choice';
      b.innerHTML = '<span class="letter"></span><span class="txt"></span>';
      b.querySelector('.letter').textContent = 'ABCD'.charAt(n);
      b.querySelector('.txt').textContent = text;
      b.addEventListener('click', function () { answer(n); });
      box.appendChild(b);
    });
    $('quiz-feedback').hidden = true;
  }
  function answer(n) {
    var item = quiz.qs[quiz.i], ok = n === item.ch.answer;
    var btns = $('quiz-choices').querySelectorAll('button');
    btns.forEach(function (b, k) {
      b.disabled = true;
      if (k === item.ch.answer) b.classList.add('correct');
      else if (k === n) b.classList.add('incorrect');
    });
    if (ok) quiz.score++;
    mark(item.c, ok);
    $('quiz-verdict').textContent = ok ? 'Correct.' : 'Not quite.';
    $('quiz-verdict').className = ok ? 'good' : 'bad';
    $('quiz-src').href = pubLink(item.c.pub);
    $('quiz-src').textContent = pubLabel(item.c.pub);
    $('quiz-next').textContent = quiz.i + 1 < quiz.qs.length ? 'Next question' : 'See score';
    $('quiz-feedback').hidden = false;
    $('quiz-next').focus();
  }
  $('quiz-start').addEventListener('click', startQuiz);
  $('quiz-again').addEventListener('click', startQuiz);
  $('quiz-next').addEventListener('click', function () {
    quiz.i++;
    if (quiz.i < quiz.qs.length) { renderQ(); $('quiz-choices').querySelector('button').focus(); return; }
    $('quiz-play').hidden = true; $('quiz-end').hidden = false;
    $('quiz-score').textContent = quiz.score + ' of ' + quiz.qs.length;
    $('quiz-msg').textContent = quiz.score === quiz.qs.length ? 'Perfect. The board would be impressed.' : quiz.score >= quiz.qs.length * 0.7 ? 'Solid. Flip through the ones you missed in Flashcards.' : 'Keep at it. Flashcards will bring back the ones you missed.';
  });

  // ---------- Tabs (Flashcards, Quick quiz, Reg library) ----------
  function showTab(tab) {
    if (['cards', 'quiz', 'library'].indexOf(tab) < 0) tab = 'cards';
    state.tab = tab;
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== tab; });
    document.querySelectorAll('.mode-tabs [data-tab]').forEach(function (a) {
      if (a.getAttribute('data-tab') === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  document.querySelectorAll('.mode-tabs [data-tab]').forEach(function (a) {
    if (['cards', 'quiz', 'library'].indexOf(a.getAttribute('data-tab')) < 0) return; // real page links (Creeds)
    a.addEventListener('click', function (e) {
      e.preventDefault();
      history.replaceState(null, '', '#' + a.getAttribute('data-tab'));
      showTab(a.getAttribute('data-tab'));
    });
  });
  window.addEventListener('hashchange', function () { showTab(location.hash.slice(1)); });

  showTab(location.hash.slice(1));
  startCards(cardsFor('all'));
  refresh();
})();
