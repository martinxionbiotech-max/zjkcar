#!/usr/bin/env python3
import os, re, json, time, requests
from pathlib import Path

API = "https://api.deepseek.com/chat/completions"
token = os.environ["DEEPSEEK_API_KEY"]
files = sorted(Path("src/content/articles-en").glob("*.md"))
records = []
for p in files:
    s = p.read_text()
    fm = re.match(r"^---\s*\n(.*?)\n---", s, re.S).group(1)
    def val(key):
        m = re.search(rf'"{key}":\s*"([^"]*)"', fm)
        return m.group(1) if m else ""
    records.append({
        "file": p.name,
        "slug": val("slug"),
        "title": val("title"),
        "description": val("description"),
    })

SYSTEM = """You are a senior English travel editor. Rewrite each page title and meta description in natural, specific English for an outdoor transport website.
Rules:
- Title Case for titles.
- Title: <=58 characters, no trailing punctuation fragments, no duplicate titles.
- Description: one complete sentence, <=155 characters, no truncation.
- Preserve the place, activity and transport intent.
- Use US spelling.
- Do not invent facts.
Return ONLY a JSON array of objects with keys slug, title, description."""

def rewrite(batch):
    payload = {
        "model": "deepseek-chat",
        "messages": [
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": json.dumps(batch, ensure_ascii=False)},
        ],
        "temperature": 0.3,
        "max_tokens": 5000,
    }
    for attempt in range(3):
        try:
            r = requests.post(API, headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"}, json=payload, timeout=180)
            if r.status_code == 200:
                text = r.json()["choices"][0]["message"]["content"].strip()
                text = re.sub(r"^```(?:json)?\s*", "", text)
                text = re.sub(r"\s*```$", "", text)
                return json.loads(text)
            print("HTTP", r.status_code, flush=True)
        except Exception as e:
            print("RETRY", str(e)[:120], flush=True)
        time.sleep(3 + attempt * 3)
    return None

def clip(text, n):
    text = " ".join(str(text).split())
    if len(text) <= n:
        return text
    return text[:n].rsplit(" ", 1)[0].rstrip(" .,;:-")

rewritten = {}
for start in range(0, len(records), 15):
    batch = records[start:start + 15]
    print(f"batch {start + 1}-{start + len(batch)}", flush=True)
    result = rewrite(batch)
    if not result:
        print("batch failed", flush=True)
        continue
    for item in result:
        if isinstance(item, dict) and item.get("slug"):
            rewritten[item["slug"]] = item

for p in files:
    s = p.read_text()
    fm = re.match(r"^---\s*\n(.*?)\n---", s, re.S).group(1)
    slug_match = re.search(r'"slug":\s*"([^"]*)"', fm)
    if not slug_match:
        continue
    item = rewritten.get(slug_match.group(1))
    if not item:
        continue
    title = clip(item.get("title", ""), 58)
    desc = clip(item.get("description", ""), 155)
    if not title or not desc:
        continue
    s = re.sub(r'"title":\s*"(?:\\.|[^"])*"', '"title": ' + json.dumps(title, ensure_ascii=False), s, count=1)
    s = re.sub(r'"description":\s*"(?:\\.|[^"])*"', '"description": ' + json.dumps(desc, ensure_ascii=False), s, count=1)
    p.write_text(s)

print("rewritten", len(rewritten), "of", len(files), flush=True)
