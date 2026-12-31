#!/usr/bin/env python3
"""Makes data/index.json, data/asked.json and data/search.json from content/, questions/ and papers/, and checks everything.

Run it after every change:   python3 tools/build.py
It stops with a list of problems if a link, an anchor, a picture or a question is broken.
"""
import collections, glob, json, os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
bad = []
read = lambda f: open(f, encoding='utf-8').read()


def slug(s):
    s = re.sub(r'`|\*|_', '', re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)).lower()
    return re.sub(r'\s', '-', re.sub(r"[^\w\s-]", '', s).strip())


def headings(text):
    """(level, title, body) for every ## and ### heading outside code."""
    out, code = [], False
    for line in text.split('\n'):
        if line.startswith('```'):
            code = not code
        m = None if code else re.match(r'(#{1,3}) (.*)', line)
        if m:
            out.append([len(m[1]), m[2].strip(), ''])
        elif out:
            out[-1][2] += line + '\n'
    return out


def plain(s):
    s = re.sub(r'(?s)```.*?```|<[^>]+>|!\[[^\]]*\]\([^)]*\)', ' ', s)
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)
    return re.sub(r'\s+', ' ', re.sub(r'[*`|>#]|:?---+:?', ' ', s)).strip()


# ---- questions
bank = {}
for f in sorted(glob.glob('questions/*.json')):
    for q in json.loads(read(f)):
        i = q['id']
        if i in bank: bad.append(f'{f}: {i} is there twice')
        if not i.startswith(os.path.basename(f)[:5]): bad.append(f'{f}: {i} is in the wrong file')
        if len(q['options']) != 4 or len(set(q['options'])) != 4: bad.append(f'{i}: needs four different options')
        if q['answer'] not in 'ABCD' or not q['why'].strip(): bad.append(f'{i}: needs an answer and a reason')
        if not os.path.exists(f"content/{q['topic']}.md"): bad.append(f"{i}: topic {q['topic']} does not exist")
        bank[i] = q
per = collections.Counter(q['topic'] for q in bank.values() if not q.get('test'))   # test questions stay out of topic practice

# ---- pages
pages, anchors, search, units = {}, {}, [], []
for f in sorted(glob.glob('content/**/*.md', recursive=True)):
    pages[f] = H = headings(read(f))
    anchors[f] = {slug(t) for _, t, _ in H}
for d in sorted(glob.glob('content/paper-*/unit-*')):
    p, u = int(d[14]), int(d[-2:])
    unit = dict(paper=p, unit=u, path=d[8:], title=pages[d + '/unit.md'][0][1], topics=[])
    for f in sorted(glob.glob(d + '/[0-9]*.md')):
        H = pages[f]; key = f[8:-3]; steps = {}; step = None
        for lvl, t, body in H[1:]:
            if lvl == 2:
                step = t; steps[t] = 0
                if t == 'Recall': steps[t] = len([x for x in body.split('\n---\n') if x.strip()])
            else:
                steps[step] += 1
                search.append([t, H[0][1], key, slug(t), plain(body)[:180], step])
        order = ['Start', 'Lesson', 'Examples', 'Remember', 'Recall']
        if [s for s in order if s in steps] != list(steps): bad.append(f'{f}: the parts must be {order}, in this order')
        if per[key] < 3: bad.append(f'{f}: fewer than 3 questions')
        words = len(plain(re.sub(r'(?s)\n## Examples\n.*?(?=\n## |\Z)', '', read(f))).split())
        unit['topics'].append(dict(path=key, title=H[0][1], sub=plain(H[0][2]), steps=steps, questions=per[key], minutes=max(5, round(words / 130 / 5) * 5)))
    for lvl, t, body in pages[d + '/unit.md'][1:]:
        if lvl == 3: search.append([t, unit['title'] + ', revision notes', d[8:] + '/notes', slug(t), plain(body)[:180], 'Notes'])
    units.append(unit)
for f in pages:
    if '/paper-' not in f:
        for lvl, t, body in pages[f][1:]:
            search.append([t, pages[f][0][1], 'read/' + f[8:-3], slug(t), plain(body)[:180], ''])

# ---- papers, and what the real papers asked
papers, asked = [], {}
recent = collections.Counter()
for f in sorted(glob.glob('papers/*.json')):
    P = json.loads(read(f)); i = os.path.basename(f)[:-5]
    for q in P['items']:
        if q not in bank: bad.append(f'{f}: question {q} does not exist')
    if len(set(P['items'])) != len(P['items']): bad.append(f'{f}: a question comes twice')
    if P['kind'] in ('unit', 'mock') and sum(not bank[q].get('test') for q in P['items'] if q in bank) > 5: bad.append(f'{f}: questions kept for tests need "test": true')
    papers.append({k: P[k] for k in ('title', 'kind', 'year', 'paper', 'unit', 'minutes') if k in P} | dict(id=i, count=len(P['items'])))
    for (n, link, _), q in zip(P.get('about', []), P['items']):
        path, _, a = (link or '/content/' + bank[q]['topic'] + '.md').partition('#')
        t = path[9:-3]
        if a and 'content/' + t + '.md' in anchors and a not in anchors['content/' + t + '.md']: bad.append(f'{f}: Q{n} points to a heading that does not exist: {t}#{a}')
        asked.setdefault(t, {}).setdefault(a, {}).setdefault(i, []).append(n)
        if P['year'] >= 2023: recent[t.split('/')[1]] += 1
total = sum(recent.values())
for u in units:
    u['share'] = 5 if u['paper'] == 1 else round(recent[u['path'].split('/')[1]] * 100 / total)
    for t in u['topics']:
        t['asked'] = sum(len(n) for a in asked.get(t['path'], {}).values() for n in a.values())
order = sorted((t['asked'] for u in units if u['paper'] == 2 for t in u['topics']), reverse=True)
for u in units:
    for t in u['topics']:
        if u['paper'] == 2: t['level'] = 1 if t['asked'] >= order[len(order) // 3] else 2 if t['asked'] >= order[len(order) * 2 // 3] else 3

# ---- links and pictures
def check(where, text):
    text = re.sub(r'(?s)```.*?```|`[^`\n]*`', '', text)
    for u in re.findall(r'\]\(([^)\s]+)', text):
        if re.match(r'https?:|mailto:', u): continue
        path, _, a = u.partition('#')
        if u.startswith('#'): bad.append(f'{where}: write the full path in place of {u}'); continue
        if not path.startswith('/'): bad.append(f'{where}: links must start with "/": {u}'); continue
        path = path[1:]
        if not os.path.exists(path): bad.append(f'{where}: nothing at {u}')
        elif a and a not in anchors.get(path, ()): bad.append(f'{where}: no such heading: {u}')
for f in pages: check(f, read(f))
for q in bank.values(): check(q['id'], ' '.join([q['q'], q['why'], q.get('passage', ''), *q['options']]))
facts = json.loads(read('content/topic-facts.json'))
for k, v in facts.items():
    if not os.path.exists(f'content/{k}.md'): bad.append(f'topic-facts.json: no topic {k}')
    check('topic-facts.json', v.get('syllabus', '') + v.get('note', ''))
    for p in v.get('official', {}):
        if not os.path.exists(f'content/papers/{p}.md'): bad.append(f'topic-facts.json: no page for {p}')
for f in glob.glob('papers/*.json'): P = json.loads(read(f)); check(f, P.get('real', '') + P.get('note', ''))

if bad:
    print('\n'.join(bad[:60])); sys.exit(f'{len(bad)} problems')
os.makedirs('data', exist_ok=True)
save = lambda n, d: open(f'data/{n}.json', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n')
save('index', dict(units=units, papers=papers, questions=len(bank)))
save('asked', asked)
save('search', search)
print(f"{sum(len(u['topics']) for u in units)} topics, {len(bank)} questions, {len(papers)} papers, {len(search)} search entries. All links work.")
