/* The lesson player. It shows the slides of videos/data/*.json, and the reader's own device speaks each line (Web Speech).
   A device without a voice gets the same lesson with timed captions. site.js calls playLesson(box, tools). */
window.playLesson = function (box, tools) {
  'use strict';
  var S = window.speechSynthesis, U = window.SpeechSynthesisUtterance, can = !!(S && U);
  var data, topic = 0, line = 0, playing = false, silent = !can, turn = 0, timer, held, lock, shown = null, voices = [];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (s) { return s.split(/(`[^`]*`)/).map(function (p) { return p.length > 1 && p[0] === '`' ? (p === '`*`' ? '*' : '<code>' + esc(p.slice(1, -1)) + '</code>') : esc(p); }).join(''); };
  var item = function (s) { var m = s.match(/^([^:`]{1,60}): (.+)/); return m ? '<strong>' + fmt(m[1]) + ':</strong> ' + fmt(m[2]) : fmt(s); };
  var KIND = { '=': ['def', ''], '~': ['box', 'Picture it'], 'x': ['box', 'Example'], '!': ['box', 'Common mistake'], '*': ['', 'Main points'], '+': ['', 'Advantages'], '-': ['', 'Limits'], '>': ['', 'Where it helps'], 'w': ['', ''] };

  box.innerHTML = '<div class="top"><span class="where"></span><span class="count"></span></div><div class="stage" tabindex="0" aria-label="Slide"></div><p class="cap"></p><span class="line"><i></i></span>' +
    '<div class="ctl"><button type="button" class="play" disabled>Play</button><button type="button" class="back">Back</button><button type="button" class="next">Next</button><button type="button" class="big" aria-pressed="false">Full screen</button>' +
    '<label>Topic <select class="pickt"></select></label><label>Voice <select class="pickv"></select></label><label>Speed <select class="picks"><option value="0.75">Slow</option><option value="0.9">Normal</option><option value="1.1">Fast</option><option value="1.3">Faster</option></select></label></div><p class="note" role="status"></p>';
  var q = function (c) { return box.querySelector(c); }, stage = q('.stage'), cap = q('.cap'), note = q('.note'), playB = q('.play');
  var rate = function () { return +q('.picks').value || .9; };
  q('.picks').value = tools.load('rate', '0.9'); if (!q('.picks').value) q('.picks').value = '0.9';

  /* ---- Voices ---- */
  function rank(v) { return (/en.IN/i.test(v.lang) ? 0 : /en.GB/i.test(v.lang) ? 2 : /en.US/i.test(v.lang) ? 4 : 6) + (/natural|neural|enhanced|premium|online|google/i.test(v.name) ? 0 : 1); }
  function listVoices() {
    voices = can ? S.getVoices().filter(function (v) { return /^en/i.test(v.lang); }).sort(function (a, b) { return rank(a) - rank(b); }) : [];
    var mine = tools.load('voice', ''), sel = q('.pickv');
    sel.innerHTML = voices.map(function (v) { return '<option value="' + esc(v.voiceURI) + '">' + esc(v.name) + (/en.IN/i.test(v.lang) ? ' (Indian English)' : /[a-z]{2}.[A-Z]{2}/.test(v.lang) && !/english/i.test(v.name) ? ' (' + esc(v.lang) + ')' : '') + '</option>'; }).join('') +
      '<option value="none">' + (voices.length ? 'No voice, captions only' : can ? 'Voice of this device' : 'No voice here, captions only') + '</option>';
    if ([].some.call(sel.options, function (o) { return o.value === mine; })) sel.value = mine;
    silent = !can || (voices.length > 0 && sel.value === 'none');
  }
  listVoices(); if (can) S.addEventListener ? S.addEventListener('voiceschanged', listVoices) : S.onvoiceschanged = listVoices;

  /* ---- Slides ---- */
  var segs = function () { return data.topics[topic].segs; };
  function first(s) { return s.hs !== undefined && s.hs !== null ? s.hs : s.seg !== undefined ? s.seg : s.blocks[0].items[0].seg; }
  function slideAt(n) { var l = data.topics[topic].slides, k = 0; l.forEach(function (s, i) { if (first(s) <= n) k = i; }); return l[k]; }
  function draw(s) {
    var h = '<h2>' + fmt(s.head) + '</h2>';
    if (s.kind === 'topic') h = '<div class="open"><p class="kick">Topic ' + (topic + 1) + '</p>' + h + '<p data-s="' + s.seg2 + '">' + fmt(s.story) + '</p></div>';
    if (s.kind === 'dia') h += '<div class="mermaid">' + esc(s.src) + '</div>';
    if (s.kind === 'pic') h += '<div class="pics">' + s.files.map(function (f) { return '<img src="assets/diagrams/' + esc(f) + '.svg" alt="' + esc(segs()[s.seg][0]) + '">'; }).join('') + '</div>';
    if (s.kind === 'card') h += s.blocks.map(function (b) {
      var k = KIND[b.k], list = b.items.length > 1 || '*+->'.indexOf(b.k) >= 0;
      return '<div class="bl ' + k[0] + '" data-s="' + b.items[0].seg + '">' + (k[1] ? '<b>' + k[1] + '</b>' : '') + b.items.map(function (i) {
        return '<div class="it' + (b.k === 'w' ? ' word' : list ? ' li' : '') + '" data-s="' + i.seg + '">' + (b.k === 'w' ? '<strong>' + fmt(i.t) + '</strong><span>' + fmt(i.d) + '</span>' : list ? item(i.t) : fmt(i.t)) + '</div>';
      }).join('') + '</div>';
    }).join('');
    stage.innerHTML = h; stage.scrollTop = 0; if (s.kind === 'dia') tools.diagrams(stage, true);
  }
  function show() {
    var s = slideAt(line), now = null; if (s !== shown) { shown = s; draw(s); }
    [].forEach.call(stage.querySelectorAll('[data-s]'), function (e) { var n = +e.dataset.s; e.classList.toggle('wait', playing && n > line); if (e.classList.contains('it')) e.classList.toggle('now', n === line); if (n === line) now = e; });
    if (now) { var a = now.getBoundingClientRect(), b = stage.getBoundingClientRect(); if (a.bottom > b.bottom - 24 || a.top < b.top) stage.scrollTop += a.top - b.top - Math.max(16, Math.min(b.height * .35, b.height - a.height - 24)); }
    cap.textContent = segs()[line][0];
    q('.count').textContent = 'Topic ' + (topic + 1) + ' of ' + data.topics.length; q('.line i').style.width = (line + 1) / segs().length * 100 + '%'; q('.pickt').value = topic;
    q('.back').disabled = !topic && !line; q('.next').disabled = topic === data.topics.length - 1 && s === data.topics[topic].slides[data.topics[topic].slides.length - 1];
    var art = box.parentNode; art && [].forEach.call(art.querySelectorAll('li'), function (li) { var a = li.querySelector('a'), m = a && a.hash.match(/[?&]topic=(\d+)/); if (m) li.classList.toggle('playing', +m[1] === topic + 1); });
  }

  /* ---- Playing: one line at a time. A new turn number makes every older timer and voice event harmless. ---- */
  function hush() { turn++; clearTimeout(timer); if (can) S.cancel(); held = null; }
  function step(me, gap) { timer = setTimeout(function () {
    if (me !== turn) return;
    if (line < segs().length - 1) line++; else if (topic < data.topics.length - 1) { topic++; line = 0; } else { stop(); note.textContent = 'That is the end of this unit. Now read the pages and try the practice questions.'; return; }
    show(); say();
  }, gap * 1000); }
  function say() {
    var me = ++turn, l = segs()[line], text = l[2] || l[0], long = text.split(' ').length / 2.3 / rate() + 1.2;
    clearTimeout(timer);
    if (silent) return step(me, long + l[1]);
    var u = new U(text), v = voices.filter(function (x) { return x.voiceURI === q('.pickv').value; })[0], began = false;
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
    u.rate = rate(); held = u;      // held: some browsers drop an utterance that nothing points to
    u.onstart = function () { if (me !== turn) return; began = true; clearTimeout(timer); timer = setTimeout(function () { if (me === turn) { S.cancel(); step(++turn, 0); } }, (long * 2.5 + 8) * 1000); };
    u.onend = function () { if (me === turn) { clearTimeout(timer); step(me, l[1]); } };
    u.onerror = function (e) { if (me === turn) mute(e.error === 'not-allowed' ? 'The browser blocked the voice. Press Play again.' : ''); };
    S.speak(u); if (S.paused) S.resume();
    timer = setTimeout(function () { if (me === turn && !began && !S.speaking) mute(''); }, 5000);
  }
  function mute(why) {
    if (why) { stop(); note.textContent = why; return; }
    note.textContent = 'This device did not speak, so the lesson goes on with captions. For a voice, try another one under Voice, or open the site in Chrome, Edge or Safari.';
    hush(); silent = true; say();
  }
  function wake(on) { if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { if (playing) lock = w; else w.release(); }, function () { }); else if (lock) { lock.release(); lock = null; } }
  function stop() { playing = false; hush(); playB.textContent = 'Play'; wake(false); if (data && box.isConnected) show(); }
  function settle() { if (!box.classList.contains('full')) tools.scroll(0, box.getBoundingClientRect().top + window.pageYOffset - 62); }
  function play() { if (!data) return; note.textContent = ''; playing = true; playB.textContent = 'Pause'; show(); if (can) S.cancel(); say(); wake(true); var r = box.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight) settle(); }
  function go(t, l) { hush(); topic = t; line = l || 0; note.textContent = ''; show(); if (playing) say(); }
  function move(d) {
    var l = data.topics[topic].slides, k = l.indexOf(slideAt(line));
    if (d < 0 && line > first(l[k])) return go(topic, first(l[k]));
    k += d; if (l[k]) return go(topic, k ? first(l[k]) : 0);
    if (d < 0 && topic) { l = data.topics[topic - 1].slides; go(topic - 1, l.length > 1 ? first(l[l.length - 1]) : 0); } else if (d > 0 && topic < data.topics.length - 1) go(topic + 1);
  }
  function big(on) { box.classList.toggle('full', on); document.body.classList.toggle('cinema', on); q('.big').textContent = on ? 'Close' : 'Full screen'; q('.big').setAttribute('aria-pressed', on); if (data) show(); }

  playB.onclick = function () { playing ? stop() : play(); };
  q('.back').onclick = function () { move(-1); }; q('.next').onclick = function () { move(1); };
  q('.big').onclick = function () { big(!box.classList.contains('full')); };
  q('.pickt').onchange = function () { go(+this.value); };
  q('.picks').onchange = function () { tools.save('rate', this.value); if (playing) { hush(); say(); } };
  q('.pickv').onchange = function () { tools.save('voice', this.value); silent = !can || (voices.length > 0 && this.value === 'none'); note.textContent = ''; if (playing) { hush(); say(); } };
  stage.onkeydown = function (e) { if (e.key === ' ') { e.preventDefault(); playB.click(); } if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } };
  function keys(e) { if (e.key === 'Escape' && box.classList.contains('full')) big(false); }
  document.addEventListener('keydown', keys); window.addEventListener('pagehide', hush);
  // The page changed under the player: stop speaking.
  new MutationObserver(function (_, o) { if (box.isConnected) return; o.disconnect(); stop(); document.body.classList.remove('cinema'); document.removeEventListener('keydown', keys); window.removeEventListener('pagehide', hush); if (can && S.removeEventListener) S.removeEventListener('voiceschanged', listVoices); }).observe(document.body, { childList: true, subtree: true });
  [].forEach.call(box.parentNode.querySelectorAll('li a'), function (a) { var m = a.hash.match(/[?&]topic=(\d+)/); if (m) a.onclick = function (e) { e.preventDefault(); if (!data) return; go(m[1] - 1); if (!playing) play(); settle(); }; });

  cap.textContent = 'Loading the lesson…';
  fetch(box.dataset.src).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    if (!box.isConnected) return; data = d; playB.disabled = false;
    q('.where').textContent = 'Paper ' + d.paper + ', Unit ' + d.n; q('.pickt').innerHTML = d.topics.map(function (t, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + esc(t.t) + '</option>'; }).join('');
    var m = location.hash.match(/[?&]topic=(\d+)/); go(m ? Math.min(Math.max(m[1] - 1, 0), d.topics.length - 1) : 0);
  }).catch(function () { cap.textContent = 'The lesson did not load. Check the internet connection and open the page again.'; });
};
