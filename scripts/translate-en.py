#!/usr/bin/env python3
import os, re, sys, json, time, requests
from pathlib import Path

SRC = Path('src/content/articles')
OUT = Path('src/content/articles-en')
OUT.mkdir(parents=True, exist_ok=True)
API = 'https://api.deepseek.com/chat/completions'
KEY = os.environ.get('DEEPSEEK_API_KEY', '')
if not KEY:
    print('ERROR: DEEPSEEK_API_KEY not set', flush=True)
    sys.exit(1)

SYSTEM = """You are a senior Chinese-to-English travel editor for an outdoor transport website.
Translate the supplied Chinese Markdown into natural, concise English.
Rules:
- Preserve every Markdown heading level, list, table, blockquote, link destination, image path and URL exactly.
- Do not add or remove sections.
- Keep Chinese place names in pinyin/English where natural.
- Keep the meaning of the Author's Take and Disclosure; do not invent facts.
- Return ONLY valid JSON with keys: title, description, body.
- body must be the complete translated Markdown body, without frontmatter or code fences."""

def call(title, desc, body, retries=3):
    payload = {
        'model': 'deepseek-chat',
        'messages': [
            {'role': 'system', 'content': SYSTEM},
            {'role': 'user', 'content': json.dumps({'title': title, 'description': desc, 'body': body}, ensure_ascii=False)},
        ],
        'temperature': 0.2,
        'max_tokens': 8192,
    }
    for attempt in range(retries):
        try:
            r = requests.post(API, headers={'Authorization': f'Bearer {KEY}', 'Content-Type': 'application/json'}, json=payload, timeout=240)
            if r.status_code == 200:
                content = r.json()['choices'][0]['message']['content'].strip()
                if content.startswith('```'):
                    content = re.sub(r'^```(?:json)?\s*', '', content)
                    content = re.sub(r'\s*```$', '', content)
                return json.loads(content)
            print('HTTP', r.status_code, r.text[:160], flush=True)
        except Exception as e:
            print('RETRY', attempt + 1, str(e)[:160], flush=True)
        time.sleep(3 + attempt * 3)
    return None

files = sorted(SRC.glob('*.md'))
if '--limit' in sys.argv:
    files = files[:int(sys.argv[sys.argv.index('--limit') + 1])]
for i, p in enumerate(files, 1):
    s = p.read_text()
    m = re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$', s, re.S)
    if not m:
        continue
    fm_text, body = m.group(1), m.group(2)
    # minimal YAML parsing for the fields we need
    def val(key):
        mm = re.search(rf'(?m)^{key}:\s*(.*)$', fm_text)
        return mm.group(1).strip().strip('"').strip("'") if mm else ''
    title, desc, slug, typ = val('title'), val('description'), val('slug'), val('type')
    if not slug:
        print('SKIP no slug', p.name, flush=True); continue
    print(f'[{i}/{len(files)}] {slug}', flush=True)
    out = call(title, desc, body)
    if not out:
        print('FAILED', slug, flush=True); continue
    # keep original structural fields, use translated title/description/body
    new_fm = {
        'title': out.get('title', title),
        'description': out.get('description', desc),
        'slug': slug,
        'type': typ or 'guide',
        'date': '2026-12-06',
        'lang': 'en',
    }
    target = OUT / p.name
    target.write_text('---\n' + json.dumps(new_fm, ensure_ascii=False, indent=2) + '\n---\n\n' + out.get('body', body).strip() + '\n')
    time.sleep(0.6)
print('DONE', len(list(OUT.glob('*.md'))), flush=True)
