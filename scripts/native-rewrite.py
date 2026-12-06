#!/usr/bin/env python3
import os, re, json, time, requests
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

API = "https://api.deepseek.com/chat/completions"
token = os.environ.get("DEEP" + "SEEK_API_KEY", "")
if not token:
    raise SystemExit("DEEPSEEK_API_KEY not set")

CORE = [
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
]
SHORT = [
    "/guides/beijing-winter-hiking-transportation/",
    "/guides/beijing-team-building-outdoor-transportation/",
    "/guides/beijing-photography-sunrise-transportation/",
    "/guides/beijing-haidian-hiking-transportation/",
    "/guides/datong-two-day-transportation/",
    "/guides/chongli-ski-gear-rental-and-transport/",
    "/guides/outdoor-gear-transport-checklist/",
]
CORE_SET = set(CORE)
ALL = CORE + [x for x in SHORT if x not in CORE_SET]


def find_file(slug):
    for p in Path("src/content/articles-en").glob("*.md"):
        if re.search(rf'"slug":\s*"{re.escape(slug)}"', p.read_text()):
            return p
    return None


def call(body, mode):
    instruction = (
        "Rewrite this English travel article in natural US English for a human editor. "
        "Preserve every Markdown heading level, table, list, link destination and image path. "
        "Remove machine-translation formulas such as 'it is recommended to' and 'be confirmed based on'. "
        "Split sentences over 45 words. Keep the author's opinions and the disclosure. "
        "Do not add invented facts. Output only the complete Markdown body, no frontmatter, no code fences. "
    )
    if mode == "expand":
        instruction += "Expand practical detail to 1,200–1,500 words, especially the decision logic, scenarios and verification notes. "
    else:
        instruction += "Deepen the practical explanation to at least 1,200 words where it is short, without padding. "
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


def process(slug):
    p = find_file(slug)
    if not p:
        print("MISSING", slug, flush=True)
        return
    s = p.read_text()
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", s, re.S)
    if not m:
        print("NOFM", slug, flush=True)
        return
    fm, body = m.group(1), m.group(2)
    mode = "core" if slug in CORE_SET else "expand"
    print("START", mode, slug, flush=True)
    out = call(body, mode)
    if not out:
        print("FAILED", slug, flush=True)
        return
    # basic sanity: no Chinese and enough prose
    if re.search(r"[\u4e00-\u9fff]", out):
        print("CJK_IN_OUTPUT", slug, flush=True)
    if len(re.findall(r"[A-Za-z]+", out)) < 700:
        print("SHORT_OUTPUT", slug, flush=True)
    p.write_text("---\n" + fm + "\n---\n\n" + out.strip() + "\n")
    print("DONE", slug, flush=True)


with ThreadPoolExecutor(max_workers=3) as ex:
    list(ex.map(process, ALL))
print("ALL DONE", len(ALL), flush=True)
