import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const sitemapFile = path.join(dist, 'sitemap-0.xml');
if (!fs.existsSync(sitemapFile)) process.exit(0);

const xml = fs.readFileSync(sitemapFile, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

function routeToFile(url) {
  const pathname = new URL(url).pathname.replace(/\/+$/, '') || '/';
  return pathname === '/' ? path.join(dist, 'index.html') : path.join(dist, pathname, 'index.html');
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function extract(html) {
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] || '');
  let body = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  body = body
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, '')
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, '')
    .replace(/<header\b[\s\S]*?<\/header>/gi, '')
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, '')
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n')
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
    .replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, '\n$1\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+/g, ' ')
    .trim();
  return { title, description, body: decode(body) };
}

const records = [];
for (const url of urls) {
  const file = routeToFile(url);
  if (!fs.existsSync(file)) continue;
  const { title, description, body } = extract(fs.readFileSync(file, 'utf8'));
  const route = new URL(url).pathname;
  records.push({ url, route, title, description, body });
}

const header = '# ZJK Outdoor Transit\n\n> Beijing, Zhangjiakou, Chongli, Bashang and Datong outdoor travel transport planning.\n\n';
const llms = [header, '## Pages\n'];
for (const r of records) {
  llms.push(`- [${r.title}](${r.url})${r.description ? ` — ${r.description}` : ''}`);
}
llms.push('');
llms.push('## Markdown copies');
llms.push('');
llms.push('- Every page has a Markdown copy at https://zjkcar.com/markdown/<path>/index.md (root: https://zjkcar.com/markdown/index.md), served as text/markdown; charset=utf-8.');
llms.push('- Send Accept: text/markdown to a page URL to receive that Markdown directly. HTML pages declare the copy with <link rel="alternate" type="text/markdown">.');
llms.push('');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms.join('\n') + '\n');

const full = records.map((r) => `# ${r.title}\n\nURL: ${r.url}\n\n${r.description ? `Description: ${r.description}\n\n` : ''}${r.body}`).join('\n\n---\n\n');
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n');

for (const r of records) {
  const cleanRoute = r.route.replace(/^\/|\/$/g, '');
  const target = path.join(dist, 'markdown', cleanRoute, 'index.md');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `# ${r.title}\n\n${r.description ? `${r.description}\n\n` : ''}${r.body}\n`);
}

console.log(`[aio] pages=${records.length} llms=${fs.statSync(path.join(dist, 'llms.txt')).size} full=${fs.statSync(path.join(dist, 'llms-full.txt')).size}`);
