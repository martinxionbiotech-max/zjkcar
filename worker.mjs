// Workers Static Assets entry: serve /markdown/… twins when the client sends
// Accept: text/markdown; everything else goes to the static asset store.
// Requires wrangler.jsonc: assets.binding=ASSETS, assets.run_worker_first=true.
const MD_TYPE = 'text/markdown; charset=utf-8';

function withVary(res) {
  const h = new Headers(res.headers);
  h.set('Vary', 'Accept');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const accept = (request.headers.get('accept') || '').toLowerCase();
    const method = request.method;

    if ((method === 'GET' || method === 'HEAD') && accept.includes('text/markdown') && !/\.\w+$/.test(url.pathname)) {
      const clean = url.pathname.replace(/^\/+|\/+$/g, '');
      const mdPath = clean ? `/markdown/${clean}/index.md` : '/markdown/index.md';
      try {
        const md = await env.ASSETS.fetch(new URL(mdPath, url));
        if (md.ok) {
          const h = new Headers(md.headers);
          h.set('Content-Type', MD_TYPE);
          h.set('Vary', 'Accept');
          h.set('Cache-Control', 'public, max-age=300');
          h.set('X-Markdown-Negotiated', '1');
          h.set('Link', `<${url.toString()}>; rel="canonical"`);
          return new Response(method === 'HEAD' ? null : md.body, { status: 200, headers: h });
        }
      } catch {
        /* fall through to the normal asset response */
      }
    }

    return withVary(await env.ASSETS.fetch(request));
  },
};
