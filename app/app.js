/* NET CS Playbook. No framework: routes at the bottom, one function for each screen.
   Text comes from content/*.md, questions from questions/*.json, papers from papers/*.json. data/ is made by tools/build.py. */
(function () {
  'use strict';
  const $ = (s, b) => (b || document).querySelector(s), $$ = (s, b) => [...(b || document).querySelectorAll(s)], main = $('#main');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COLOURS = [['#c4312b', '#8a1c18'], ['#1f4ed8', '#14368f'], ['#12704f', '#0a4a34'], ['#7a3bb0', '#532380'], ['#b04a08', '#7a3204'], ['#0b6a7d', '#064857'], ['#b9246d', '#811549'], ['#25357a', '#162150'], ['#7d4a22', '#553014'], ['#56660f', '#3a4608']];
  const paint = u => `--u:${COLOURS[(u - 1) % 10][0]};--ud:${COLOURS[(u - 1) % 10][1]}`;
  const LEVEL = { 1: 'Asked most', 2: 'Asked often', 3: 'Asked less' }, DAY = 864e5, GAPS = [1, 3, 7, 16, 30], PARTS = ['Start', 'Lesson', 'Examples', 'Remember', 'Recall', 'Practise'];
  const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / DAY); };

  /* ---- What this browser remembers ---- */
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('ugc-cs:' + k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('ugc-cs:' + k, JSON.stringify(v)); } catch (e) { /* private window: go on without saving */ } };
  const me = { seen: load('seen', {}), ans: load('ans', {}), box: load('box', {}), exams: load('exams', {}), last: load('last', null), look: load('look', {}) };
  const keep = k => save(k, me[k]);
  /* A card that is wrong comes back tomorrow; each right answer sends it further away. */
  function schedule(id, right) {
    const b = me.box[id];
    if (right) { const n = b ? b[0] + 1 : id[0] === 'r' ? 0 : 99; if (n < GAPS.length) me.box[id] = [n, today() + GAPS[n]]; else delete me.box[id]; } else me.box[id] = [0, today() + 1];
    keep('box');
  }
  function answered(q, right) { me.ans[q.id] = [right ? 1 : 0, today()]; keep('ans'); schedule(q.id, right); }
  const due = () => Object.keys(me.box).filter(i => me.box[i][1] <= today());

  /* ---- Files ---- */
  const files = {};
  const get = (f, kind) => files[f] = files[f] || fetch(f).then(r => { if (!r.ok) throw Error(f); return r[kind || 'json'](); }).catch(e => { delete files[f]; throw e; });
  let INDEX, UNIT = {}, TOPIC = {};
  const bankFile = id => 'questions/' + id.slice(0, 5) + '.json';
  const unitKey = p => p.replace(/paper-(\d)\/unit-(\d\d).*/, 'p$1u$2');
  async function questions(ids) {
    const all = {}; (await Promise.all([...new Set(ids.map(bankFile))].map(f => get(f)))).forEach(l => l.forEach(q => all[q.id] = q));
    return ids.map(i => all[i]).filter(Boolean);
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---- Markdown ---- */
  const slug = s => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '').toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu, '').trim().replace(/\s/g, '-');
  function route(h) {       // a link inside the text -> an address of this site
    const [p, a] = h.split('#'), at = a ? '?at=' + a : ''; let m;
    if ((m = p.match(/^\/content\/(paper-\d\/unit-\d\d)\/unit\.md$/))) return '#/' + m[1] + (a ? '/notes' + at : '');
    if ((m = p.match(/^\/content\/(paper-.*)\.md$/))) return '#/' + m[1] + at;
    if ((m = p.match(/^\/content\/(.+)\.md$/))) return '#/read/' + m[1] + at;
    if ((m = p.match(/^\/papers\/(.+)\.json$/))) return '#/exam/' + m[1];
    if (p.startsWith('/papers')) return '#/exam';
    if (p.startsWith('/questions')) return '#/practise';
    if (p.startsWith('/content')) return '#/learn';
    return p === '/README.md' ? '#/' : p.slice(1);
  }
  marked.use({
    renderer: {
      link({ href, title, tokens }) { const t = this.parser.parseInline(tokens), out = /^\w+:/.test(href); return `<a href="${esc(out ? href : route(href))}"${out ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`; },
      image({ href, text }) { return `<img src="${esc(href.replace(/^\//, ''))}" alt="${esc(text)}" loading="lazy">`; },
      code({ text, lang }) { return lang === 'mermaid' ? `<div class="mermaid">${esc(text)}</div>` : `<pre><code>${esc(text)}</code></pre>`; },
      heading({ tokens, depth, raw }) { return `<h${depth}>${this.parser.parseInline(tokens)}</h${depth}>`; }
    }
  });
  const md = s => marked.parse(s).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>'), mdi = s => marked.parseInline(s);
  function sections(text, mark) {       // splits at headings, but not inside code
    const out = []; let code = false, cur = null, first = '';
    for (const l of text.split('\n')) {
      if (l.startsWith('```')) code = !code;
      if (!code && l.startsWith(mark + ' ')) { cur = { title: l.slice(mark.length + 1).trim(), body: '' }; out.push(cur); } else if (cur) cur.body += l + '\n'; else first += l + '\n';
    }
    out.first = first; return out;
  }

  /* ---- Diagrams: mermaid is loaded the first time a card needs it ---- */
  let ready;
  function theme() {
    const s = getComputedStyle(document.documentElement), v = n => s.getPropertyValue('--' + n).trim(), ink = v('ink'), night = me.look.theme === 'night';
    const x = {}; ['x', 'y'].forEach(a => ['Label', 'Title', 'Tick', 'Line'].forEach(k => x[a + 'Axis' + k + 'Color'] = ink));
    mermaid.initialize({ startOnLoad: false, theme: 'base', flowchart: { rankSpacing: 32, nodeSpacing: 28, padding: 12 }, fontFamily: 'Text, Maths, Symbols, system-ui, sans-serif', themeVariables: { darkMode: night, background: v('card'), primaryColor: v('mark'), primaryBorderColor: ink, primaryTextColor: ink, lineColor: ink, secondaryColor: v('soft'), tertiaryColor: v('card'), edgeLabelBackground: v('card'), noteBkgColor: v('soft'), noteTextColor: ink, noteBorderColor: v('mid'), fontSize: '16px', pie1: '#8fb0ff', pie2: '#ffd23f', pie3: '#8fd9b8', pie4: '#f5a9a3', pie5: '#d3b3f0', pie6: '#ffc08a', pieOpacity: '1', pieSectionTextColor: '#14161c', pieTitleTextColor: ink, pieLegendTextColor: ink, xyChart: { backgroundColor: 'transparent', plotColorPalette: v('key'), ...x } } });
  }
  async function diagrams(box) {
    let nodes = $$('.mermaid:not([data-processed])', box); if (!nodes.length) return;
    ready = ready || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'app/vendor/mermaid.min.js'; s.onload = ok; s.onerror = () => { ready = null; no(Error('mermaid')); }; document.head.append(s); });
    try {
      await Promise.all([ready, moving, document.fonts.load('16px Text'), document.fonts.load('16px Maths', '0123')]); theme();
      const width = n => { const v = $('svg', n); return v ? v.viewBox.baseVal.width : 0; };
      nodes = nodes.filter(n => n.isConnected && !n.hasAttribute('data-processed')); nodes.forEach(n => n.src = n.textContent); if (!nodes.length) return;
      await mermaid.run({ nodes });
      const wide = nodes.filter(n => /^\s*(flowchart|graph) (TD|TB|LR)/.test(n.src) && width(n) * .78 > n.clientWidth);   // too wide: try the other direction
      wide.forEach(n => { n.was = n.innerHTML; n.wide = width(n); n.removeAttribute('data-processed'); n.textContent = n.src.replace(/(flowchart|graph) (TD|TB|LR)/, (m, a, d) => a + ' ' + (d === 'LR' ? 'TD' : 'LR')); });
      if (wide.length) { await mermaid.run({ nodes: wide }); wide.forEach(n => { if (width(n) > n.wide * .92) n.innerHTML = n.was; }); }
      nodes.forEach(n => { const w = width(n); if (w * .78 > n.clientWidth * 1.1) $('svg', n).style.minWidth = Math.round(w * .78) + 'px'; });
    } catch (e) { if (nodes.some(n => n.isConnected)) { nodes.forEach(n => { n.setAttribute('data-processed', ''); if (!$('svg', n)) n.innerHTML = '<p class="note">This drawing did not load. Open the page again.</p>'; }); console.error(e); } }
  }

  /* ---- Screen helpers ---- */
  let turn = 0, onkey = null;
  function show(html, title) { main.innerHTML = html; document.title = (title ? title + ' · ' : '') + 'NET CS Playbook'; onkey = null; }
  const head = (cls, style, crumb, h, sub, more) => `<div class="head ${cls}" style="${style}"><div class="${/wide/.test(cls) ? 'in' : 'slim'}">${crumb ? `<p class="crumb">${crumb}</p>` : ''}<h1>${h}</h1>${sub ? `<p>${sub}</p>` : ''}${more || ''}</div></div>`;
  const slab = (href, b, s, style, cls) => `<a class="slab ${cls || ''}" href="${href}" style="${style || ''}"><b>${b}</b>${s ? `<span>${s}</span>` : ''}</a>`;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let moving = Promise.resolve();      // a diagram measures its words, so it must wait until the card lies flat
  const rise = (el, dir) => { if (!calm.matches && el.animate) moving = el.animate([{ transform: `translate3d(${dir * 46}px, 26px, -150px) rotateY(${dir * -9}deg)`, opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.3,1)' }).finished.catch(() => { }); };

  /* ---- How far am I? ---- */
  const parts = t => PARTS.filter(p => p === 'Practise' ? t.questions : t.steps[p]);
  const seen = (t, p) => (me.seen[t.path] || []).includes(p);
  const doneT = t => parts(t).filter(p => seen(t, p)).length;
  const pctU = u => { const a = u.topics.reduce((n, t) => n + parts(t).length, 0), b = u.topics.reduce((n, t) => n + doneT(t), 0); return Math.round(b / a * 100); };
  function mark(t, p) { const l = me.seen[t.path] = me.seen[t.path] || []; if (!l.includes(p)) { l.push(p); keep('seen'); } }
  function next() {       // where to go on
    if (me.last && TOPIC[me.last.path]) { const t = TOPIC[me.last.path], p = parts(t).find(x => !seen(t, x)); if (p) return { t, p }; }
    for (const p of [2, 1]) for (const u of INDEX.units) if (u.paper === p) for (const t of u.topics) if (!t.path.endsWith('13-number-system-conversions') && doneT(t) < parts(t).length) return { t, p: parts(t).find(x => !seen(t, x)) };
    return null;
  }

  /* ==== Home ==== */
  function home() {
    const n = next(), fresh = !Object.keys(me.seen).length, d = due().length;
    show(`<section class="hero"><div class="in"><div><h1>Learn UGC NET Computer Science from zero</h1><p>Short lesson cards, solved examples and exam questions for Paper 1 and Paper 2. Take a book from the pile, or start here.</p>
      <div class="row">${n ? `<a class="key" href="#/${n.t.path}/${n.p.toLowerCase()}">${fresh ? 'Start the first lesson' : 'Go on with your lesson'}</a>` : ''}<a class="key plain" href="#/read/guide/study-plan">90-day plan</a></div></div>
      <div class="shelf"><div class="switch" role="group" aria-label="Choose a paper"><button data-p="2">Paper 2</button><button data-p="1">Paper 1</button></div><div class="scene"><ul class="pile"></ul></div></div></div></section>
      <section class="band"><div class="in"><h2>Today</h2><div class="today">${n ? slab(`#/${n.t.path}/${n.p.toLowerCase()}`, esc(n.t.title), `Next part: ${n.p}`, paint(+n.t.path.slice(13, 15))) : ''}
      ${slab('#/revise/due', d ? plural(d, 'card') + ' due' : 'No cards due', d ? 'Recall cards and earlier mistakes' : 'Wrong answers and recall cards come back here', paint(7))}${slab('#/practise/mixed', 'Mixed practice', '10 questions from the topics you have read', paint(3))}</div></div></section>
      <section class="band alt"><div class="in"><h2>Four stages to the exam</h2><ol class="stairs">${[['learn', 'Learn', 'One topic at a time, on short cards. Start from zero.'], ['practise', 'Practise', 'Questions on each topic, then mixed sets.'], ['exam', 'Exam room', 'Unit tests, past-session papers and full mocks, with a clock.'], ['revise', 'Revise', 'Cards come back after 1, 3, 7, 16 and 30 days.']].map((s, i) => `<li><a href="#/${s[0]}" style="${paint([1, 2, 3, 4][i])};--h:${i}"><b>${s[1]}</b><span>${s[2]}</span></a></li>`).join('')}</ol>
      <p style="margin:34px 0 0"><a href="#/read/guide/how-to-study">Why this order works</a></p></div></section>`);
    const pile = $('.pile');
    const fill = p => {
      const us = INDEX.units.filter(u => u.paper === p), top = Math.max(...us.map(u => u.topics.length));
      pile.setAttribute('aria-label', 'Units of Paper ' + p);
      pile.innerHTML = us.map((u, i) => { const c = pctU(u); return `<li style="${paint(u.unit)};--x:${[0, 14, -6, 9, -11, 5, 16, -3, 8, -8][i]}px;--r:${[2, -3, 1.5, -1, 3, -2, 1, -3, 2.5, 0][i]}deg;--len:${[.94, .9, .97, .92, 1, .95, .9, .98, .93, 1][i]}"><a class="book" href="#/${u.path}"><i class="cover"></i><i class="edge"></i><span class="spine"><span class="num">${u.unit}</span><span class="name">${esc(u.title.replace(/ \(ICT\)/, '').replace('Programming Languages and Computer Graphics', 'Programming and Graphics').replace('Data Communication and Computer Networks', 'Data Communication and Networks').replace('Theory of Computation and Compilers', 'Theory of Computation, Compilers').replace('Discrete Structures and Optimization', 'Discrete Structures, Optimization'))}</span>${c ? `<span class="tick">${c}%</span>` : ''}</span></a></li>`; }).join('');
      $$('.switch button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === p)); save('paper', p);
      if (!calm.matches) $$('li', pile).forEach((l, i) => l.animate([{ translate: '0 -90px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 340, delay: (9 - i) * 38, easing: 'cubic-bezier(.3,.9,.4,1)', fill: 'backwards' }));
    };
    fill(load('paper', 2)); $$('.switch button').forEach(b => b.onclick = () => fill(+b.dataset.p));
    if (!calm.matches && matchMedia('(hover: hover)').matches) $('.hero').onpointermove = e => { if (e.target.closest('.scene')) return; pile.style.setProperty('--tx', (e.clientX / innerWidth - .5) * 9 + 'deg'); pile.style.setProperty('--ty', (.5 - e.clientY / innerHeight) * 6 + 'deg'); };
  }

  /* ==== Learn ==== */
  function learn() {
    show(head('desk wide', '', '', 'Learn', 'Ten units in each paper. New to the subject? Follow the numbers from 1.') + `<div class="in">${[2, 1].map(p => `<section class="group"><h2>Paper ${p}</h2><div class="five">${INDEX.units.filter(u => u.paper === p).map(u => `<a class="slab fill" href="#/${u.path}" style="${paint(u.unit)}"><b>${u.unit}. ${esc(u.title)}</b><span>${plural(u.topics.length, 'topic')} · about ${u.share} of ${p === 1 ? 50 : 100} questions${pctU(u) ? ` · ${pctU(u)}% done` : ''}</span></a>`).join('')}</div></section>`).join('')}</div>`, 'Learn');
  }
  function unit(u) {
    const mock = `unit-test-${u.paper}-${String(u.unit).padStart(2, '0')}`, e = me.exams[mock];
    show(head('', paint(u.unit), `<a href="#/learn">Paper ${u.paper}</a>`, `Unit ${u.unit}: ${esc(u.title)}`, `About ${u.share} of the ${u.paper === 1 ? 50 : 100} questions in Paper ${u.paper} come from this unit.`) + `<div class="slim lift" style="${paint(u.unit)}"><ol class="topics">${u.topics.map((t, i) => { const p = parts(t); return `<li><a class="slab" href="#/${t.path}"><span class="n">${i + 1}</span><b>${esc(t.title)}</b><span class="meter">${t.level ? `<span class="tag l${t.level}">${LEVEL[t.level]}</span>` : `<span class="tag">${t.minutes} min</span>`}</span><span class="sub">${doneT(t) ? `<span class="pips" role="img" aria-label="${doneT(t)} of ${p.length} parts done">${p.map(x => `<i class="${seen(t, x) ? 'on' : ''}"></i>`).join('')}</span>` : esc(t.sub)}</span></a></li>`; }).join('')}</ol>
      <section class="band"><h2>After the topics</h2><div class="today">${slab('#/' + u.path + '/notes', 'Revision notes', 'The whole unit in short form')}${slab('#/exam/' + mock, 'Unit test', e ? `Best: ${e.best} of 25` : '25 questions, 30 minutes')}${slab('#/listen/' + u.path, 'Listen to this unit', 'Slides read aloud by your device')}</div></section></div>`, u.title);
  }

  /* ---- A pile of cards. cards: [{title, html}] ---- */
  function deck(box, cards, o) {
    let i = Math.min(Math.max(o.at || 0, 0), cards.length - 1);
    const all = me.look.mode === 'all' && cards.length > 1;
    const draw = (dir, quiet) => {
      const last = i === cards.length - 1;
      box.innerHTML = `<div class="scene2"><article class="sheet md">${all ? '' : `<div class="where"><span>${cards.length > 1 ? `Card ${i + 1} of ${cards.length}` : ''}</span>${cards.length > 1 ? '<button aria-expanded="false">All cards</button>' : ''}</div><ol class="list" hidden>${cards.map((c, k) => `<li><a href="#" data-k="${k}" class="${k === i ? 'on' : ''}">${mdi(c.title)}</a></li>`).join('')}</ol>`}${all ? cards.map(c => c.html).join('') : cards[i].html}</article></div>
        <div class="steps"><button class="key plain" data-d="-1" ${(all || !i) && !o.back ? 'disabled' : ''}>Back</button><span class="bar2" role="img" aria-label="Card ${i + 1} of ${cards.length}"><i style="width:${all ? 100 : (i + 1) / cards.length * 100}%"></i></span><button class="key" data-d="1">${last || all ? o.after || 'Done' : 'Next'}</button></div>`;
      if (last || all) o.end && o.end();
      if (dir) rise($('.sheet', box), dir);
      if (!quiet) { o.turned && o.turned(i); }
      diagrams(box);
      $$('.steps .key', box).forEach(b => b.onclick = () => go(+b.dataset.d));
      const w = $('.where button', box), l = $('.list', box); if (w) w.onclick = () => { l.hidden = !l.hidden; w.setAttribute('aria-expanded', !l.hidden); };
      l && $$('a', l).forEach(a => a.onclick = e => { e.preventDefault(); const k = +a.dataset.k, dd = k < i ? -1 : 1; i = k; draw(dd); up(); });
    };
    const up = () => { const y = box.getBoundingClientRect().top + scrollY - 78; if (scrollY > y) scrollTo(0, y); };
    const go = d => { if (d > 0 && (all || i === cards.length - 1)) return o.leave(); if (d < 0 && (all || !i)) return o.back && o.back(); i += d; draw(d); up(); const h = $('.sheet h2', box); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
    draw(0, true);
    onkey = e => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); };
    if (o.anchor) { const h = document.getElementById('h-' + o.anchor); if (h) { const at = () => scrollTo(0, h.getBoundingClientRect().top + scrollY - 84); if (all || h.offsetTop > 200) { at(); setTimeout(() => h.isConnected && at(), 700); } } }
  }
  /* Short sections share one card; a long section has its own. */
  function pack(list, extra) {
    const size = s => s.body.split(/\s+/).length + (s.body.match(/```mermaid|!\[/g) || []).length * 70, out = []; let cur = null;
    for (const s of list) {
      const n = size(s), html = `<h2 class="cardh" id="h-${slug(s.title)}">${mdi(s.title)}</h2>${md(s.body)}${extra ? extra(slug(s.title)) : ''}`;
      if (cur && cur.n + n <= 230) { cur.n += n; cur.html += html; cur.slugs.push(slug(s.title)); cur.title += ' · ' + s.title; } else { cur = { title: s.title, html, n, slugs: [slug(s.title)] }; out.push(cur); }
    }
    return out;
  }
  const recallOf = text => text.split('\n---\n').map(x => x.trim()).filter(Boolean).map(x => { const i = x.indexOf('\n\n'); return { q: x.slice(0, i).replace(/^\*\*([\s\S]*)\*\*$/, '$1'), a: x.slice(i + 2) }; });

  // Under every topic: its syllabus lines and the real questions on it.
  function about(t, f, A) {
    const by = {}; Object.values(A).forEach(x => Object.entries(x).forEach(([p, n]) => (by[p] = by[p] || []).push(...n)));
    const off = f.official || {}, rows = INDEX.papers.filter(p => by[p.id] && !off[p.id]).sort((a, b) => b.year - a.year);
    const count = rows.reduce((s, p) => s + by[p.id].length, 0) + Object.values(off).flat().length;
    const list = rows.length ? `<h3>Sessions</h3><p>Open a session to see what each question was about.</p><div class="scroll"><table><thead><tr><th>Session</th><th>Question numbers</th></tr></thead><tbody>${rows.map(p => `<tr><td><a href="#/exam/${p.id}">${esc(p.title)}</a></td><td>${by[p.id].sort((a, b) => a - b).join(', ')}</td></tr>`).join('')}</tbody></table></div>` : '';
    const nice = s => s[0].toUpperCase() + s.slice(1).replace(/-(\d{4})-paper-/, ' $1, Paper ');
    const real = Object.entries(off).map(([p, l]) => `<h3><a href="#/read/papers/${p}">${nice(p)}</a></h3><p>Official paper, with explained answers.</p><ul>${l.map(([n, d]) => `<li>Q${n}: ${mdi(d)}</li>`).join('')}</ul>`).join('');
    return `${f.syllabus || f.note ? `<div class="md facts">${f.syllabus ? `<p><strong>Syllabus covered:</strong> ${mdi(f.syllabus)}</p>` : ''}${f.note ? `<p>${mdi(f.note)}</p>` : ''}</div>` : ''}${count ? `<details class="md facts"><summary>Past papers: ${plural(count, 'question')} on this topic</summary>${list}${real}</details>` : ''}`;
  }

  async function topic(t, part, at) {
    const u = UNIT[t.path.slice(0, 15)], me2 = ++turn, ps = parts(t);
    const [text, asked, facts] = await Promise.all([get('content/' + t.path + '.md', 'text'), get('data/asked.json'), get('content/topic-facts.json')]); if (me2 !== turn) return;
    const secs = Object.fromEntries(sections(text, '##').map(s => [s.title, s.body]));
    if (at) { const p = PARTS.find(p => secs[p] && sections(secs[p], '###').some(s => slug(s.title) === at)); if (p) part = p; }
    part = ps.find(p => p.toLowerCase() === String(part || '').toLowerCase()) || ps.find(p => !seen(t, p)) || ps[0];
    me.last = { path: t.path }; keep('last');
    const k = ps.indexOf(part), k2 = u.topics.indexOf(t), after = u.topics[k2 + 1];
    show(`<div class="head topic" style="${paint(u.unit)}"><div class="slim"><p class="crumb"><a href="#/${u.path}">Unit ${u.unit}: ${esc(u.title)}</a></p><h1>${esc(t.title)}</h1><nav class="parts" aria-label="Parts of this topic">${ps.map(p => `<a href="#/${t.path}/${p.toLowerCase()}" class="${p === part ? 'on' : ''} ${seen(t, p) ? 'ok' : ''}" ${p === part ? 'aria-current="page"' : ''}>${p}</a>`).join('')}</nav></div></div><div class="deck stage" style="${paint(u.unit)}"><div class="slim" id="deck"></div><div class="slim">${about(t, facts[t.path] || {}, asked[t.path] || {})}</div></div>`, t.title);
    const strip = $('.parts'), on = $('.on', strip); strip.scrollLeft = on.offsetLeft - strip.offsetLeft - 60;
    const box = $('#deck'), goTo = p => location.hash = `#/${t.path}/${p.toLowerCase()}`;
    const o = { end: () => { mark(t, part); $('.parts .on').classList.add('ok'); }, back: k ? () => goTo(ps[k - 1]) : null, leave: () => k < ps.length - 1 ? goTo(ps[k + 1]) : location.hash = after ? '#/' + after.path : '#/' + u.path, after: k < ps.length - 1 ? 'Go to ' + ps[k + 1] : after ? 'Next topic' : 'Back to the unit', anchor: at };
    if (part === 'Practise') {
      const ids = (await get('questions/' + unitKey(t.path) + '.json')).filter(q => q.topic === t.path && !q.test); if (me2 !== turn) return;
      const rank = q => { const a = me.ans[q.id]; return a ? a[0] + 1 : 0; };
      return quiz(box, ids.slice().sort((a, b) => rank(a) - rank(b)), { sheet: true, leave: o.leave, after: o.after, done: r => { if (r >= .6) o.end(); } });
    }
    if (part === 'Recall') return flips(box, recallOf(secs.Recall).map((c, i) => ({ ...c, id: 'r:' + t.path + '#' + i })), { leave: o.leave, after: o.after, end: o.end });
    const A = asked[t.path] || {}, names = Object.fromEntries(INDEX.papers.map(p => [p.id, p.title]));
    const chip = s => A[s] && part !== 'Start' ? `<details class="asked"><summary>Asked in past papers: ${plural(Object.values(A[s]).flat().length, 'time')}</summary><p>${Object.entries(A[s]).sort((a, b) => INDEX.papers.findIndex(p => p.id === b[0]) - INDEX.papers.findIndex(p => p.id === a[0])).map(([p, n]) => `<a href="#/exam/${p}">${esc(names[p])}</a>: Q${n.join(', Q')}`).join('<br>')}</p></details>` : '';
    const cards = part === 'Examples' ? sections(secs.Examples, '###').map(s => ({ title: s.title, slugs: [slug(s.title)], html: `<h2 class="cardh" id="h-${slug(s.title)}">${mdi(s.title)}</h2>${md(s.body)}` })) : pack(sections(secs[part], '###'), chip);
    if (at) o.at = Math.max(0, cards.findIndex(c => c.slugs.includes(at)));
    deck(box, cards, o);
  }

  /* ==== Recall cards that turn ==== */
  function flips(box, list, o) {
    let i = 0, good = 0; const missed = [];
    const draw = dir => {
      if (i >= list.length) {
        o.end && o.end();
        box.innerHTML = `<div class="sheet"><p class="score">${good} of ${list.length}</p><p>${missed.length ? 'The ones you missed come back tomorrow.' : 'All known. They come back in a few days, just before you would forget.'}</p><div class="row">${missed.length ? '<button class="key plain" id="again">Try the missed ones now</button>' : ''}<button class="key" id="on">${o.after || 'Done'}</button></div></div>`;
        $('#on').onclick = o.leave; if (missed.length) $('#again').onclick = () => flips(box, missed, o); onkey = null; return;
      }
      const c = list[i];
      box.innerHTML = `<div class="sheet md"><div class="where"><span>${o.name ? o.name(c) : 'Say the answer, then turn the card'}</span><span>${i + 1} of ${list.length}</span></div><div class="flip"><button class="f" aria-live="polite"><span><span>${md(c.q)}</span><small>Tap to see the answer</small></span><span aria-hidden="true"><span>${md(c.a)}</span></span></button></div><div class="row" id="judge" style="visibility:hidden"><button class="key" data-r="1">I knew it</button><button class="key plain" data-r="0">Not yet</button></div></div>`;
      const f = $('.f', box), j = $('#judge'); let open = false; if (dir) rise($('.sheet', box), 1);
      const turnIt = () => { open = !open; f.classList.toggle('on', open); f.children[0].setAttribute('aria-hidden', open); f.children[1].setAttribute('aria-hidden', !open); j.style.visibility = 'visible'; };
      f.onclick = turnIt; $$('button', j).forEach(b => b.onclick = () => { const r = +b.dataset.r; schedule(c.id, !!r); r ? good++ : missed.push(c); i++; draw(1); });
      onkey = e => { if (e.key === ' ' && document.activeElement !== f) { e.preventDefault(); turnIt(); } };
    };
    draw();
  }

  /* ==== Questions, one at a time ==== */
  const body = (q, tag) => `${q.passage ? `<div class="passage md">${md(q.passage)}</div>` : ''}<div class="q md">${tag && q.label ? `<p class="note" style="margin-bottom:6px">${mdi(q.label)}</p>` : ''}${md(q.q)}</div>`;
  const options = q => `<div class="opts" role="group" aria-label="Options">${q.options.map((x, k) => `<button class="opt" data-k="${'ABCD'[k]}"><b>${'ABCD'[k]}</b><span>${mdi(x)}</span></button>`).join('')}</div>`;
  function reveal(box, q, mine) { $$('.opt', box).forEach(b => { b.disabled = true; const k = b.dataset.k; if (k === q.answer) { b.classList.add('good'); b.insertAdjacentHTML('beforeend', '<i>Right answer</i>'); } else if (k === mine) { b.classList.add('bad'); b.insertAdjacentHTML('beforeend', '<i>Your answer</i>'); } }); }
  const lesson = q => `<p><a href="#/${q.topic}">Lesson: ${esc(TOPIC[q.topic].title)}</a></p>`;
  function quiz(box, list, o) {
    let i = 0, right = 0; const wrong = [];
    const draw = dir => {
      if (i >= list.length) {
        const r = right / list.length; o.done && o.done(r);
        box.innerHTML = `<div class="sheet"><p class="score">${right} of ${list.length}</p><p>${r >= .7 ? 'Good. You are ready for the next step.' : r >= .4 ? 'Read the lessons behind your wrong answers, then try again.' : 'Go back to the Lesson cards first. Then these questions will feel easier.'}${wrong.length ? ' The wrong ones come back tomorrow in Revise.' : ''}</p><div class="row">${wrong.length ? '<button class="key plain" id="again">Try the wrong ones now</button>' : ''}<button class="key" id="on">${o.after || 'Done'}</button></div></div>`;
        $('#on').onclick = o.leave; if (wrong.length) $('#again').onclick = () => quiz(box, wrong, o); onkey = null; return;
      }
      const q = list[i];
      box.innerHTML = `<div class="scene2"><div class="sheet"><div class="where"><span>Question ${i + 1} of ${list.length}</span><span>${i ? `${right} right` : ''}</span></div>${body(q, true)}${options(q)}<div id="out"></div></div></div>`;
      if (dir) rise($('.sheet', box), 1); diagrams(box);
      let open = true;
      const pick = k => {
        if (!open) return; open = false; const ok = k === q.answer; ok ? right++ : wrong.push(q); answered(q, ok); reveal(box, q, k);
        $('#out').innerHTML = `<div class="why md" role="status"><p><strong>${ok ? 'Right.' : `The answer is ${q.answer}.`}</strong></p>${md(q.why)}${o.link === false ? '' : lesson(q)}</div><div class="row" style="margin-top:20px"><button class="key" id="nx">${i < list.length - 1 ? 'Next question' : 'See the result'}</button></div>`;
        $('#nx').onclick = () => { i++; draw(1); const y = box.getBoundingClientRect().top + scrollY - 78; if (scrollY > y) scrollTo(0, y); }; $('#nx').focus({ preventScroll: true });
        const b = $('#nx').getBoundingClientRect(); if (b.bottom > innerHeight - 70) scrollBy({ top: Math.min(b.bottom - innerHeight + 90, $('.opts').getBoundingClientRect().top - 80), behavior: calm.matches ? 'auto' : 'smooth' });
      };
      $$('.opt', box).forEach(b => b.onclick = () => pick(b.dataset.k));
      onkey = e => { const k = e.key.toUpperCase(); if (open && 'ABCD'.includes(k) && k.length === 1) pick(k); };
    };
    if (!list.length) { box.innerHTML = '<div class="sheet"><p>There are no questions here yet.</p></div>'; return; } draw();
  }

  /* ==== Practise ==== */
  async function practise(what) {
    const me2 = ++turn;
    if (what === 'mixed') {
      let ts = Object.keys(me.seen).filter(p => TOPIC[p] && me.seen[p].length > 1); const few = ts.length < 2; if (few) ts = Object.keys(TOPIC);
      const all = (await Promise.all([...new Set(ts.map(unitKey))].map(k => get(`questions/${k}.json`)))).flat().filter(q => ts.includes(q.topic) && !q.test && !q.passage); if (me2 !== turn) return;
      const old = q => me.ans[q.id] ? me.ans[q.id][0] : -1, by = {}; shuffle(all).sort((a, b) => old(a) - old(b)).forEach(q => (by[q.topic] = by[q.topic] || []).push(q));
      let set = [], r = 0; while (set.length < Math.min(10, all.length)) { for (const l of shuffle(Object.values(by))) if (l[r] && set.length < 10) set.push(l[r]); r++; }
      show(head('desk', '', '<a href="#/practise">Practise</a>', 'Mixed practice', few ? 'You have read fewer than two topics, so these come from the whole syllabus.' : 'From the topics you have read, in a random order.') + '<div class="slim lift" id="qz"></div>', 'Mixed practice');
      return quiz($('#qz'), shuffle(set), { leave: () => location.hash === '#/practise/mixed' ? practise('mixed') : location.hash = '#/practise/mixed', after: '10 more' });
    }
    show(head('desk wide', '', '', 'Practise', 'Choose a topic, or mix the topics you have read. Wrong answers come back later in Revise.') + `<div class="in"><div class="today" style="margin-bottom:46px">${slab('#/practise/mixed', 'Mixed practice', '10 questions in a random order', paint(3))}${slab('#/exam/class-questions', 'Class questions', '57 questions on digital logic, registers and memory', paint(2))}${slab('#/exam', 'With a clock', 'Unit tests, past sessions and mocks', paint(1))}</div>
      ${[2, 1].map(p => `<section class="group"><h2>Paper ${p}</h2><div class="md">${INDEX.units.filter(u => u.paper === p).map(u => `<details><summary>${u.unit}. ${esc(u.title)}</summary><ul class="list">${u.topics.map(t => `<li><a href="#/${t.path}/practise">${esc(t.title)} <span class="note">· ${plural(t.questions, 'question')}${seen(t, 'Practise') ? ' · done' : ''}</span></a></li>`).join('')}</ul></details>`).join('')}</div></section>`).join('')}</div>`, 'Practise');
  }

  /* ==== Exam room ==== */
  function exams() {
    const best = p => me.exams[p.id] ? `Best: ${me.exams[p.id].best} of ${p.count}` : `${p.count} questions, ${p.minutes} minutes`, of = k => INDEX.papers.filter(p => p.kind === k);
    const months = { january: 1, june: 6, july: 7, september: 9, november: 11, december: 12 }, when = p => p.year * 100 + months[p.id.split('-')[0]];
    const run = load('run', null), R = run && INDEX.papers.find(p => p.id === run.id);
    show(head('desk wide', '', '', 'Exam room', 'Papers with a clock, in the order in which they help you most.') + `<div class="in">${R ? `<div class="today" style="margin-bottom:40px">${slab('#/exam/' + R.id, 'Go on: ' + esc(R.title), 'You have an open paper', paint(1))}</div>` : ''}
      <section class="group"><h2>1. Unit tests</h2><p class="note">Take one when you finish a unit. Almost all of its questions are new to you.</p><div class="today">${[2, 1].map(q => of('unit').filter(p => p.paper === q).map(p => slab('#/exam/' + p.id, `Paper ${q}, unit ${p.unit}`, esc(p.title) + '<br>' + best(p), paint(p.unit))).join('')).join('')}</div></section>
      <section class="group"><h2>2. Past sessions, Paper 2</h2><p class="note">Each paper follows a real session question by question: the same topics in the same order. The questions are original, not copied from the exam, and come from the topic bank.</p><div class="today">${of('session').sort((a, b) => when(b) - when(a) || (a.id > b.id ? 1 : -1)).map(p => slab('#/exam/' + p.id, esc(p.title), best(p), paint(2))).join('')}</div></section>
      <section class="group"><h2>3. Full mocks</h2><p class="note">Keep these for the last month. The questions appear nowhere else.</p><div class="today">${of('mock').map(p => slab('#/exam/' + p.id, esc(p.title), best(p), paint(1))).join('')}</div></section>
      <section class="group"><h2>4. Official papers</h2><p class="note">Open the official PDF, answer it, then compare with the explained answers.</p><div class="today">${[['december-2016-paper-1', 'December 2016, Paper 1'], ['december-2016-paper-2', 'December 2016, Paper 2'], ['december-2016-paper-3', 'December 2016, Paper 3'], ['november-2017-paper-1', 'November 2017, Paper 1'], ['november-2017-paper-2', 'November 2017, Paper 2'], ['july-2018-paper-1', 'July 2018, Paper 1'], ['july-2018-paper-2', 'July 2018, Paper 2']].map(p => slab('#/read/papers/' + p[0], p[1], 'Explained answers', paint(8))).join('')}${slab('#/read/papers/official-links', 'All official links', 'Question papers and answer keys', paint(8))}${slab('#/read/papers/most-asked-topics', 'Most asked topics', 'Counted in 19 papers', paint(8))}</div></section></div>`, 'Exam room');
  }
  let clock;
  async function exam(id) {
    const me2 = ++turn, P = await get('papers/' + id + '.json'), Q = await questions(P.items); if (me2 !== turn) return;
    const open = load('run', null), E = me.exams[id];
    if (open && open.id === id) return sit(id, P, Q, open);
    const u = P.kind === 'unit' && INDEX.units.find(x => x.paper === P.paper && x.unit === P.unit);
    show(head('desk', '', '<a href="#/exam">Exam room</a>', (P.kind === 'unit' ? `Unit test: ` : '') + esc(P.title), P.note ? mdi(P.note) : P.kind === 'session' ? `Original questions on the topics of the real Paper 2, in the same order.` : '') + `<div class="slim lift"><div class="sheet md"><p class="score">${Q.length}<span style="font-size:1.2rem;font-weight:600"> questions, ${P.minutes} minutes</span></p><p>2 marks for each right answer. A wrong answer costs nothing, so answer every question.${E ? ` Your best so far: <strong>${E.best} of ${Q.length}</strong>.` : ''}</p>
      <div class="row" style="margin:22px 0 28px"><button class="key" id="go">${P.kind === 'class' ? 'Practise now' : 'Start with the clock'}</button>${P.kind === 'class' ? '' : `<button class="key plain" id="slow">Practise, answers at once</button>`}</div>${open ? '<p class="note">You have another paper open. If you start this one, the other one closes.</p>' : ''}${P.real ? `<p class="note"><strong>Real paper:</strong> ${mdi(P.real)}</p>` : ''}
      ${P.about ? `<details><summary>What the real paper asked</summary><div class="scroll"><table><thead><tr><th>Question</th><th>Lesson card</th></tr></thead><tbody>${P.about.map(a => `<tr><td>${a[0]}</td><td>${a[1] ? `<a href="${route(a[1])}">${esc(a[2])}</a>` : esc(a[2])}</td></tr>`).join('')}</tbody></table></div></details>` : ''}${P.slides ? `<details><summary>Slide list</summary><div class="scroll"><table><thead><tr><th>Question</th><th>Slides</th></tr></thead><tbody>${P.slides.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}${u ? `<p><a href="#/${u.path}">Topics of this unit</a></p>` : ''}</div></div>`, P.title);
    const slow = () => { $('.lift').innerHTML = ''; quiz($('.lift'), Q, { leave: () => exam(id), after: 'Back to the paper' }); };
    $('#go').onclick = () => { if (P.kind === 'class') return slow(); const r = { id, end: Date.now() + P.minutes * 6e4, a: {}, m: [], i: 0 }; save('run', r); sit(id, P, Q, r); scrollTo(0, 0); };
    if ($('#slow')) $('#slow').onclick = slow;
  }
  function sit(id, P, Q, r) {
    const me2 = ++turn; clearInterval(clock);
    show(`<div class="head desk" style="padding-block:18px 64px"><div class="slim row" style="justify-content:space-between"><strong>${esc(P.title)}</strong><span class="clock" role="timer" id="clock"></span></div></div><div class="slim lift" id="ex"></div>`, P.title);
    const box = $('#ex'), hold = () => save('run', r);
    const tick = () => { if (me2 !== turn) return clearInterval(clock); const s = Math.max(0, Math.round((r.end - Date.now()) / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; $('#clock').textContent = `${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(s % 60).padStart(2, '0')} left`; if (!s) finish(); };
    const draw = dir => {
      const q = Q[r.i], n = Object.keys(r.a).length;
      box.innerHTML = `<div class="scene2"><div class="sheet"><div class="where"><span>Question ${r.i + 1} of ${Q.length}</span><button id="mk" aria-pressed="${r.m.includes(r.i)}">${r.m.includes(r.i) ? 'Marked. Take the mark away' : 'Mark for later'}</button></div>${body(q)}${options(q)}</div></div><div class="steps"><button class="key plain" id="bk" ${r.i ? '' : 'disabled'}>Back</button><span class="bar2"><i style="width:${n / Q.length * 100}%;background:var(--key)"></i></span><button class="key" id="nx">${r.i < Q.length - 1 ? 'Next' : 'Finish'}</button></div><section class="band" style="padding-top:24px"><h3>${n} of ${Q.length} answered</h3><div class="pal">${Q.map((_, k) => `<button data-k="${k}" class="${r.a[k] ? 'a' : ''} ${r.m.includes(k) ? 'm' : ''} ${k === r.i ? 'now' : ''}" aria-label="Question ${k + 1}${r.a[k] ? ', answered' : ''}${r.m.includes(k) ? ', marked' : ''}">${k + 1}</button>`).join('')}</div><div id="fin"><button class="key plain" id="end">Hand in the paper</button></div></section>`;
      if (dir) rise($('.sheet', box), dir); diagrams(box);
      $$('.opt', box).forEach(b => { b.setAttribute('aria-pressed', r.a[r.i] === b.dataset.k); b.onclick = () => { const y = scrollY; if (r.a[r.i] === b.dataset.k) delete r.a[r.i]; else r.a[r.i] = b.dataset.k; hold(); draw(); scrollTo(0, y); }; });
      $$('.pal button', box).forEach(b => b.onclick = () => { r.i = +b.dataset.k; hold(); draw(1); scrollTo(0, 0); });
      $('#mk').onclick = () => { r.m = r.m.includes(r.i) ? r.m.filter(x => x !== r.i) : [...r.m, r.i]; hold(); draw(); };
      const go = d => { r.i += d; hold(); draw(d); scrollTo(0, 0); }, ask = () => { const left = Q.length - Object.keys(r.a).length; $('#fin').innerHTML = `<p>${left ? `<strong>${plural(left, 'question')} not answered.</strong> A wrong answer costs nothing, so choose something for each.` : 'All questions are answered.'}</p><div class="row"><button class="key" id="yes">Hand in now</button><button class="key plain" id="no">Go on</button></div>`; $('#yes').onclick = finish; $('#no').onclick = () => draw(); $('#fin').scrollIntoView({ block: 'center' }); $('#yes').focus(); };
      $('#bk').onclick = () => go(-1); $('#nx').onclick = () => r.i < Q.length - 1 ? go(1) : ask(); $('#end').onclick = ask;
      onkey = e => { const k = e.key.toUpperCase(); if (k.length === 1 && 'ABCD'.includes(k)) $(`.opt[data-k=${k}]`, box).click(); else if (e.key === 'ArrowRight' && r.i < Q.length - 1) go(1); else if (e.key === 'ArrowLeft' && r.i) go(-1); };
    };
    const finish = () => {
      clearInterval(clock); save('run', null); turn++;
      const ok = Q.map((q, i) => r.a[i] === q.answer), n = ok.filter(Boolean).length, U = {};
      Q.forEach((q, i) => { answered(q, ok[i]); const k = q.topic.slice(0, 15); (U[k] = U[k] || [0, 0])[1]++; if (ok[i]) U[k][0]++; });
      const e = me.exams[id]; me.exams[id] = { best: Math.max(n, e ? e.best : 0), last: n, on: today() }; keep('exams');
      const T = {}; Q.forEach((q, i) => { if (P.kind === 'unit') { (T[q.topic] = T[q.topic] || [0, 0])[1]++; if (ok[i]) T[q.topic][0]++; } });
      const rows = P.kind === 'unit' ? Object.entries(T).map(([k, v]) => [k, TOPIC[k].title, v]) : Object.entries(U).sort().map(([k, v]) => [k, UNIT[k].title, v]);
      show(head('desk', '', '<a href="#/exam">Exam room</a>', esc(P.title), 'Your result') + `<div class="slim lift"><div class="sheet"><p class="score">${n * 2}<span style="font-size:1.3rem;font-weight:600"> of ${Q.length * 2} marks</span></p><p>${n} of ${Q.length} right, ${Math.round(n / Q.length * 100)}%.${P.kind === 'mock' ? ' The lowest total that can qualify is 40% for General and General-EWS, and 35% for the reserved categories. The real cut-off is normally higher.' : ''}</p><h2 style="margin-top:28px">Where the marks came from</h2><div class="bars">${rows.map(x => `<a href="#/${x[0]}" style="${paint(+x[0].slice(13, 15))}"><span>${esc(x[1])}</span><u><i style="width:${x[2][0] / x[2][1] * 100}%"></i></u><em>${x[2][0]} of ${x[2][1]}</em></a>`).join('')}</div><h2>Go through every question</h2><div class="pal">${ok.map((x, i) => `<button class="${x ? 'g' : 'w'}" data-k="${i}" aria-label="Question ${i + 1}, ${x ? 'right' : 'wrong'}">${i + 1}</button>`).join('')}</div><div id="rev"></div></div><div class="row" style="margin:34px 0 50px"><button class="key" id="re">Back to the paper</button><a class="key plain" href="#/revise">Go to Revise</a></div></div>`, P.title);
      scrollTo(0, 0);
      const look = i => { const q = Q[i], b = $('#rev'); b.innerHTML = `<h3 style="margin-bottom:12px">Question ${i + 1}${r.a[i] ? '' : ' (not answered)'}</h3>${body(q)}${options(q)}<div class="why md">${md(q.why)}${lesson(q)}</div>`; reveal(b, q, r.a[i]); diagrams(b); $$('.pal button').forEach((x, k) => x.classList.toggle('now', k === i)); };
      $$('.pal button').forEach(b => b.onclick = () => { look(+b.dataset.k); $('#rev').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); }); const w = ok.indexOf(false); look(w < 0 ? 0 : w); $('#re').onclick = () => exam(id);
    };
    draw(); tick(); if (me2 === turn) clock = setInterval(tick, 1000);
  }

  /* ==== Revise ==== */
  function revise() {
    const d = due(), wait = Object.keys(me.box).length - d.length, U = {};
    Object.entries(me.ans).forEach(([i, a]) => { const k = `paper-${i[1]}/unit-${i.slice(3, 5)}`; (U[k] = U[k] || [0, 0])[1]++; U[k][0] += a[0]; });
    const known = INDEX.units.filter(u => (U[u.path] || [0, 0])[1] >= 10), sum = INDEX.units.reduce((n, u) => n + u.share, 0), have = known.reduce((n, u) => n + u.share, 0);
    const est = have ? Math.round(known.reduce((n, u) => n + u.share * U[u.path][0] / U[u.path][1], 0) / have * 100) : 0;
    show(head('desk wide', '', '', 'Revise', 'Do this first every day. Ten minutes are enough on most days.') + `<div class="in"><div class="today" style="margin-bottom:46px">${slab(d.length ? '#/revise/due' : '#/revise', String(d.length), d.length === 1 ? 'card due today' : 'cards due today', paint(7), 'big')}${slab('#/read/revise/formula-sheet', 'Formula sheet', 'Both papers', paint(2))}${slab('#/read/revise/important-facts', 'Important facts', 'Names, years and full forms', paint(3))}</div>
      <p class="note" style="margin-top:-24px;margin-bottom:44px">${wait ? plural(wait, 'more card') + ' will come back later.' : d.length ? '' : 'Turn the Recall cards of a topic, or answer some questions. Then your cards come back here on the right day.'}</p>
      <section class="group"><h2>Am I ready?</h2><p class="note">${known.length ? `Right answers so far in ${plural(known.length, 'unit')}: <strong>${est}%</strong>, weighted by the size of each unit.${known.length < 20 ? ` Answer 10 questions in ${known.length < 19 ? 'each of the other ' + (20 - known.length) + ' units' : 'the last unit'} for a full picture.` : ''} This is a guide for planning. It cannot predict your exam marks.` : 'Answer at least 10 questions in a unit to see it here.'}</p>${[2, 1].map(p => `<h3 style="margin-top:24px">Paper ${p}</h3><div class="bars">${INDEX.units.filter(u => u.paper === p).map(u => { const a = U[u.path] || [0, 0], ok = a[1] >= 10; return `<a href="#/${u.path}" style="${paint(u.unit)}"><span>${esc(u.title)}</span><u><i style="width:${ok ? a[0] / a[1] * 100 : 0}%"></i></u><em>${ok ? Math.round(a[0] / a[1] * 100) + '%' : a[1] + ' of 10'}</em></a>`; }).join('')}</div>`).join('')}</section>
      <section class="group"><h2>Revision notes</h2><p class="note">Every unit in short form.</p><div class="today">${INDEX.units.slice().sort((a, b) => b.paper - a.paper || a.unit - b.unit).map(u => slab(`#/${u.path}/notes`, esc(u.title), `Paper ${u.paper}, unit ${u.unit}`, paint(u.unit))).join('')}</div></section></div>`, 'Revise');
  }
  async function dueNow() {
    const me2 = ++turn, ids = shuffle(due()).slice(0, 30), qs = await questions(ids.filter(i => i[0] === 'p')), cards = [];
    for (const i of ids.filter(i => i[0] === 'r')) { const [p, n] = i.slice(2).split('#'); if (!TOPIC[p]) { delete me.box[i]; continue; } const s = sections(await get('content/' + p + '.md', 'text'), '##').find(s => s.title === 'Recall'), c = s && recallOf(s.body)[n]; if (c) cards.push({ ...c, id: i, topic: p }); else delete me.box[i]; }
    if (me2 !== turn) return;
    show(head('desk', '', '<a href="#/revise">Revise</a>', 'Due today', cards.length + qs.length ? `${plural(cards.length, 'recall card')} and ${plural(qs.length, 'question')}.` : '') + '<div class="slim lift" id="du"></div>', 'Due today');
    const box = $('#du'), end = () => location.hash = '#/revise', q = () => qs.length ? quiz(box, qs, { leave: end, after: 'Back to Revise' }) : end();
    if (cards.length) flips(box, cards, { leave: q, after: qs.length ? 'Now the questions' : 'Back to Revise', name: c => esc(TOPIC[c.topic].title) }); else if (qs.length) q(); else box.innerHTML = '<div class="sheet"><p>Nothing is due today. This is a good day for a new topic.</p><a class="key" href="#/">Back to the books</a></div>';
  }

  /* ==== Plain pages, notes, listen ==== */
  async function read(file, o) {
    const me2 = ++turn, text = await get('content/' + file + '.md', 'text'); if (me2 !== turn) return;
    const title = o.title || text.match(/^# (.*)/m)[1], rest = text.replace(/^# .*\n/, ''), S = sections(rest, o.mark || '##');
    show(head(o.cls ?? 'desk', o.style || '', o.crumb, esc(title), o.sub) + `<div class="slim lift"><article class="sheet md">${S.length > 3 ? `<details><summary>On this page</summary><ul class="list" style="margin-top:12px">${S.map(s => `<li><a href="#/${o.here}?at=${slug(s.title)}">${mdi(s.title)}</a></li>`).join('')}</ul></details>` : ''}${md(rest)}</article></div><div class="band"></div>`, title);
    $$('.sheet h2, .sheet h3').forEach(h => h.id = 'h-' + slug(h.textContent)); diagrams(main);
    if (o.at) { const h = document.getElementById('h-' + o.at); if (h) { const go = () => h.isConnected && scrollTo(0, h.getBoundingClientRect().top + scrollY - 84); go(); setTimeout(go, 900); } }
  }
  async function listen(u) {
    const me2 = ++turn;
    if (!window.playLesson) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'app/listen.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); if (me2 !== turn) return;
    show(head('', paint(u.unit), `<a href="#/${u.path}">Unit ${u.unit}: ${esc(u.title)}</a>`, 'Listen to this unit', 'Every subtopic from zero. Your own device reads the slides aloud.') + `<div class="in lift"><div class="lesson" data-src="listen/p${u.paper}-${u.path.slice(-2)}.json"></div></div><div class="band"></div>`, 'Listen: ' + u.title);
    playLesson($('.lesson'), { load: (k, d) => load('listen-' + k, d), save: (k, v) => save('listen-' + k, v), diagrams, scroll: (x, y) => scrollTo(x, y) });
  }

  /* ==== Search and display ==== */
  let term;
  $('#find').onclick = () => { $('#search').showModal(); $('#term').focus(); get('data/search.json'); };
  $('#term').oninput = async () => {
    const w = $('#term').value.toLowerCase().split(/\s+/).filter(Boolean), now = term = {}; if (!w.length) { $('#hits').innerHTML = ''; return; }
    const all = await get('data/search.json'); if (now !== term) return;
    const hit = all.map(s => { const a = s[0].toLowerCase(), b = s[1].toLowerCase(), c = s[4].toLowerCase(); let n = 0; for (const x of w) { const k = a.startsWith(x) ? 9 : a.includes(x) ? 6 : b.includes(x) ? 4 : c.includes(x) ? 1 : 0; if (!k) return null; n += k; } return [n - (s[5] === 'Examples' ? 2 : 0), s]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 30);
    $('#hits').innerHTML = hit.length ? hit.map(([, s]) => `<a href="#/${s[2]}?at=${s[3]}">${mdi(s[0])}<small>${esc(s[1])}${s[5] ? ' · ' + s[5] : ''}</small></a>`).join('') : '<p class="note">Nothing found. Try one shorter word.</p>';
  };
  $('#hits').onclick = e => { if (e.target.closest('a')) $('#search').close(); };
  const LOOK = { themes: 'theme', sizes: 'size', modes: 'mode' };
  function look() { const R = document.documentElement; if (me.look.theme) R.dataset.theme = me.look.theme; else delete R.dataset.theme; R.style.setProperty('--size', (me.look.size || 18) + 'px'); Object.entries(LOOK).forEach(([g, k]) => $$('#' + g + ' button').forEach(b => b.setAttribute('aria-pressed', String(me.look[k] || (k === 'size' ? 18 : '')) === b.dataset.v))); }
  Object.entries(LOOK).forEach(([g, k]) => $$('#' + g + ' button').forEach(b => b.onclick = () => { me.look[k] = b.dataset.v; keep('look'); look(); }));
  $('#look').onclick = () => { look(); $('#display').showModal(); };
  let before = ''; $('#look').addEventListener('click', () => before = JSON.stringify(me.look)); $('#display').onclose = () => { if (before !== JSON.stringify(me.look) && !load('run', null) && $('.sheet, .mermaid')) go(true); };
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  look();

  /* ==== Routes ==== */
  async function go(stay) {
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?'), at = new URLSearchParams(query || '').get('at'), p = path.split('/').filter(Boolean), y = scrollY; turn++; clearInterval(clock); window.speechSynthesis && speechSynthesis.cancel();
    const tab = !p[0] ? '' : p[0].startsWith('paper-') || p[0] === 'listen' ? 'learn' : p[0] === 'read' ? { papers: 'exam', revise: 'revise' }[p[1]] || '' : p[0]; $$('.bar nav a').forEach(a => { const on = a.hash === '#/' + tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    if (stay !== true) scrollTo(0, 0);
    try {
      const u = UNIT[p.slice(0, 2).join('/')], t = TOPIC[p.slice(0, 3).join('/')];
      if (!p.length) home(); else if (p[0] === 'learn') learn(); else if (t) await topic(t, p[3], at);
      else if (u && p[2] === 'notes') await read(u.path + '/unit', { cls: '', style: paint(u.unit), crumb: `<a href="#/${u.path}">Unit ${u.unit}: ${esc(u.title)}</a>`, title: 'Revision notes', sub: 'Read them after 1 day, 7 days and 30 days.', mark: '###', here: u.path + '/notes', at });
      else if (u && p.length === 2) unit(u); else if (p[0] === 'practise') await practise(p[1]); else if (p[0] === 'exam') p[1] ? await exam(p[1]) : exams(); else if (p[0] === 'revise') p[1] === 'due' ? await dueNow() : revise();
      else if (p[0] === 'read') await read(p.slice(1).join('/'), { crumb: p[1] === 'papers' ? '<a href="#/exam">Exam room</a>' : p[1] === 'revise' ? '<a href="#/revise">Revise</a>' : '', here: p.join('/'), at });
      else if (p[0] === 'listen' && UNIT[p.slice(1, 3).join('/')]) await listen(UNIT[p.slice(1, 3).join('/')]); else throw Error('no page');
      if (stay === true) scrollTo(0, y); else if (stay) main.focus({ preventScroll: true });
    } catch (e) { console.error(e); show(head('desk', '', '', 'This page did not open', 'The address may be old, or the internet connection is gone.') + '<div class="slim lift"><div class="sheet"><a class="key" href="#/">Back to the books</a></div></div>'); }
  }
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  addEventListener('hashchange', go);
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === '/') { e.preventDefault(); $('#find').click(); } else if (onkey) onkey(e); });
  get('data/index.json').then(d => { INDEX = d; d.units.forEach(u => { UNIT[u.path] = u; u.topics.forEach(t => TOPIC[t.path] = t); }); go(); }).catch(() => { main.innerHTML = '<div class="slim band"><h1>The books did not load</h1><p>Check the internet connection and open the page again.</p></div>'; });
})();
