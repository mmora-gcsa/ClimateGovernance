// /api/noticias · Radar de noticias de Climate Governance Essentials (iDirectores)
// Función serverless de Vercel (Node 20+). Busca noticias recientes en el RSS de Bing Noticias,
// filtra por relevancia para boards, toma la imagen de portada (og:image) de cada artículo
// y guarda el resultado en la caché de Vercel durante 6 horas.
//
// Variables de entorno (opcionales):
//   NOTICIAS_QUERIES  búsquedas separadas por "|" (reemplazan las de abajo)
//   NOTICIAS_MAX      número de noticias (por defecto 12)
//   NOTICIAS_DIAS     antigüedad máxima en días (por defecto 30)

const QUERIES = [
  '"riesgo climático"', '"NIIF S2" OR "NIIF S1" OR ISSB', '"finanzas sostenibles"', '"taxonomía verde"',
  '"gobierno corporativo" sostenibilidad clima', '"transición energética" empresas', 'CSRD sostenibilidad Omnibus',
  '"bonos verdes"', 'COP clima acuerdo', 'Superfinanciera OR CMF OR CNBV OR CVM clima sostenibilidad'
];
const KEY = /clim|sostenib|\besg\b|\basg\b|niif s|issb|emisi[oó]n|carbon|taxonom|tcfd|csrd|transici[oó]n energ|net zero|cero neto|bonos? verde|finanzas verdes|\bcop ?\d|descarboniz|biodivers|riesgo f[ií]sico|sequ[ií]a|el niño|inundaci|ola de calor|renovable/i;
const EXC = /bancos? de alimentos|f[uú]tbol|hor[oó]scopo|receta|ganador|premio|award|wins|rating|\bcdp\b|score|sorteo|loter/i;
const UA = 'Mozilla/5.0 (compatible; iDirectoresNoticias/1.0; +https://climategovernance.vercel.app)';

const ent = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&').trim();
const tag = (xml, name) => { const m = xml.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i')); return m ? ent(m[1]) : ''; };

async function get(url, ms, max) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, {headers: {'user-agent': UA, accept: 'text/html,application/xhtml+xml,application/rss+xml,*/*'}, redirect: 'follow', signal: ctl.signal});
    if (!r.ok || !r.body) return '';
    const reader = r.body.getReader(), dec = new TextDecoder(); let out = '';
    while (out.length < max) { const {value, done} = await reader.read(); if (done) break; out += dec.decode(value, {stream: true}); }
    try { reader.cancel(); } catch (e) {}
    return out;
  } catch (e) { return ''; } finally { clearTimeout(t); }
}

function parseRss(xml) {
  const out = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const it = m[1]; let link = tag(it, 'link');
    try { const p = new URL(link).searchParams.get('url'); if (p) link = p; } catch (e) {}
    out.push({title: tag(it, 'title'), url: link, date: new Date(tag(it, 'pubDate')), source: tag(it, 'News:Source'), image: tag(it, 'News:Image')});
  }
  return out;
}

function ogImage(html, base) {
  const m = html.match(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["'][^>]*>/i);
  if (!m) return '';
  const c = m[0].match(/content=["']([^"']+)["']/i); if (!c) return '';
  try { const u = new URL(ent(c[1]), base); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch (e) { return ''; }
}

module.exports = async (req, res) => {
  const queries = (process.env.NOTICIAS_QUERIES || '').split('|').map(s => s.trim()).filter(Boolean);
  const Q = queries.length ? queries : QUERIES;
  const MAX = +process.env.NOTICIAS_MAX || 12, DIAS = +process.env.NOTICIAS_DIAS || 30;
  const feeds = await Promise.all(Q.map(q => get('https://www.bing.com/news/search?format=rss&setlang=es&cc=CO&qft=' +
    encodeURIComponent('sortbydate="1"') + '&q=' + encodeURIComponent(q), 6000, 400000)));
  const seen = new Set(), items = [];
  for (const xml of feeds) for (const it of parseRss(xml)) {
    if (!it.title || !it.url || isNaN(it.date)) continue;
    if (!KEY.test(it.title) || EXC.test(it.title)) continue;
    if (Date.now() - it.date > DIAS * 864e5) continue;
    const k = it.title.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '').slice(0, 48);
    if (seen.has(k)) continue; seen.add(k); items.push(it);
  }
  items.sort((a, b) => b.date - a.date);
  const top = items.slice(0, MAX);
  // Selección editorial (noticias.json del mismo sitio): se completa la imagen de portada cuando falta.
  let curated = [];
  try {
    const host = req.headers && (req.headers['x-forwarded-host'] || req.headers.host);
    if (host) { const txt = await get('https://' + host + '/noticias.json', 4000, 200000); curated = (JSON.parse(txt).items || []).slice(0, 24); }
  } catch (e) { curated = []; }
  await Promise.all([...top, ...curated].map(async it => { if (!it.image && it.url) { const html = await get(it.url, 3500, 250000); it.image = ogImage(html, it.url); } }));
  res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
  res.status(200).json({updated: new Date().toISOString(), curated, items: top.map(it => ({title: it.title, url: it.url, source: it.source, date: it.date.toISOString().slice(0, 10), image: it.image || ''}))});
};
module.exports._test = {parseRss, ogImage, KEY, EXC};
