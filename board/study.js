// Board study tool: flashcards by topic, self-graded, with sources on Army Pubs.
(function () {
  'use strict';
  var TOPICS = window.BOARD_TOPICS, CARDS = window.BOARD_CARDS.slice();

  // Add questions from past Hot Seats (and today's, once it's been played).
  (function addHotSeat() {
    var bank = window.HOTSEAT_BANK || [], sched = window.HOTSEAT_SCHEDULE || {};
    var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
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
        CARDS.push({ t: q.t, q: q.q, a: q.choices[q.answer], pub: q.pub, hotseat: true });
      });
    });
  })();
  var $ = function (id) { return document.getElementById(id); };
  var state = { topic: 'all', deck: [], i: 0, got: 0, missed: [], shown: false };

  function pubLink(pub) {
    return 'https://www.google.com/search?q=' + encodeURIComponent('site:armypubs.army.mil "' + pub + '"');
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function start(cards) {
    state.deck = shuffle(cards); state.i = 0; state.got = 0; state.missed = []; state.shown = false;
    render();
  }
  function cardsFor(topic) {
    return CARDS.filter(function (c) { return topic === 'all' || c.t === topic; });
  }

  // Topic chips
  var chips = $('study-topics');
  [{ id: 'all', name: 'All topics' }].concat(TOPICS).forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = t.name + ' (' + cardsFor(t.id).length + ')';
    b.setAttribute('aria-pressed', t.id === state.topic ? 'true' : 'false');
    b.addEventListener('click', function () {
      state.topic = t.id;
      chips.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      start(cardsFor(t.id));
    });
    chips.appendChild(b);
  });

  function render() {
    var done = state.i >= state.deck.length;
    $('study-card').hidden = done;
    $('study-done').hidden = !done;
    $('study-progress').textContent = done ? '' : 'Card ' + (state.i + 1) + ' of ' + state.deck.length + ' · ' + state.got + ' got it';
    $('study-bar').style.width = (state.deck.length ? (state.i / state.deck.length) * 100 : 0) + '%';
    if (done) {
      $('study-score').textContent = 'You got ' + state.got + ' of ' + state.deck.length + '.';
      $('study-missed').hidden = state.missed.length === 0;
      $('study-missed').textContent = 'Review the ' + state.missed.length + ' you missed';
      return;
    }
    var c = state.deck[state.i];
    var topic = TOPICS.filter(function (t) { return t.id === c.t; })[0];
    $('study-topic').textContent = topic ? topic.name : '';
    $('study-q').textContent = c.q;
    $('study-a').textContent = c.a;
    var src = $('study-src');
    src.textContent = c.pub + ' on Army Pubs';
    src.href = pubLink(c.pub);
    $('study-answer').hidden = !state.shown;
    $('study-reveal').hidden = state.shown;
    $('study-grade').hidden = !state.shown;
  }

  $('study-reveal').addEventListener('click', function () { state.shown = true; render(); $('study-got').focus(); });
  $('study-got').addEventListener('click', function () { state.got++; state.i++; state.shown = false; render(); $('study-reveal').focus(); });
  $('study-again').addEventListener('click', function () { state.missed.push(state.deck[state.i]); state.i++; state.shown = false; render(); $('study-reveal').focus(); });
  $('study-restart').addEventListener('click', function () { start(cardsFor(state.topic)); });
  $('study-missed').addEventListener('click', function () { start(state.missed); });

  start(cardsFor('all'));
})();
