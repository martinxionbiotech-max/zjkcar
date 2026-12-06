#!/usr/bin/env python3
import os, re, sys, json, time, requests
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
SRC=Path('src/content/articles'); OUT=Path('src/content/articles-en'); OUT.mkdir(parents=True,exist_ok=True)
API='https://api.deepseek.com/chat/completions'; KEY=os.environ.get('DEEPSEEK_API_KEY','')
if not KEY: print('NO KEY'); sys.exit(1)
SYSTEM='''You are a senior Chinese-to-English travel editor for an outdoor transport website. Translate the supplied Chinese Markdown into natural, concise English. Preserve every Markdown heading level, list, table, blockquote, link destination, image path and URL exactly. Do not add or remove sections. Output ONLY the translated Markdown, no code fences and no commentary.'''
def req(messages, max_tokens=4096):
    for attempt in range(3):
        try:
            r=requests.post(API,headers={'Authorization':f'Bearer {KEY}','Content-Type':'application/json'},json={'model':'deepseek-chat','messages':messages,'temperature':0.2,'max_tokens':max_tokens},timeout=240)
            if r.status_code==200:
                t=r.json()['choices'][0]['message']['content'].strip()
                t=re.sub(r'^```(?:markdown)?\s*','',t); t=re.sub(r'\s*```$','',t)
                return t
            print('HTTP',r.status_code,r.text[:120],flush=True)
        except Exception as e: print('ERR',str(e)[:120],flush=True)
        time.sleep(3+attempt*3)
    return None
def meta(title,desc):
    text=f'TITLE: {title}\nDESCRIPTION: {desc}'
    out=req([{'role':'system','content':'Translate this Chinese title and description into natural English. Return exactly two lines: TITLE: ... and DESCRIPTION: ...'},{'role':'user','content':text}],300)
    if not out: return title,desc
    tm=re.search(r'(?im)^TITLE:\s*(.+)$',out); dm=re.search(r'(?im)^DESCRIPTION:\s*(.+)$',out)
    return (tm.group(1).strip() if tm else title, dm.group(1).strip() if dm else desc)
def clip(s, n):
    s=' '.join(str(s).split())
    if len(s)<=n: return s
    return s[:n].rsplit(' ',1)[0].rstrip(' .,;:-')

def chunks(text, limit=2800):
    paras=text.split('\n\n'); out=[]; cur=''
    for p in paras:
        if len(cur)+len(p)+2>limit and cur.strip(): out.append(cur); cur=p
        else: cur=(cur+'\n\n'+p).strip() if cur else p
    if cur.strip(): out.append(cur)
    return out
files=[p for p in sorted(SRC.glob('*.md')) if not (OUT/p.name).exists()]
workers=4
if '--limit' in sys.argv: files=files[:int(sys.argv[sys.argv.index('--limit')+1])]
def one(p):
    s=p.read_text(); m=re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$',s,re.S)
    if not m: return
    fm,body=m.group(1),m.group(2)
    def val(k):
        mm=re.search(rf'(?m)^{k}:\s*(.*)$',fm); return mm.group(1).strip().strip('"').strip("'") if mm else ''
    title,desc,slug,typ=val('title'),val('description'),val('slug'),val('type')
    if not slug: return
    print(f'START {slug}',flush=True)
    tt,dd=meta(title,desc)
    parts=[]
    for j,ch in enumerate(chunks(body)):
        out=req([{'role':'system','content':SYSTEM},{'role':'user','content':ch}],4096)
        if out is None:
            print('FAIL CHUNK',slug,j,flush=True); return
        parts.append(out.strip()); time.sleep(.4)
    if not parts: return
    eb='\n\n'.join(parts); tt,dd=clip(tt,60),clip(dd,160)
    data={'title':tt,'description':dd,'slug':slug,'type':typ or 'guide','date':'2026-12-06','lang':'en'}
    (OUT/p.name).write_text('---\n'+json.dumps(data,ensure_ascii=False,indent=2)+'\n---\n\n'+eb.strip()+'\n')
    print(f'DONE {slug}',flush=True)

with ThreadPoolExecutor(max_workers=workers) as ex:
    list(ex.map(one,files))
print('DONE ALL',len(list(OUT.glob('*.md'))),flush=True)
