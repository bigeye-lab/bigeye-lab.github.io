// Optional Cloudflare Worker. Bind a D1 database as DB and set SITE_ORIGIN.
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (!env.SITE_ORIGIN || origin !== env.SITE_ORIGIN) {
      return new Response('Unknown origin', {status: 403});
    }
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Cache-Control': 'no-store',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers});
    if (request.method !== 'POST') return new Response('POST required', {status: 405, headers});
    const id = (await request.text()).trim();
    if (!/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(id)) {
      return new Response('Invalid visitor identifier', {status: 400, headers});
    }
    const [, result] = await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO visitors (id) VALUES (?)').bind(id),
      env.DB.prepare('SELECT COUNT(*) AS count FROM visitors')
    ]);
    return Response.json({count: result.results[0].count}, {headers});
  }
};

