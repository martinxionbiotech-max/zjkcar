// Markdown negotiation for zjkcar.com.
// HTML stays canonical; an explicit `Accept: text/markdown` gets the
// generated Markdown sidecar under /markdown/, using the same public URL.
// Wildcards and q=0 never trigger Markdown.
// `env.ASSETS.fetch` reads the static asset store directly, so there is no
// request recursion back into this middleware.

const MD_TYPE = 'text/markdown; charset=utf-8';

function parseAccept(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(',')) {
    const seg = part.trim().split(';');
    const type = seg[0].trim().toLowerCase();
    if (!type) continue;
    let q = 1;
    for (const s of seg.slice(1)) {
      const i = s.indexOf('=');
      if (i < 0) continue;
      if (s.slice(0, i).trim().toLowerCase() !== 'q') continue;
      const n = Number.parseFloat(s.slice(i + 1).trim());
      if (!Number.isNaN(n)) q = n;
    }
    if (!(type in out)) out[type] = q;
  }
  return out;
}

// Markdown wins only when explicitly named with q > 0 and q >= text/html.
// Equal q means the client explicitly named Markdown, so Markdown wins.
function wantsMarkdown(header) {
  const q = parseAccept(header);
  const md = q['text/markdown'];
  if (md === undefined || md <= 0) return false;
  const html = q['text/html'] ?? q['*/*'] ?? 0;
  return md >= html;
}

function markdownPath(pathname) {
  if (pathname.endsWith('.md')) return pathname;
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean ? `/markdown/${clean}/index.md` : '/markdown/index.md';
}

function isHtmlPath(pathname, contentType) {
  if (contentType && contentType.toLowerCase().includes('text/html')) return true;
  return pathname === '/' || pathname.endsWith('/') || pathname.endsWith('.html');
}

function addVary(res, linkPath, origin) {
  const headers = new Headers(res.headers);
  const vary = headers.get('Vary') || '';
  if (!vary.toLowerCase().split(',').map((s) => s.trim()).includes('accept')) {
    headers.set('Vary', vary ? `${vary}, Accept` : 'Accept');
  }
  if (linkPath) {
    const link = `<${new URL(linkPath, origin).toString()}>; rel="alternate"; type="text/markdown"`;
    const existing = headers.get('Link');
    headers.set('Link', existing ? `${existing}, ${link}` : link);
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

async function assetExists(env, url, path) {
  try {
    const r = await env.ASSETS.fetch(new Request(new URL(path, url), { method: 'HEAD' }));
    return r.ok;
  } catch { return false; }
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
  if (pathname.includes('..')) return env.ASSETS.fetch(request);

  const mdPath = markdownPath(pathname);
  const directMd = pathname.endsWith('.md');

  if (directMd) {
    const asset = await env.ASSETS.fetch(new Request(url));
    if (!asset.ok) return asset;
    const headers = new Headers(asset.headers);
    headers.set('Content-Type', MD_TYPE);
    headers.set('Vary', 'Accept');
    headers.set('Cache-Control', 'no-store');
    return new Response(request.method === 'HEAD' ? null : asset.body, { status: 200, headers });
  }

  if (wantsMarkdown(request.headers.get('Accept') || '')) {
    const md = await env.ASSETS.fetch(new Request(new URL(mdPath, url)));
    if (md.ok) {
      const headers = new Headers(md.headers);
      headers.set('Content-Type', MD_TYPE);
      headers.set('Vary', 'Accept');
      headers.set('Cache-Control', 'no-store');
      headers.set('Link', `<${url.toString()}>; rel="canonical"`);
      return new Response(request.method === 'HEAD' ? null : md.body, { status: 200, headers });
    }
  }

  const res = await env.ASSETS.fetch(new Request(url));
  if (!isHtmlPath(pathname, res.headers.get('Content-Type'))) return res;
  const exists = await assetExists(env, url, mdPath);
  return addVary(res, exists ? mdPath : null, url);
}
