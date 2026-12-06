#!/usr/bin/env python3
import os, re, json, time, requests
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

API = "https://api.deepseek.com/chat/completions"
token = os.environ.get("DEEP" + "SEEK_API_KEY", "")
if not token:
    raise SystemExit("DEEPSEEK_API_KEY not set")

CORE = {
    "/guides/beijing-ski-transportation/",
    "/guides/chongli-ski-resort-transfer/",
    "/guides/chongli-ski-resorts-comparison/",
    "/guides/beijing-hiking-routes-transportation/",
    "/guides/beijing-huairou-hiking-transportation/",
    "/guides/bashang-grassland-transportation/",
    "/guides/datong-transportation/",
    "/guides/beijing-family-outdoor-transportation/",
    "/guides/outdoor-safety-and-insurance/",
    "/services/beijing-ski-charter/",
    "/guides/beijing-winter-hiking-transportation/",
    "/guides/beijing-team-building-outdoor-transportation/",
    "/guides/beijing-photography-sunrise-transportation/",
    "/guides/beijing-haidian-hiking-transportation/",
    "/guides/datong-two-day-transportation/",
    "/guides/chongli-ski-gear-rental-and-transport/",
    "/guides/outdoor-gear-transport-checklist/",
}
FILES = sorted(Path("src/content/articles-en").glob("*.md"))

def slug_of(p):
    m = re.search(r'"slug":\s*"([^"]*)"', p.read_text())
    return m.group(1) if m else ""

TODO = [p for p in FILES if slug_of(p) not in CORE]

def call(body):
    instruction = (
        "Rewrite this English travel article in natural US English for a human editor. "
        "Preserve every Markdown heading level, table, list, link destination and image path. "
        "Remove machine-translation formulas such as 'it is recommended to' and 'be confirmed based on'. "
        "Split sentences over 45 words. Keep the author's opinions and the disclosure. "
        "Do not add invented facts. Deepen practical explanation where it is thin. "
        "Output only the complete Markdown body, no frontmatter, no code fences."
    )
    payload = {
        "model": "deepseek-chat",
        "messages": [
            {"role": "system", "content": "You are a senior English travel editor."},
            {"role": "user", "content": instruction + "\n\n" + body},
        ],
        "temperature": 0.3,
        "max_tokens": 8192,
    }
    for attempt in range(3):
        try:
            r = requests.post(API, headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"}, json=payload, timeout=300)
            if r.status_code == 200:
                text = r.json()["choices"][0]["message"]["content"].strip()
                text = re.sub(r"^```(?:markdown)?\s*", "", text)
                text = re.sub(r"\s*```$", "", text)
                return text
            print("HTTP", r.status_code, flush=True)
        except Exception as e:
            print("RETRY", str(e)[:120], flush=True)
        time.sleep(4 + attempt * 4)
    return None

def process(p):
    s = p.read_text()
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", s, re.S)
    if not m:
        return
    fm, body = m.group(1), m.group(2)
    slug = slug_of(p)
    print("START", slug, flush=True)
    out = call(body)
    if not out:
        print("FAILED", slug, flush=True)
        return
    if re.search(r"[\u4e00-\u9fff]", out):
        print("CJK", slug, flush=True)
    p.write_text("---\n" + fm + "\n---\n\n" + out.strip() + "\n")
    print("DONE", slug, flush=True)

print("TODO", len(TODO), flush=True)
with ThreadPoolExecutor(max_workers=3) as ex:
    list(ex.map(process, TODO))
print("ALL DONE", flush=True)
