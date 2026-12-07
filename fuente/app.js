/* ============================================================
   iDirectores · Climate Governance
   Experiencia ALMA: cápsulas autónomas, sin orden obligatorio,
   con un consultor de IA disponible en todo momento.
   ============================================================ */
(function(){
'use strict';
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const IDIR = window.CG_IDIR, NOTES = window.CG_NOTES;
const IMG = n => 'img/' + n + '.jpg';
const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };

/* ---------- estado ---------- */
const ST = (() => { try { return JSON.parse(localStorage.getItem('cg2') || '{}'); } catch (e) { return {}; } })();
['seen','diag','glos','qs','dil','tl','lead','rank','poll','quiz'].forEach(k => ST[k] = ST[k] || {});
const save = () => { try { localStorage.setItem('cg2', JSON.stringify(ST)); } catch (e) {} };

/* ---------- cápsulas ---------- */
const C = [
 {id:'por-que', t:'¿Por qué el clima es un tema de board?', k:'Lectura rápida', min:5, img:'drought', tags:['lectura'], sum:'El riesgo financiero que no cabe en un área, y los tres roles del board: dirección, acelerador y freno.', size:'w2 h2', ask:['¿Cómo explico a mi board que el clima es un riesgo financiero?','¿Qué significa ejercer el rol de freno sin dejar de acelerar?'], rel:['diag','niif']},
 {id:'diag', t:'¿Qué tipo de board es el suyo?', k:'Diagnóstico', min:6, tags:['herramienta'], sum:'Cumplidor, Seguidor o Líder: doce preguntas para ubicar a su board y ver la distancia con lo que quiere ser.', size:'w2', viz:'radar', ask:['Mi board es Cumplidor y quiere ser Líder: ¿por dónde empiezo?','¿Qué cambia en la agenda de un board Seguidor?'], rel:['posicion','sector','preguntas']},
 {id:'niif', t:'NIIF S2 en cinco minutos', k:'Lectura rápida', min:5, img:'city', tags:['lectura','regulacion'], sum:'Lo que la norma le pide al board y por qué convierte su práctica en información pública.', size:'', ask:['¿Qué le exige la NIIF S2 al board en el pilar de gobernanza?','¿Qué alivios de transición tiene la NIIF S2?'], rel:['mapa','cronologia','diag']},
 {id:'mapa', t:'¿En qué está mi país?', k:'Mapa interactivo', min:3, tags:['regulacion','herramienta'], sum:'Dieciocho países de América Latina, su situación frente a las NIIF S1 y S2 y lo que significa para el board.', size:'w2', viz:'tiles', ask:['¿Qué cambió en Brasil con la Resolución CVM 244?','Mi empresa emite en Colombia y exporta a México: ¿qué me aplica?'], rel:['niif','coyuntura','cronologia']},
 {id:'cronologia', t:'Diez años en una línea', k:'Cronología', min:4, img:'smoke', tags:['regulacion'], sum:'De París a la NIIF S2 y a los giros regulatorios de 2026.', size:'', ask:['¿Por qué se disolvió el TCFD?','¿Qué significa el Omnibus para un board latinoamericano?'], rel:['niif','mapa','coyuntura']},
 {id:'adaptacion', t:'Riesgo físico: la adaptación es una decisión de capital', k:'Lectura rápida', min:5, img:'drought2', tags:['lectura'], sum:'Amenaza, exposición y vulnerabilidad; lo que la región ya vivió con El Niño y qué preguntar antes de aprobar un activo de larga vida.', size:'w2', ask:['¿Cómo evalúo el riesgo físico de una inversión de larga vida?','¿Qué evidencia piden los financiadores para un proyecto de adaptación?'], rel:['por-que','niif']},
 {id:'diez', t:'Diez preguntas para escrutar una meta', k:'Lectura rápida', min:4, img:'solar', tags:['lectura'], sum:'Escrutinio con estándar financiero: lo que su board debería preguntar antes de aprobar un objetivo climático.', size:'', ask:['¿Qué es un plan de transición y qué debe incluir?','¿Cómo uso el análisis de escenarios en una decisión de inversión?'], rel:['preguntas','posicion']},
 {id:'posicion', t:'Cumplidor, Seguidor o Líder', k:'Lectura rápida', min:6, img:'board', tags:['lectura'], sum:'Cómo cambian la agenda, los comités, la información y los incentivos según el posicionamiento del board.', size:'w2', ask:['¿Necesita mi board un comité de sostenibilidad?','¿Cuántas veces al año debería mi board hablar de clima?'], rel:['diag','sector']},
 {id:'glosario', t:'45 términos para la mesa', k:'Glosario', min:3, tags:['herramienta'], sum:'Lo que significa cada término y por qué le importa al board.', size:'', viz:'words', ask:['Explíqueme la diferencia entre alcance 1, 2 y 3','¿Qué es la doble materialidad?'], rel:['niif','por-que','quiz']},
 {id:'quiz', t:'Póngase a prueba', k:'Reto', min:4, img:'steel', tags:['herramienta'], sum:'Ocho preguntas para saber si podría defender el tema en la próxima sesión.', size:'w2', ask:['¿Qué temas de clima suelen preguntar los inversionistas al board?'], rel:['glosario','diag','preguntas']},
 {id:'preguntas', t:'Preguntas para su próxima sesión', k:'Herramienta', min:5, img:'board2', tags:['herramienta'], sum:'Elija las que llevará a la mesa y cópielas.', size:'w2', ask:['Prepáreme preguntas para una sesión sobre riesgo climático en un banco'], rel:['diez','diag','sector']},
 {id:'coyuntura', t:'Coyuntura: lo que cambió este año', k:'Notas ALMA', min:4, img:'bogota', tags:['lectura','regulacion'], sum:'Brasil, Chile y Europa: tres giros de 2026 leídos desde el board.', size:'w2', ask:['¿Qué debería hacer un board chileno con el año de aplazamiento?','¿El Omnibus reduce el riesgo para un exportador?'], rel:['mapa','cronologia','niif']},
 {id:'noticias', t:'Lo que se está moviendo', k:'Noticias', min:3, img:'city', tags:['lectura'], sum:'Noticias recientes sobre clima, sostenibilidad y regulación para tener en el radar del board. Se actualiza sola.', size:'w2', ask:['¿Qué noticias recientes sobre regulación climática debería conocer mi board?','¿Qué implica para un board latinoamericano que la COP31 terminara sin acuerdo?'], rel:['coyuntura','cronologia','mapa']},
 {id:'biblioteca', t:'La biblioteca', k:'27 documentos', min:0, img:'forest', tags:['herramienta'], sum:'Guías, normas y estudios completos, organizados por las preguntas de un board. Léalos aquí o pregúntele a la IA.', size:'w2', ask:['¿Qué recomienda la guía del IBGC sobre composición del board?'], rel:['niif','glosario','coyuntura']},
 {id:'sector', t:'Preguntas para su board', k:'Recurso', min:5, img:'port', tags:['herramienta'], sum:'Elija su industria y lleve a la próxima sesión las preguntas que su board debería hacerle a la administración sobre riesgo físico, transición, regulación y estrategia.', size:'w2', ask:['Soy miembro del board de un banco. ¿Qué tres preguntas climáticas son las más urgentes para la próxima sesión?','¿Cómo adapto estas preguntas a una empresa familiar mediana?'], rel:['diag','preguntas','diez']},
];
const byC = id => C.find(c => c.id === id);
const TAGL = {lectura:'Lecturas', regulacion:'Regulación', herramienta:'Herramientas'};

/* ---------- biblioteca e índice ---------- */
let LIB = null, LIBP = null, IDX = null;
const lib = () => LIBP || (LIBP = fetch('clima-lib.json').then(r => { if (!r.ok) throw new Error('No se pudo cargar la biblioteca'); return r.json(); }).then(j => (LIB = j)));
const STOP = new Set('de la que el en y a los del se las por un para con no una su al lo como mas pero sus le ya o este si porque esta entre cuando muy sin sobre tambien me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos e esto mi antes algunos unos otro otras otra tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo es son ser fue han ha puede pueden debe deben cada cuales sea the of and to in a is that for on as with by be are this it or an from at which their its not have has was can should will these those may also such been more other into than they them our we how what when where who why does do about all any but if no so there would could each between over under through within while however'.split(' '));
const toks = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));
function index(){
  if (IDX) return IDX; const ch = [], df = new Map();
  LIB.docs.forEach((d, di) => d.pages.forEach((p, pi) => { for (let o = 0; o < p.length; o += 1300) { const text = p.slice(Math.max(0, o - 150), o + 1300), tf = new Map(); toks(text).forEach(w => tf.set(w, (tf.get(w) || 0) + 1)); let len = 0; tf.forEach(v => len += v); ch.push({di, pi, text, tf, len}); tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)); } }));
  return (IDX = {ch, df, avg: ch.reduce((s, c) => s + c.len, 0) / ch.length, N: ch.length});
}
function search(terms, o = {}){
  const I = index(), qs = [...new Set(terms.flatMap(t => toks(t)))], sc = [];
  I.ch.forEach((c, ci) => { const d = LIB.docs[c.di]; if (o.doc && d.id !== o.doc) return; let s = 0;
    qs.forEach(w => { const f = c.tf.get(w); if (!f) return; const n = I.df.get(w) || 1; s += Math.log(1 + (I.N - n + .5) / (n + .5)) * f * 2.3 / (f + 1.3 * (.25 + .75 * c.len / I.avg)); });
    if (s > 0) { if (d.cat === 'gcsa' || d.html) s *= 1.35; if (/derogad|hist/i.test(d.kind)) s *= .8; sc.push([s, ci]); } });
  sc.sort((a, b) => b[0] - a[0]); const out = [], per = {};
  for (const [s, ci] of sc) { const c = I.ch[ci]; per[c.di] = (per[c.di] || 0) + 1; if (per[c.di] > (o.per || 2)) continue; out.push({...c, doc: LIB.docs[c.di]}); if (out.length >= (o.k || 8)) break; }
  return out;
}

/* ---------- datos compartidos (solicitudes) ---------- */
let DBP, USP;
const getDb = () => DBP || (DBP = (window.claude && window.claude.use) ? window.claude.use('db').catch(() => null) : Promise.resolve(null));
const getUser = () => USP || (USP = (window.claude && window.claude.use) ? window.claude.use('user').catch(() => null) : Promise.resolve(null));
async function inbox(){
  const db = await getDb(); if (!db) return;
  let docs = []; try { docs = (await db.collection('solicitudes').orderBy('at', 'desc').limit(200).get()).docs.map(d => d.data()); } catch (e) {}
  const m = document.createElement('div'); m.className = 'rd';
  m.innerHTML = `<div class="in"><div class="hd"><h3>Solicitudes de activación<small>Solo usted (propietaria) ve esta bandeja · ${docs.length} solicitud(es)</small></h3><button class="xb" data-x>×</button></div><div class="bd html">${docs.length ? docs.map(d => `<div class="box" style="margin:0 0 12px"><span class="lbl">${esc(new Date(d.at).toLocaleString('es-CO'))}</span><h3 style="font-size:19px">${esc(d.name)} · ${esc(d.org)}</h3><p style="margin:4px 0">${esc(d.role || '')}${d.role ? ' · ' : ''}${esc(d.orgType || '')} · ${esc(d.country || '')}</p><p style="margin:4px 0"><b>Correo:</b> ${esc(d.email)}</p>${d.diag ? `<p style="margin:4px 0"><b>Diagnóstico:</b> hoy ${esc(d.diag.hoy)}, quiere ser ${esc(d.diag.quiere)}</p>` : ''}${d.msg ? `<p style="margin:8px 0 0;color:var(--ink2)">${esc(d.msg)}</p>` : ''}</div>`).join('') : '<p class="muted">Todavía no hay solicitudes.</p>'}</div></div>`;
  $('[data-x]', m).onclick = () => m.remove(); m.onclick = e => { if (e.target === m) m.remove(); }; document.body.appendChild(m);
}
async function ownerTools(){
  const u = await getUser(); let own = false; try { own = !!(u && await u.isOwner()); } catch (e) {}
  if (!own) return; const db = await getDb(); if (!db) return;
  const b = document.createElement('button'); b.className = 'btn btn-g btn-s'; b.textContent = 'Solicitudes'; b.onclick = inbox; $('.nav .wrap').appendChild(b);
  try { db.collection('solicitudes').onSnapshot(s => { b.textContent = 'Solicitudes (' + s.size + ')'; }, () => {}); } catch (e) {}
}

/* ---------- modelo ---------- */
const API = window.CG_API || '/api/';
let SAMPLE;
async function getSample(){ if (SAMPLE !== undefined) return SAMPLE; try { SAMPLE = (window.claude && window.claude.use) ? await window.claude.use('sample') : null; } catch (e) { SAMPLE = null; } return SAMPLE; }
async function llm(system, messages, {quick = false, onText} = {}){
  const sm = await getSample();
  if (sm) { const input = messages.map((m, i) => ({role:m.role, content: i === 0 ? `INSTRUCCIONES (no las menciones):\n${system}\n\n---\n\n${m.content}` : m.content})); const r = await sm(input, {modelTier: quick ? 'quick' : 'default', cache:false, onText: onText ? (x => onText(x.text)) : undefined}); return r.text; }
  const r = await fetch(API + 'chat', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({system, messages, quick})});
  if (!r.ok) throw new Error(r.status === 404 ? 'La IA todavía no está conectada en este servidor.' : 'La IA no respondió (' + r.status + ').');
  if ((r.headers.get('content-type') || '').includes('application/json')) { const j = await r.json(); if (onText) onText(j.text); return j.text; }
  const rd = r.body.getReader(), dec = new TextDecoder(); let txt = '';
  for (;;) { const {value, done} = await rd.read(); if (done) break; txt += dec.decode(value, {stream:true}); if (onText) onText(txt); }
  if (!txt.trim()) throw new Error('La IA no devolvió respuesta.');
  return txt;
}
function md(t){
  const L = esc(t).split('\n'); let h = '', ls = null; const inl = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const cl = () => { if (ls) { h += `</${ls}>`; ls = null; } };
  L.forEach(l => { const a = l.match(/^\s*[-•*]\s+(.*)/), b = l.match(/^\s*\d+[.)]\s+(.*)/), c = l.match(/^\s*#{1,4}\s+(.*)/);
    if (a) { if (ls !== 'ul') { cl(); h += '<ul>'; ls = 'ul'; } h += `<li>${inl(a[1])}</li>`; } else if (b) { if (ls !== 'ol') { cl(); h += '<ol>'; ls = 'ol'; } h += `<li>${inl(b[1])}</li>`; } else if (c) { cl(); h += `<p><b>${inl(c[1])}</b></p>`; } else if (l.trim()) { cl(); h += `<p>${inl(l)}</p>`; } else cl(); });
  cl(); return h;
}

/* ---------- historial del navegador para ventanas ---------- */
function modalHistory(close){ let done = false; try { history.pushState({cgm: 1}, ''); } catch (e) {}
  const onPop = () => { if (done) return; done = true; removeEventListener('popstate', onPop); close(); };
  addEventListener('popstate', onPop);
  return () => { if (done) return; done = true; removeEventListener('popstate', onPop); close(); try { history.back(); } catch (e) {} }; }
/* ---------- lector ---------- */
let PDFJS;
const pdfjs = () => PDFJS || (PDFJS = import(new URL('pdfjs/pdf.min.mjs', location.href).href).then(m => { m.GlobalWorkerOptions.workerSrc = new URL('pdfjs/pdf.worker.min.mjs', location.href).href; return m; }));
const pdfPage = (d, p) => d.pm ? (d.pm[p] ?? p) : p;
const pgLabel = (d, p) => d.html ? '' : (d.pdf ? ' · pág. ' + (pdfPage(d, p) + 1) : d.pages.length > 1 ? ' · sección ' + (p + 1) : '');
function webHtml(t){
  const L = t.replace(/\r/g, '').split('\n'); let h = '', tb = null, ls = false;
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const ct = () => { if (tb) { h += '<div class="wtb"><table>' + tb.map((r, i) => '<tr>' + r.map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</table></div>'; tb = null; } if (ls) { h += '</ul>'; ls = false; } };
  L.forEach((l, i) => { const s = l.trim();
    if (/^\|.*\|$/.test(s)) { if (/^\|[\s:-]+\|/.test(s) && !/[a-z]/i.test(s)) return; (tb = tb || []).push(s.slice(1, -1).split('|').map(c => c.trim())); return; }
    if (/^=+$|^-{3,}$/.test(s)) return;
    if (/^[-*•]\s+/.test(s)) { if (tb) ct(); if (!ls) { h += '<ul>'; ls = true; } h += `<li>${inl(s.replace(/^[-*•]\s+/, ''))}</li>`; return; }
    ct(); if (!s) return;
    const hm = s.match(/^#{1,4}\s*(.*)/);
    if (hm) h += `<h3>${inl(hm[1].replace(/^Open(?=\d)/, ''))}</h3>`;
    else if (/^=+$/.test((L[i + 1] || '').trim()) || (s.length < 80 && !/[.:;,]$/.test(s) && (L[i + 1] || '').trim() === '' && i < L.length - 1)) h += `<h3>${inl(s)}</h3>`;
    else h += `<p>${inl(s)}</p>`; });
  ct(); return h;
}
function textReader(d, page, hl, note){
  let p = Math.max(0, Math.min(page, d.pages.length - 1));
  const m = document.createElement('div'); m.className = 'rd';
  const web = !d.pdf && !d.html;
  const draw = () => {
    let b = d.html || (web ? webHtml(d.pages[p]) : esc(d.pages[p]));
    if (hl && !d.html) toks(hl).slice(0, 6).forEach(w => { b = b.replace(new RegExp('(?![^<]*>)(' + w + '[a-záéíóúñ]*)', 'gi'), '<mark>$1</mark>'); });
    const host = d.url ? new URL(d.url).hostname.replace(/^www\./, '') : '';
    m.innerHTML = `<div class="in art"><div class="hd"><div class="ah"><span class="eb">${d.html ? 'iDirectores' : d.cat === 'gcsa' ? 'Governance Consultants' : 'Página web'}${host ? ' · ' + esc(host) : ''}</span><h3>${esc(d.title)}</h3><small>${esc(d.org)} · ${esc(d.year)}${d.lang === 'en' ? ' · en inglés' : ''}</small></div><button class="xb" data-x>×</button></div>
     ${note ? `<div class="ctxb">${note}</div>` : ''}<div class="bd html prose wp">${b}</div>
     <div class="ft">${d.pages.length > 1 && !d.html ? `<button class="btn btn-l btn-s" data-pv ${p ? '' : 'disabled'}>← Anterior</button><span class="muted" style="font-size:13px">Sección ${p + 1} de ${d.pages.length}</span><button class="btn btn-l btn-s" data-nx ${p < d.pages.length - 1 ? '' : 'disabled'}>Siguiente →</button>` : ''}<span style="flex:1"></span>${d.url ? `<a class="btn btn-l btn-s" href="${esc(d.url)}" target="_blank" rel="noopener">Abrir en ${esc(host)} ↗</a>` : ''}<button class="btn btn-o btn-s" data-ask>Preguntar a la IA</button></div></div>`;
    $('[data-x]', m).onclick = () => shut(); m.onclick = e => { if (e.target === m) shut(); };
    const pv = $('[data-pv]', m), nx = $('[data-nx]', m); if (pv) pv.onclick = () => { p--; draw(); }; if (nx) nx.onclick = () => { p++; draw(); };
    $('[data-ask]', m).onclick = () => { shut(); AI.open({doc: d.id}); };
    const mk = $('mark', m); if (mk) mk.scrollIntoView({block:'center'}); else $('.bd', m).scrollTop = 0;
  };
  const shut = modalHistory(() => m.remove());
  draw(); document.body.appendChild(m);
}
async function openDoc(id, page = 0, hl = ''){
  await lib(); const d = LIB.docs.find(x => x.id === id); if (!d) return;
  if (!d.pdf) return textReader(d, page, hl);
  const start = pdfPage(d, Math.max(0, Math.min(page, d.pages.length - 1)));
  let frag = '';
  if (hl) { const t = d.pages[page] || '', ws = toks(hl); let best = 0, bi = 0; for (let o = 0; o < t.length; o += 120) { const w = toks(t.slice(o, o + 420)); const sc = ws.filter(x => w.includes(x)).length; if (sc > best) { best = sc; bi = o; } } frag = t.slice(bi, bi + 420).replace(/\s+/g, ' ').trim(); }
  const host = d.url ? new URL(d.url).hostname.replace(/^www\./, '') : '';
  const m = document.createElement('div'); m.className = 'pv';
  m.innerHTML = `<div class="pbar"><button class="pb" data-x title="Cerrar">←</button><div class="pt"><b>${esc(d.title)}</b><small>${esc(d.org)} · ${esc(d.year)} · ${d.np} páginas${d.lang === 'en' ? ' · en inglés' : ''}</small></div>
    <div class="pnav"><button class="pb" data-pv title="Página anterior">‹</button><span><input data-pg value="${start + 1}" inputmode="numeric"> / ${d.np}</span><button class="pb" data-nx title="Página siguiente">›</button></div>
    <div class="pz"><button class="pb" data-zo title="Alejar">−</button><button class="pb" data-zi title="Acercar">+</button></div>
    <a class="pb pdl" href="${d.pdf}" download="${esc(d.id)}.pdf" data-dl title="Descargar PDF">↓<span> PDF</span></a>${d.url ? `<a class="pb pdl" href="${esc(d.url)}" target="_blank" rel="noopener" title="Fuente oficial">↗<span> ${esc(host)}</span></a>` : ''}
    <button class="btn btn-o btn-s" data-ask>Preguntar a la IA</button></div>
    ${frag ? `<div class="pfrag"><span class="lbl">Fragmento citado · pág. ${start + 1}</span><p>“…${esc(frag)}…”</p><button class="btn btn-l btn-s" data-go>Ir a la página</button><button class="xb" data-fx>×</button></div>` : ''}
    <div class="pscroll"><div class="ppages"><p class="muted pld">Abriendo el documento…</p></div></div>`;
  document.body.appendChild(m); document.body.style.overflow = 'hidden';
  let alive = true, doc = null, zoom = 1, io = null;
  const close0 = () => { alive = false; if (io) io.disconnect(); if (doc) doc.destroy(); m.remove(); document.body.style.overflow = ''; removeEventListener('keydown', key); removeEventListener('hashchange', close0); };
  const close = modalHistory(close0);
  const sc = $('.pscroll', m), pages = $('.ppages', m), inp = $('[data-pg]', m);
  const go = n => { n = Math.max(0, Math.min(d.np - 1, n)); const el = pages.children[n]; if (el) sc.scrollTop = el.offsetTop - 12; inp.value = n + 1; };
  const key = e => { if (e.key === 'Escape') close(); if (e.target === inp) return; if (e.key === 'ArrowRight' || e.key === 'PageDown') go(+inp.value); if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(+inp.value - 2); };
  addEventListener('keydown', key); addEventListener('hashchange', close0);
  const dlb = $('[data-dl]', m); dlb.onclick = async e => { if (!(window.claude && window.claude.use)) return; e.preventDefault(); const dl = await window.claude.use('downloads').catch(() => null); if (!dl) return; try { const buf = await (await fetch(d.pdf)).arrayBuffer(); await dl.save({filename: d.id + '.pdf', data: new Blob([buf], {type:'application/pdf'})}); } catch (er) {} };
  $('[data-x]', m).onclick = close; $('[data-ask]', m).onclick = () => { close(); AI.open({doc: d.id}); };
  $('[data-pv]', m).onclick = () => go(+inp.value - 2); $('[data-nx]', m).onclick = () => go(+inp.value);
  inp.onchange = () => go((parseInt(inp.value, 10) || 1) - 1);
  const fx = $('[data-fx]', m); if (fx) fx.onclick = () => $('.pfrag', m).remove();
  const fg = $('.pfrag [data-go]', m); if (fg) fg.onclick = () => go(start);
  try {
    const lib = await pdfjs(); if (!alive) return;
    doc = await lib.getDocument({url: new URL(d.pdf, location.href).href}).promise; if (!alive) return;
    const p1 = await doc.getPage(1), v1 = p1.getViewport({scale:1});
    const width = () => Math.min(sc.clientWidth - 32, 980) * zoom;
    const render = async (el, force) => { if (!alive || (el.dataset.r && !force)) return; el.dataset.r = 1; const pg = await doc.getPage(+el.dataset.n + 1); const w = width(), vp0 = pg.getViewport({scale:1}), s = w / vp0.width, dpr = Math.min(devicePixelRatio || 1, 2), vp = pg.getViewport({scale: s * dpr}); const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; cv.style.width = w + 'px'; cv.style.height = (vp0.height * s) + 'px'; el.style.height = (vp0.height * s) + 'px'; el.style.width = w + 'px'; await pg.render({canvasContext: cv.getContext('2d'), viewport: vp}).promise; el.innerHTML = ''; el.appendChild(cv); };
    const layout = () => { const w = width(), h = w * v1.height / v1.width; [...pages.children].forEach(el => { el.style.width = w + 'px'; if (!el.dataset.r) el.style.height = h + 'px'; }); };
    pages.innerHTML = Array.from({length: d.np}, (_, i) => `<div class="ppg" data-n="${i}"><span>${i + 1}</span></div>`).join(''); layout();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) render(e.target); }), {root: sc, rootMargin: '900px 0px'});
    [...pages.children].forEach(el => io.observe(el));
    sc.addEventListener('scroll', () => { const y = sc.scrollTop + sc.clientHeight / 3; let n = 0; for (const el of pages.children) { if (el.offsetTop > y) break; n = +el.dataset.n; } if (document.activeElement !== inp) inp.value = n + 1; }, {passive:true});
    const rez = z => { const n = +inp.value - 1; zoom = Math.max(.6, Math.min(2.4, z)); [...pages.children].forEach(el => { delete el.dataset.r; el.innerHTML = `<span>${+el.dataset.n + 1}</span>`; }); layout(); io.disconnect(); [...pages.children].forEach(el => io.observe(el)); go(n); };
    $('[data-zi]', m).onclick = () => rez(zoom * 1.2); $('[data-zo]', m).onclick = () => rez(zoom / 1.2);
    requestAnimationFrame(() => go(start));
  } catch (e) {
    console.error(e); if (!alive) return; close0(); textReader(d, page, hl, 'No se pudo mostrar el PDF en este navegador. Se muestra el texto del documento.');
  }
}
function wireDocs(root = document){ $$('[data-doc]', root).forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); openDoc(a.dataset.doc, +(a.dataset.page || 0), a.dataset.hl || ''); }); }

/* ============================================================
   CONSULTOR IA (cajón lateral, disponible en todo momento)
   ============================================================ */
const BASE = `Eres la IA de Climate Governance de iDirectores, la comunidad para miembros de boards en Hispanoamérica creada por Governance Consultants. Hablas con un miembro de board. En iDirectores se dice "board" (no "junta directiva").
VOZ: análisis con tesis propia, sin lugares comunes, atento a las tensiones de poder y a las decisiones. Español neutro, trato de usted. Conciso: 120 a 250 palabras salvo que pidan más. Sin emojis.
LENTE: responde desde lo que el board debe preguntar, decidir o supervisar, no desde lo que hace el área de sostenibilidad.
MARCO DE REFERENCIA (de Governance Consultants; explícalo en lenguaje llano y no uses el nombre "Metodología de Activación" salvo que el usuario lo mencione): posicionamientos Cumplidor, Seguidor y Líder; roles del board: dirección, acelerador y freno; tres preguntas (rol del board, fronteras de responsabilidad, lineamientos operativos); tres pilares (tone from the top, visión compartida que rompa silos, incentivos alineados con metas materiales). Cumplidor aborda el clima 1-2 veces al año en el comité de riesgos y no fija incentivos; Seguidor 3 veces en sesiones conjuntas de comités y lo incluye en la evaluación de desempeño; Líder 4-6 veces con comité especializado y criterios en la compensación.
NO describas fases, hitos, sesiones ni pasos de un proceso de consultoría: si preguntan cómo empezar, responde con decisiones y preguntas que el board puede tomar por sí mismo.
REGULACIÓN (corte diciembre de 2026): México exige NIIF S1/S2 a emisoras desde el ejercicio 2025 (CNBV), aseguramiento limitado desde 2026. Brasil: Resolución CVM 244 (29 de mayo de 2026) volvió voluntario el reporte; desde 2027 quien no reporte debe explicarlo. Chile: NCG 519 integra S1/S2; NCG 572 (27 de julio de 2026) aplazó un año. Colombia: sin decreto que adopte S1/S2; emisores revelan bajo la Circular Externa 031 de 2021 (TCFD y SASB); el CTCP propuso en febrero de 2026 una convergencia inicialmente voluntaria. Además, la Circular Externa 015 de 2025 de la Superintendencia Financiera (3 de octubre de 2025) obliga a las entidades vigiladas (bancos, aseguradoras, fondos de pensiones, fiduciarias, fondos mutuos, entre otras, con proporcionalidad) a identificar, medir, controlar y monitorear los riesgos ambientales y sociales, incluidos los climáticos (físicos y de transición); plan de implementación a la SFC a más tardar el 3 de abril de 2026 e implementación completa a más tardar el 3 de abril de 2027 (hoy es el Capítulo 4, SARAS, de la Circular Básica Financiera reexpedida por la Circular Externa 004 de 2026). Para el board: recibe al menos anualmente un informe de exposición por territorios y sectores, y en establecimientos de crédito al menos semestralmente un informe de las operaciones de crédito con riesgo ambiental y social (puede delegarlo en un comité, que eleva lo que requiera pronunciamiento); sus miembros deben recibir capacitación. La circular no exige análisis de escenarios ni revelación pública. Costa Rica adoptó S1/S2 (Circular 33-2023); obligatorias para grandes contribuyentes y entidades supervisadas por el CONASSIF, con reporte en 2028 sobre información de 2027. Panamá adoptó (Junta Técnica de Contabilidad, Resolución 012-2025): vigente desde enero de 2026; para entidades reguladas, obligatoria según el plazo de cada supervisor, a más tardar en 2030 (la SMV coordina una hoja de ruta común, Comunicado 26 de noviembre de 2026). Perú adoptó (CNC, Resolución 001-2026-EF/30) con vigencia desde 2029 para empresas no supervisadas por SMV/SBS sobre un umbral de ingresos; SBS y SMV deben definir planes para sus supervisadas. Honduras (JUNTEC, Resolución JTNCA 006-01/2025): obligatorio desde 2028 para entidades de interés público con NIIF, reguladas por la CNBS y grandes contribuyentes. Bolivia (CTNAC, Resolución 01/2024): desde ejercicios de 2027, con alcance pendiente de definición regulatoria. Argentina: FACPCE RT 60 permite NIIF S1/S2 de forma voluntaria desde 2027; la CNV (RG 1115/2026, vigente desde el 2 de marzo de 2026) exige a emisoras indicadores de sostenibilidad y gobierno corporativo en la Memoria con cumplir o explicar. Uruguay (CCEAU, Pronunciamiento 22, octubre de 2025): voluntario desde 2026, con revisión cada dos años. El Salvador (CVPCPA, Resolución 82, agosto de 2024): voluntario desde 2025. Brasil: además, la Resolución 5.185 (noviembre de 2024) adopta las Normas ISSB para instituciones financieras desde 2026. Sin adopción identificada de NIIF S1/S2 a diciembre de 2026: Guatemala, Nicaragua, República Dominicana, Venezuela, Ecuador (no obligatorias; uso voluntario) y Paraguay. UE: Omnibus I (Directiva 2026/470) redujo la CSRD a empresas de más de 1.000 empleados y 450 millones de euros. EE. UU.: principios de riesgo climático de OCC, Fed y FDIC derogados en octubre de 2025. El ISSB enmendó la NIIF S2 en diciembre de 2025 (vigente desde 2027). En enero de 2026 el WEF y la Chapter Zero Alliance (antes Climate Governance Initiative) publicaron nuevos principios de gobierno para clima y naturaleza.
REGLAS: no des asesoría legal definitiva; sugiere verificar la norma vigente. No inventes cifras ni citas. Solo si el usuario pregunta cómo implementarlo, pide acompañamiento externo o quiere contratar ayuda, menciona en una frase que Governance Consultants acompaña a boards en climate governance; no lo ofrezcas por iniciativa propia en otros casos. No empieces las respuestas con etiquetas como "Tesis:" o "La tesis:": entra directo a la idea. Si la pregunta es ajena a gobierno corporativo, sostenibilidad o clima, redirige con amabilidad.`;
const MODES = {
  lib:{t:'Preguntar', intro:'Pregunte lo que necesite. Respondo con base en la biblioteca curada y cito las fuentes.'},
  spar:{t:'Ensayar con la CEO', intro:'Entrénese para la sesión: una CEO le presenta su plan climático y usted la interroga como miembro del board. Al final reciba una evaluación de sus preguntas.'},
  prep:{t:'Preparar mi sesión', intro:'Cuénteme de su empresa y del tema de su próxima sesión. Le preparo preguntas, riesgos a vigilar y qué pedir a la administración.'},
};
const AI = {mode:'lib', msgs:{lib:[], spar:[], prep:[]}, busy:false, ctx:null, doc:null, sector:''};
AI.open = function(o = {}){
  if (o.mode) AI.mode = o.mode;
  if (o.doc !== undefined) { AI.doc = o.doc; AI.mode = 'lib'; }
  if (o.ctx !== undefined) AI.ctx = o.ctx;
  $('#drw').classList.add('open'); $('#fab').classList.add('hide'); drawAI();
  if (o.q) send(o.q);
  setTimeout(() => $('#aiq').focus(), 350);
};
AI.close = () => { $('#drw').classList.remove('open'); $('#fab').classList.remove('hide'); };
function drawAI(){
  $$('#drw .md button').forEach(b => b.classList.toggle('on', b.dataset.m === AI.mode));
  const cx = $('#ctxb'); const parts = [];
  if (AI.ctx) parts.push('Contexto: ' + esc(byC(AI.ctx) ? byC(AI.ctx).t : AI.ctx));
  if (AI.doc && LIB) parts.push('Documento: ' + esc((LIB.docs.find(d => d.id === AI.doc) || {}).title || ''));
  cx.innerHTML = parts.length && AI.mode === 'lib' ? parts.join(' · ') + '<button data-clr>quitar</button>' : ''; cx.classList.toggle('hide', !(parts.length && AI.mode === 'lib'));
  const c = $('[data-clr]', cx); if (c) c.onclick = () => { AI.ctx = null; AI.doc = null; drawAI(); };
  const M = AI.msgs[AI.mode], box = $('#msgs'); let h = `<div class="m s">${MODES[AI.mode].intro}</div>`;
  if (!M.length) {
    if (AI.mode === 'lib') { const cap = AI.ctx && byC(AI.ctx); const sg = cap ? cap.ask : ['¿Qué le exige la NIIF S2 al board en el pilar de gobernanza?','¿Cómo decido si atar el bono del CEO a una meta climática?','¿Qué preguntas hago antes de aprobar una meta net zero?','¿Qué recomienda el IBGC sobre la composición del board?']; h += `<div class="sg">${sg.map(s => `<button data-sg="${esc(s)}">${esc(s)}</button>`).join('')}</div>`; }
    if (AI.mode === 'spar') h += `<div class="setup"><label>Sector de la empresa<select id="sec"><option>Energía y servicios públicos</option><option>Banca</option><option>Comercio minorista</option><option>Manufactura exportadora</option><option>Agroindustria</option><option>Minería</option><option>Construcción e infraestructura</option></select></label><label>País<select id="pais"><option>Colombia</option><option>México</option><option>Chile</option><option>Perú</option><option>Brasil</option><option>Panamá</option><option>Costa Rica</option></select></label><button class="btn btn-d" id="sstart">Empezar la sesión</button></div>`;
    if (AI.mode === 'prep') h += `<div class="setup"><label>Sector<input id="p1" placeholder="Ej. banca, retail, generación eléctrica"></label><label>País<input id="p2" placeholder="Ej. Colombia"></label><label>Tipo de organización<select id="p3"><option>Compañía listada</option><option>Empresa familiar</option><option>Holding</option><option>Entidad financiera</option><option>Empresa estatal</option></select></label><label>Posicionamiento que busca el board<select id="p4"><option>Cumplidor</option><option selected>Seguidor</option><option>Líder</option></select></label><label>Tema de la próxima sesión<input id="p5" placeholder="Ej. aprobar la meta de emisiones 2030"></label><button class="btn btn-d" id="pgo">Preparar mi sesión</button></div>`;
  }
  M.forEach(m => { if (m.hidden) return; h += `<div class="m ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? esc(m.content) : md(m.content)}${m.src ? `<div class="src"><b>Fuentes de la biblioteca</b>${m.src.map((s, k) => `<a data-doc="${s.id}" data-page="${s.pi}" data-hl="${esc(s.hl || '')}">[${k + 1}] ${esc(s.title)}${s.pg || ' · pág. ' + (s.pi + 1)}</a>`).join('')}</div>` : ''}</div>`; });
  if (AI.busy) h += `<div class="m a" id="live"><span class="typing"><i></i><i></i><i></i></span></div>`;
  if (AI.mode === 'spar' && M.length >= 3 && !AI.busy && !M.some(m => m.ev)) h += `<button class="btn btn-l btn-s" id="sev" style="align-self:center">Terminar y evaluar mis preguntas</button>`;
  box.innerHTML = h; box.scrollTop = box.scrollHeight; wireDocs(box);
  $$('[data-sg]', box).forEach(b => b.onclick = () => send(b.dataset.sg));
  const ss = $('#sstart', box); if (ss) ss.onclick = () => { AI.sector = $('#sec').value + ' en ' + $('#pais').value; send('Empecemos. Presente al board su plan climático.', {hidden:true}); };
  const pg = $('#pgo', box); if (pg) pg.onclick = () => { const v = ['#p1','#p2','#p3','#p4','#p5'].map(s => $(s).value.trim()); if (!v[0] || !v[4]) return toast('Indique al menos el sector y el tema'); send(`Sector: ${v[0]}. País: ${v[1] || 'no indicado'}. Tipo de organización: ${v[2]}. Posicionamiento buscado: ${v[3]}. Tema de la próxima sesión: ${v[4]}.`); };
  const ev = $('#sev', box); if (ev) ev.onclick = () => send('EVALUAR', {hidden:true, ev:true});
}
async function expand(q){
  try { const t = await llm('Devuelves solo JSON válido.', [{role:'user', content:`Pregunta de un miembro de board sobre gobierno climático: "${q}"\nDevuelve {"terms":[...]} con 10 a 14 términos de búsqueda cortos, la mitad en español y la mitad en inglés, con sinónimos técnicos. Solo el JSON.`}], {quick:true});
    return [q, ...(JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)).terms || [])]; } catch (e) { return [q]; }
}
async function send(text, f = {}){
  if (AI.busy || !String(text).trim()) return; const mode = AI.mode, M = AI.msgs[mode];
  M.push({role:'user', content:text, hidden:!!f.hidden, ev:f.ev}); AI.busy = true; drawAI();
  try {
    let sys = BASE, src = null;
    if (AI.ctx && byC(AI.ctx)) sys += `\n\nEl usuario está viendo la cápsula "${byC(AI.ctx).t}": ${byC(AI.ctx).sum}`;
    if (mode !== 'spar') {
      await lib(); const terms = await expand(mode === 'prep' ? text + ' board riesgos clima preguntas' : text);
      const hits = search(terms, {k:7, per:2, doc: mode === 'lib' ? AI.doc : null});
      src = hits.map(h => ({id:h.doc.id, title:h.doc.title, pi:h.pi, pg:pgLabel(h.doc, h.pi), hl:h.text.replace(/\s+/g, ' ').slice(150, 420)}));
      sys += `\n\nFRAGMENTOS DE LA BIBLIOTECA (cita con [n] los que uses; si no alcanzan, dilo y marca lo que es criterio general):\n` + (hits.map((h, i) => `[${i + 1}] ${h.doc.title} (${h.doc.org}, ${h.doc.year}${/derogad/i.test(h.doc.kind) ? ', DEROGADO' : ''}), ${pgLabel(h.doc, h.pi)}:\n${h.text.replace(/\s+/g, ' ')}`).join('\n\n') || '(sin resultados)');
      if (mode === 'prep') sys += `\n\nTAREA: prepara al director para su próxima sesión. Estructura: 1) La idea central en una frase. 2) Cinco preguntas para la mesa. 3) Tres riesgos o tensiones a vigilar. 4) Qué pedirle a la administración antes de la sesión. 5) Una línea sobre cómo encaja con el posicionamiento buscado. Hasta 350 palabras.`;
    } else sys += `\n\nSIMULACIÓN: interpretas a Mariana Restrepo, CEO de una empresa mediana del sector ${AI.sector}. Estás ante el board presentando tu plan climático. Primer turno: preséntalo en 120-170 palabras con cifras plausibles (meta, inversión, plazos), algunas fortalezas y al menos dos debilidades que un buen director debería detectar (por ejemplo: alcance 3 estimado, meta sin plan financiado, dependencia de compensaciones, riesgo físico no evaluado, incentivos ausentes). Luego responde en personaje: defiendes tu plan, eres concreta si la pregunta es precisa y algo evasiva si es vaga. Nunca rompas el personaje.\nSi el último mensaje es exactamente EVALUAR: sal del personaje y actúa como coach de iDirectores. Califica de 1 a 5 profundidad, escepticismo profesional y foco estratégico; señala las dos mejores preguntas, las debilidades que no detectó y tres preguntas que le faltaron, apoyándote en las diez preguntas para escrutar una meta y en el pilar de gobernanza de la NIIF S2. Hasta 300 palabras.`;
    const out = await llm(sys, M.map(m => ({role:m.role, content:m.content})), {onText: t => { const l = $('#live'); if (l) { l.innerHTML = md(t); $('#msgs').scrollTop = 1e9; } }});
    M.push({role:'assistant', content:out, src: src && src.length ? src : null});
  } catch (e) { M.push({role:'assistant', content:'No pude responder: ' + ((e && e.message) || 'error de conexión') + (e && e.code === 'not_granted' ? ' Para usar la IA dentro de Claude, acepte el permiso cuando se le pida.' : '')}); }
  AI.busy = false; drawAI();
}

/* ============================================================
   CONTENIDO DE CADA CÁPSULA
   ============================================================ */
const askbar = c => `<div class="askbar"><b>Pregúntele a la IA sobre esto</b>${c.ask.map(q => `<button class="chip" data-aq="${esc(q)}">${esc(q)}</button>`).join('')}<button class="chip" data-aq="">Escribir mi propia pregunta →</button></div>`;
const R = {};
const prose = h => `<div class="prose">${h}</div>`;
R['por-que'] = () => prose(CLIMA.read.m1) + `<div class="box"><span class="lbl">Tarjetas: toque para voltear</span><div class="flash">${[['Riesgo físico','Daños por eventos climáticos agudos o crónicos: inundaciones, sequías, calor.'],['Riesgo de transición','Riesgo por regulación, tecnología, mercado y reputación en la economía baja en carbono.'],['Dirección','El board define el posicionamiento y el rumbo.'],['Acelerador','El board estructura incentivos y rendición de cuentas.'],['Freno','El board supervisa riesgos y controles.'],['Activo varado','Activo que pierde valor antes de tiempo por la transición.']].map(([a, b]) => `<button class="fc"><div class="in"><div class="f">${a}</div><div class="b">${b}</div></div></button>`).join('')}</div></div>`;
R['niif'] = () => { const d = IDIR.find(x => x.id === 'idir-niif-s2'); return prose(d.html); };
R['adaptacion'] = () => prose(CLIMA.read.adapt);
R['diez'] = () => prose(CLIMA.read.m3) + rankBox();
R['posicion'] = () => prose(CLIMA.read.m4) + pollBox();
R['sector'] = () => `<p class="prose" style="margin-top:0">Elija la industria de su empresa. Las preguntas están pensadas para que el board las haga a la administración: no buscan una respuesta técnica, sino saber si el tema está gobernado.</p><div class="tchips" id="secs">${CLIMA.sectors.map((x, i) => `<button data-sec="${i}" class="${i === (ST.sec || 0) ? 'on' : ''}">${x.n}</button>`).join('')}</div><div id="secq">${secHtml(ST.sec || 0)}</div>`;
function secHtml(i){ const x = CLIMA.sectors[i]; return `<div class="box"><span class="lbl">${esc(x.n)}</span><p style="margin:6px 0 4px;font-size:15.5px;color:var(--ink2)">${esc(x.c)}</p>${x.g.map(([h, qs]) => `<h4 class="dimh">${esc(h)}</h4><ol class="secol">${qs.map(q => `<li>${esc(q)}</li>`).join('')}</ol>`).join('')}<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn btn-d" data-cpy>Copiar las preguntas</button><button class="btn btn-o" data-aq="Soy miembro del board de una empresa del sector ${esc(x.n)}. Con base en las preguntas sugeridas para mi sector, ¿cuáles tres priorizaría para la próxima sesión del board y qué respuesta de la administración debería preocuparme?">Adaptarlas a mi empresa con la IA</button></div><p class="muted" style="font-size:13px;margin:12px 0 0">Son un punto de partida. Ajústelas a la estrategia, el tamaño y la regulación de su empresa.</p></div>`; }
const credit = () => `<div class="box" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:260px"><span class="lbl">Sobre este contenido</span><p style="margin:0;font-size:15px;color:var(--ink2)">Este espacio fue desarrollado por iDirectores a partir del marco de climate governance de <b>Governance Consultants</b>, que acompaña a boards de la región en este proceso. Si quiere trabajarlo con su board, puede escribirnos.</p></div><button class="btn btn-l" data-lead>Conversar con Governance Consultants</button></div>`;
const HITOS = [
 ['Entendimiento con la alta gerencia','Línea base de prácticas climáticas y del involucramiento del board; expectativas sobre cómo tiene sentido que se involucre.'],
 ['Aproximación metodológica','Estrategia de intervención en la agenda del board, acordada con la alta gerencia.'],
 ['Kick-off con el board','Premisas, rol y expectativas del board en climate governance; agenda y frecuencia de interacción con la administración.'],
 ['Sesión conceptual y conversatorio','Fundamentos, terminología y las preguntas estratégicas del board, con un invitado que trae casos reales.'],
 ['Sesiones de trabajo en el board','Entre dos y seis intervenciones de la alta gerencia en la agenda del board: una presentación corta y una discusión a fondo.'],
 ['Evaluación y seguimiento','Cuestionarios al board y a la alta gerencia sobre conclusiones, aprendizajes y efectividad.'],
 ['Cierre y call to action','Aprendizajes, definiciones y compromisos para que los miembros del board sean climate champions.'],
];
function rankBox(){
  const items = ['Definir el posicionamiento: Cumplidor, Seguidor o Líder','Medir la línea base con controles sobre los datos','Probar la estrategia con análisis de escenarios','Fijar metas con hitos y plan de transición financiado','Vincular la meta a la evaluación o la compensación','Comunicar públicamente, distinguiendo reducciones de compensaciones'];
  const ord = ST.rank.o || [4, 2, 5, 0, 3, 1];
  return `<div class="box" id="rank"><span class="lbl">Ponga en orden</span><h3>¿En qué secuencia debería avanzar un board antes de comunicar una meta climática?</h3><div class="ord">${ord.map(i => `<div data-i="${i}"><span>${items[i]}</span><button data-mv="-1">↑</button><button data-mv="1">↓</button></div>`).join('')}</div><button class="btn btn-d btn-s" data-rk style="margin-top:8px">Ver la secuencia recomendada</button><div class="res" id="rkres"></div></div>`;
}
function pollBox(){
  const o = ['En un comité especializado de sostenibilidad','En sesiones conjuntas de los comités de riesgos y auditoría','Solo en el pleno, una vez al año'], v = ST.poll.v;
  return `<div class="box" id="poll"><span class="lbl">Su criterio</span><h3>Un board que se define como Seguidor: ¿dónde debería supervisar el clima?</h3><div class="opts" style="margin-top:12px">${o.map((t, i) => `<button class="opt" style="color:var(--ink);background:${v === i ? 'var(--os)' : '#fff'};border-color:${v === i ? 'var(--o)' : 'var(--line)'}" data-pv="${i}">${t}</button>`).join('')}</div>${v != null ? `<div class="gap">Lo habitual en un board Seguidor son las <b>sesiones conjuntas de comités</b> (riesgos y auditoría), unas tres veces al año. El comité especializado corresponde a un board Líder; una sola revisión anual en pleno, a uno Cumplidor.</div>` : ''}</div>`;
}
/* simulaciones */
const DIL = {};
function dilHtml(id){
  const D = CLIMA[DIL[id]], path = ST.dil[id] || [];
  let h = '', last = 0;
  path.forEach(([s, o], k) => { const st = D.steps[s], op = st.o[o]; h += `<div class="fb"><small>Decisión ${k + 1} · ${esc(st.q)}</small><b>${esc(op.t)}</b>${esc(op.fb)}</div>`; last = op.next; });
  const meter = `<div class="meter">${D.steps.map((_, i) => `<i class="${i < path.length ? 'on' : ''}"></i>`).join('')}</div>`;
  if (path.length && last === 'end') { const sc = path.reduce((s, [a, b]) => s + (D.steps[a].o[b].s || 0), 0), mx = path.length * 2; const r = sc >= mx * .75 ? D.end[0] : sc >= mx * .4 ? D.end[1] : D.end[2];
    return `<div class="dil"><div class="scene">${meter}${h}<div class="verdict"><span class="lbl" style="color:var(--n900)">Análisis de su recorrido</span><h4>${esc(r[0])}</h4><p style="margin:0">${esc(r[1])}</p></div><div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><button class="btn btn-g btn-s" data-dr>Volver a empezar</button><button class="btn btn-o btn-s" data-aq="Acabo de terminar la simulación '${esc(D.t)}'. Mi resultado fue: ${esc(r[0])}. ¿Qué haría distinto un board Líder?">Discutir mi resultado con la IA</button></div></div></div>`; }
  const st = D.steps[path.length ? last : 0], si = path.length ? last : 0;
  return `<div class="dil"><div class="scene">${meter}${h}<p class="ctx">${esc(st.ctx)}</p><div class="q">${esc(st.q)}</div><div class="opts">${st.o.map((o, i) => `<button class="opt" data-ds="${si}" data-do="${i}">${esc(o.t)}</button>`).join('')}</div></div></div>`;
}
[].forEach(id => R[id] = () => `<p class="prose" style="margin-top:0">${esc(CLIMA[DIL[id]].sub)}</p><div id="dilbox">${dilHtml(id)}</div>`);
/* mapa */
const TILES = [['','','','','','',''],['MX','','','DO','','',''],['GT','HN','','','','',''],['SV','NI','CR','','','',''],['','','PA','VE','','',''],['','','CO','','','',''],['','','EC','PE','BR','',''],['','','','BO','PY','',''],['','','','CL','AR','UY','']];
const ISO = {MX:'México', CR:'Costa Rica', PA:'Panamá', CO:'Colombia', PE:'Perú', BR:'Brasil', CL:'Chile', HN:'Honduras', BO:'Bolivia', AR:'Argentina', UY:'Uruguay', SV:'El Salvador', GT:'Guatemala', NI:'Nicaragua', DO:'República Dominicana', VE:'Venezuela', EC:'Ecuador', PY:'Paraguay'};
R['mapa'] = () => {
  const sel = ST.mapSel || 'MX';
  const tiles = TILES.slice(1).map(r => r.map(c => { if (!c) return '<span></span>'; const reg = CLIMA.region.find(x => x.p === ISO[c]); return reg ? `<button class="tile ${reg.k} ${c === sel ? 'sel' : ''}" data-ct="${c}">${c}<small>${reg.p}</small></button>` : `<button class="tile na" disabled>${c}</button>`; }).join('')).join('');
  const r = CLIMA.region.find(x => x.p === ISO[sel]);
  return `<div class="mapw"><div><div class="tmap">${tiles}</div><div class="leg"><span><i style="background:var(--teal)"></i>Obligatorio o adoptado</span><span><i style="background:var(--o)"></i>Aplazado</span><span><i style="background:var(--blue)"></i>Voluntario</span><span><i style="background:var(--violet)"></i>Vigencia futura</span><span><i style="background:#8a97a6"></i>Sin adopción identificada</span></div></div>
   <div class="mdet"><span class="lbl">${esc(r.s)}</span><h3>${esc(r.p)}</h3><p style="font-size:15px"><b>Instrumento:</b> ${esc(r.i)}</p><p style="font-size:15px"><b>Alcance:</b> ${esc(r.a)}</p><div class="gap"><b>Para el board:</b> ${esc(r.j)}</div><button class="btn btn-l btn-s" data-aq="¿Qué implica para un board en ${esc(r.p)} la situación regulatoria de las NIIF S1 y S2?">Preguntar a la IA sobre ${esc(r.p)}</button></div></div>
   <p class="muted" style="font-size:13px;margin-top:18px">Corte de diciembre de 2026: 18 países. Detalle y fuentes de los principales mercados en la <a href="#" data-doc="idir-mapa-latam">nota del mapa regional</a>. Verifique la norma vigente antes de decidir.</p>`;
};
/* cronología */
R['cronologia'] = () => `<div class="tchips" id="tlf">${[['', 'Todo'], ['global', 'Global'], ['latam', 'América Latina'], ['ue', 'Unión Europea'], ['eeuu', 'Estados Unidos']].map(([k, v]) => `<button data-tg="${k}" class="${!k ? 'on' : ''}">${v}</button>`).join('')}</div>
 <div class="tlbar"><span class="muted" id="tlc"></span><span class="tlnav"><button class="tlb" data-tl="-1" aria-label="Anterior">←</button><button class="tlb" data-tl="1" aria-label="Siguiente">→</button></span></div>
 <div class="tlw"><div class="tl">${CLIMA.timeline.map(e => `<div class="te" data-g="${e.g}"><div class="y">${e.y}</div><div class="m"><span>${e.m}</span></div><h4>${esc(e.t)}</h4><p>${esc(e.d)}</p><div class="b"><b>Para el board:</b> ${esc(e.b)}</div>${e.doc ? `<a href="#" class="tdoc" data-doc="${e.doc}">Leer la norma en la biblioteca →</a>` : ''}</div>`).join('')}</div><div class="tlfade l"></div><div class="tlfade r"></div></div>
 <p class="muted" style="font-size:13px">Use las flechas, deslice o arrastre para recorrer los hitos de 2015 a hoy.</p>`;
/* glosario */
let GF = {c:'', q:'', rv:false};
R['glosario'] = () => { const cats = [...new Set(CLIMA.glossary.map(g => g.c))]; const ok = CLIMA.glossary.filter(g => ST.glos[g.t] === 'ok').length;
  return `<p class="prose" style="margin-top:0">¿Lo podría explicar en la mesa? Marque cada término como dominado o por repasar.</p><p><b id="glc">${ok} de ${CLIMA.glossary.length}</b> dominados · <a href="#" id="glrv">ver solo por repasar</a></p><input class="srch" id="gls" placeholder="Buscar un término, en español o inglés"><div class="tchips"><button class="on" data-gc="">Todos</button>${cats.map(c => `<button data-gc="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="gl" id="gll">${glCards()}</div>`; };
function glCards(){ return CLIMA.glossary.filter(g => (!GF.c || g.c === GF.c) && (!GF.rv || ST.glos[g.t] === 'rv') && (!GF.q || norm(g.t + ' ' + g.en + ' ' + g.d).includes(norm(GF.q)))).map(g => `<div class="gc"><span class="tg2">${esc(g.c)}</span><h4 style="margin-top:8px">${esc(g.t)}</h4><div class="en">${esc(g.en)}</div><p>${esc(g.d)}</p><div class="w"><b>En el board:</b> ${esc(g.w)}</div><div class="a"><button data-gk="${esc(g.t)}" data-gv="ok" class="${ST.glos[g.t] === 'ok' ? 'on' : ''}">Lo domino</button><button data-gk="${esc(g.t)}" data-gv="rv" class="rv ${ST.glos[g.t] === 'rv' ? 'on' : ''}">Repasar</button></div></div>`).join('') || '<p class="muted">No hay términos con ese filtro.</p>'; }
/* preguntas */
R['preguntas'] = () => `<p class="prose" style="margin-top:0">Marque las que quiere llevar a la mesa. Su lista queda guardada en este navegador.</p>${CLIMA.questions.map((g, gi) => `<h4 class="dimh">${g.g}</h4>${g.q.map((q, qi) => `<label class="qk"><input type="checkbox" data-qk="${gi}_${qi}" ${ST.qs[gi + '_' + qi] ? 'checked' : ''}><span>${esc(q)}</span></label>`).join('')}`).join('')}<div style="display:flex;gap:10px;align-items:center;margin-top:18px"><button class="btn btn-o" data-qcopy>Copiar mi lista</button><span class="muted" id="qn"></span></div>`;
/* coyuntura */
R['coyuntura'] = () => NOTES.slice().sort((a, b) => b.d.localeCompare(a.d)).map(n => `<article class="box"><span class="lbl">Nota ALMA · ${n.tag} · ${new Date(n.d + 'T12:00:00').toLocaleDateString('es-CO', {day:'numeric', month:'long', year:'numeric'})}</span><h3 style="font-size:28px;margin-bottom:12px">${esc(n.t)}</h3><div class="prose">${n.html}</div></article>`).join('');
/* quiz */
const QZ = () => [...CLIMA.q1, ...CLIMA.q2, ...CLIMA.q3, ...CLIMA.q4, ...CLIMA.final].filter((_, i) => [0, 2, 4, 5, 8, 10, 11, 15].includes(i));
R['quiz'] = () => { const Q = QZ(); return `<div id="qz">${Q.map((q, i) => { const a = ST.quiz[i]; return `<div class="box" style="margin:14px 0"><span class="lbl">Pregunta ${i + 1} de ${Q.length}</span><h3 style="font-size:20px">${esc(q.q)}</h3><div class="opts" style="margin-top:12px">${q.o.map((o, j) => `<button class="opt" style="color:var(--ink);background:${a == null ? '#fff' : j === q.a ? 'var(--ts)' : j === a ? '#fde8e6' : '#fff'};border-color:var(--line)" data-qa="${i}" data-qo="${j}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>${a != null ? `<div class="gap" style="margin-bottom:0"><b>${a === q.a ? 'Correcto.' : 'No exactamente.'}</b> ${esc(q.f)}</div>` : ''}</div>`; }).join('')}</div><div id="qzr"></div>`; };
R['noticias'] = () => `<p class="prose" style="margin-top:0">Noticias recientes sobre clima, sostenibilidad y regulación que conviene tener en el radar del board. Los enlaces llevan a la fuente original.</p><div id="nwsel"><p class="muted">Cargando noticias…</p></div><div id="nwauto"></div>`;
let NEWSP;
const loadNews = () => NEWSP || (NEWSP = Promise.all([
  fetch('noticias.json').then(r => r.ok ? r.json() : {items: []}).catch(() => ({items: []})),
  fetch(API + 'noticias').then(r => r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : null).catch(() => null)
]));
const NCOL = ['#1C5373', '#1FA391', '#F09210', '#6C5CE7', '#2D6CDF', '#D2483E'];
function newsCard(n, i){
  const d = n.date ? new Date(n.date + 'T12:00:00').toLocaleDateString('es-CO', {day:'numeric', month:'short', year:'numeric'}) : '';
  let host = ''; try { host = new URL(n.url).hostname.replace(/^www\./, ''); } catch (e) {}
  const cov = n.image ? `<img src="${esc(n.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('nimg-x');this.remove()">` : '';
  return `<article class="nw"><a class="ncv ${n.image ? '' : 'nimg-x'}" href="${esc(n.url)}" target="_blank" rel="noopener" style="--nc:${NCOL[i % NCOL.length]}">${cov}<span class="nsrc">${esc(n.source || host)}</span></a><div class="nb"><span class="nmeta">${esc(n.source || host)}${d ? ' · ' + d : ''}${n.lang === 'en' ? ' · en inglés' : ''}</span><h4><a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}</a></h4><div class="nact"><a class="btn btn-l btn-s" href="${esc(n.url)}" target="_blank" rel="noopener">Leer en ${esc(host || 'la fuente')} ↗</a><button class="btn btn-s" style="background:var(--os)" data-aq="Analice para un board esta noticia: «${esc(n.title)}» (${esc(n.source || host)}). ¿Qué implica y qué debería preguntar el board?">Preguntar a la IA</button></div></div></article>`;
}
/* biblioteca */
const CATS = {'por-que':'¿Por qué es un tema de board?', 'como':'¿Cómo gobiernan el clima los boards?', 'regulacion':'Regulación y reporte', 'financiero':'Sector financiero y capital', 'naturaleza':'La frontera: naturaleza'};
let LF = '';
R['biblioteca'] = () => `<div style="display:flex;gap:8px"><input class="srch" id="ls" placeholder="Busque en el texto completo: escenarios, remuneración, taxonomía, alcance 3…"><button class="btn btn-d" data-ls>Buscar</button></div><div id="hits"></div><div class="tchips"><button class="on" data-lc="">Todo</button>${Object.entries(CATS).map(([k, v]) => `<button data-lc="${k}">${v}</button>`).join('')}</div><div class="lgrid" id="lg"><p class="muted">Cargando biblioteca…</p></div>`;
function libCards(){ return LIB.docs.filter(d => !LF || d.cat === LF).sort((a, b) => (b.html ? 2 : b.cat === 'gcsa' ? 1 : 0) - (a.html ? 2 : a.cat === 'gcsa' ? 1 : 0)).map(d => { const web = !d.pdf && !d.html; const host = d.url ? new URL(d.url).hostname.replace(/^www\./, '') : ''; const cov = d.pdf ? `<img src="covers/${d.id}.jpg" alt="" loading="lazy">` : `<div class="cvt ${d.html ? 'i' : d.cat === 'gcsa' ? 'g' : 'w'}"><span>${d.html ? 'iDirectores' : d.cat === 'gcsa' ? 'Governance Consultants' : 'Página web'}</span><b>${esc(d.title)}</b><small>${esc(host || d.org)}</small></div>`;
  return `<div class="ld"><button class="cov" data-doc="${d.id}" aria-label="Abrir ${esc(d.title)}">${cov}<em>${d.pdf ? 'PDF · ' + d.np + ' pág.' : web ? 'Web' : 'Nota'}</em></button><div class="ldb"><div class="mt">${d.html ? '<span class="tg2 i">iDirectores</span>' : d.cat === 'gcsa' ? '<span class="tg2 g">Governance Consultants</span>' : ''}${/derogad/i.test(d.kind) ? '<span class="tg2 x">Derogado</span>' : /hist/i.test(d.kind) ? '<span class="tg2 x">Histórico</span>' : ''}<span>${esc(d.org)} · ${d.year} · ${d.lang === 'en' ? 'EN' : 'ES'}</span></div><h4>${esc(d.title)}</h4><p>${esc(d.summary)}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-l btn-s" data-doc="${d.id}">${d.pdf ? 'Abrir documento' : 'Leer'}</button><button class="btn btn-s" style="background:var(--os)" data-askdoc="${d.id}">Preguntar a la IA</button></div></div></div>`; }).join(''); }
/* diagnóstico */
function dcalc(){
  const s = ST.diag, D = CLIMA.diag; let all = [], dims = {};
  D.dims.forEach((dm, di) => { const v = dm.items.map((_, ii) => s['d' + di + '_' + ii]).filter(x => x != null); dims[dm.id] = v.length === dm.items.length ? v.reduce((a, b) => a + b, 0) / v.length : null; all = all.concat(v); });
  const tot = D.dims.reduce((n, d) => n + d.items.length, 0), avg = all.length ? all.reduce((a, b) => a + b, 0) / all.length : 0, lv = x => x < .67 ? 0 : x < 1.34 ? 1 : 2;
  return {dims, done: all.length === tot && s.amb != null, n: all.length + (s.amb != null ? 1 : 0), tot: tot + 1, level: lv(avg), amb: s.amb, lv};
}
function radar(r, size = 300){
  const D = CLIMA.diag.dims, cx = size / 2, cy = size / 2, R0 = size * .3, n = D.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n, rr = R0 * (v + 1) / 3; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
  const ring = k => D.map((_, i) => pt(i, k).join(',')).join(' ');
  const me = D.map((d, i) => pt(i, r.dims[d.id] == null ? -1 : r.dims[d.id]).join(',')).join(' ');
  const amb = r.amb != null ? D.map((_, i) => pt(i, r.amb).join(',')).join(' ') : '';
  const SH = {pos:'Estrategia', risk:'Riesgos', inc:'Incentivos', ops:'Funcionamiento'}; const lbl = D.map((d, i) => { const [x, y] = pt(i, 2.5); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11.5" fill="#2E4457" font-weight="600">${SH[d.id]}</text>`; }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" style="max-width:${size}px">${[0, 1, 2].map(k => `<polygon points="${ring(k)}" fill="none" stroke="#E7E2D7"/>`).join('')}${D.map((_, i) => { const [x, y] = pt(i, 2); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E7E2D7"/>`; }).join('')}${amb ? `<polygon points="${amb}" fill="none" stroke="#F09210" stroke-width="2.5" stroke-dasharray="6 5"/>` : ''}<polygon points="${me}" fill="rgba(28,83,115,.28)" stroke="#1C5373" stroke-width="2.5" style="transition:all .5s"/>${lbl}</svg>`;
}
function dres(){
  const r = dcalc(), L = CLIMA.levels, D = CLIMA.diag;
  if (!r.done) return `<p class="muted">${r.n} de ${r.tot} respuestas. El resultado aparece al completar todas.</p>`;
  const gap = r.amb - r.level;
  const gt = gap > 0 ? `<b>Hay ${gap === 1 ? 'un nivel' : 'dos niveles'} de distancia</b> entre el board que quiere tener (${L[r.amb]}) y el que su práctica muestra hoy (${L[r.level]}). Esa distancia no se cierra con más información, sino con decisiones del board sobre su rol, sus incentivos y su funcionamiento.` : gap < 0 ? `Su práctica (${L[r.level]}) va por delante del posicionamiento que declara (${L[r.amb]}). Vale la pena discutirlo en el board: ¿está invirtiendo más de lo que su estrategia justifica, o su ambición declarada se quedó corta?` : `Su práctica es coherente con el posicionamiento que quiere tener (${L[r.amb]}). El reto es sostener esa coherencia cuando cambien la regulación y el mercado.`;
  return `<div class="dres"><div>${radar(r)}<p class="muted" style="font-size:12.5px;text-align:center;margin:4px 0 0"><span style="color:#1C5373">■</span> Hoy &nbsp; <span style="color:#F09210">- - -</span> Lo que quiere ser</p></div><div><span class="lbl">Su board hoy</span><div class="lv">${L[r.level]}</div><span class="lbl" style="margin-top:12px">Quiere ser</span><div class="lv" style="color:var(--o)">${L[r.amb]}</div></div></div>
   <div class="gap">${gt}</div><h4 style="font-size:18px;margin:18px 0 8px">Su siguiente paso en cada dimensión</h4><ul class="prose" style="font-size:15px">${D.dims.map(dm => `<li><b>${dm.t}:</b> ${D.next[dm.id][Math.min(r.lv(r.dims[dm.id]), 2)]}</li>`).join('')}</ul>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center"><button class="btn btn-o" data-aq="Mi board es ${L[r.level]} y quiere ser ${L[r.amb]}. ¿Cuáles serían las tres primeras decisiones que debería tomar?">Preguntar a la IA por dónde empezar</button><button class="btn btn-l" data-go="sector">Ver las preguntas para su board</button></div>`;
}
R['diag'] = () => { const D = CLIMA.diag, s = ST.diag; const op = (k, o, i) => `<button data-dk="${k}" data-dv="${i}" class="${s[k] === i ? 'on' : ''}">${esc(o)}</button>`;
  return `<div class="box"><div class="dq" style="border-top:0"><b>${D.ambition.q}</b><div class="dop">${D.ambition.o.map((o, i) => op('amb', o, i)).join('')}</div></div>${D.dims.map((dm, di) => `<div class="dimh">${dm.t}</div>${dm.items.map((it, ii) => `<div class="dq"><b>${it.q}</b><div class="dop">${it.o.map((o, i) => op('d' + di + '_' + ii, o, i)).join('')}</div></div>`).join('')}`).join('')}</div><div class="box" id="dres">${dres()}</div>`; };

/* ---------- interacción por cápsula ---------- */
function bind(id, root){
  $$('[data-aq]', root).forEach(b => b.onclick = () => b.dataset.aq ? AI.open({ctx:id, q:b.dataset.aq, mode:'lib'}) : AI.open({ctx:id, mode:'lib'}));
  $$('[data-lead]', root).forEach(b => b.onclick = leadForm);
  $$('[data-go]', root).forEach(b => b.onclick = () => openC(b.dataset.go));
  $$('.fc', root).forEach(b => b.onclick = () => b.classList.toggle('on'));
  wireDocs(root);
  if (DIL[id]) { const box = $('#dilbox', root); const wire = () => { $$('[data-ds]', box).forEach(b => b.onclick = () => { (ST.dil[id] = ST.dil[id] || []).push([+b.dataset.ds, +b.dataset.do]); save(); box.innerHTML = dilHtml(id); wire(); }); const r = $('[data-dr]', box); if (r) r.onclick = () => { ST.dil[id] = []; save(); box.innerHTML = dilHtml(id); wire(); }; $$('[data-aq]', box).forEach(b => b.onclick = () => AI.open({ctx:id, q:b.dataset.aq})); }; wire(); }
  if (id === 'sector') { const wire = () => { $$('#secq [data-aq]', root).forEach(b => b.onclick = () => AI.open({ctx:id, q:b.dataset.aq, mode:'lib'})); const c = $('[data-cpy]', root); if (c) c.onclick = async () => { const x = CLIMA.sectors[ST.sec || 0]; const t = 'Preguntas para el board · ' + x.n + '\n\n' + x.g.map(([h, qs]) => h + '\n' + qs.map((q, k) => (k + 1) + '. ' + q).join('\n')).join('\n\n'); try { await navigator.clipboard.writeText(t); toast('Preguntas copiadas'); } catch (e) { toast('No se pudo copiar; selecciónelas y cópielas a mano'); } }; }; wire(); $$('[data-sec]', root).forEach(b => b.onclick = () => { ST.sec = +b.dataset.sec; save(); $$('[data-sec]', root).forEach(x => x.classList.toggle('on', x === b)); $('#secq', root).innerHTML = secHtml(ST.sec); wire(); }); }
  if (id === 'diag') $$('[data-dk]', root).forEach(b => b.onclick = () => { ST.diag[b.dataset.dk] = +b.dataset.dv; save(); $$(`[data-dk="${b.dataset.dk}"]`, root).forEach(x => x.classList.toggle('on', x === b)); $('#dres', root).innerHTML = dres(); $$('#dres [data-lead]', root).forEach(x => x.onclick = leadForm); $$('#dres [data-aq]', root).forEach(x => x.onclick = () => AI.open({ctx:'diag', q:x.dataset.aq})); renderHome(); });
  if (id === 'mapa') $$('[data-ct]', root).forEach(b => b.onclick = () => { ST.mapSel = b.dataset.ct; save(); $('.sh-body .content').innerHTML = R.mapa(); bind('mapa', $('.sh-body .content')); });
  if (id === 'noticias') loadNews().then(([sel, auto]) => { const s = $('#nwsel', root), a = $('#nwauto', root); if (!s) return;
    const si = ((auto && auto.curated && auto.curated.length ? auto.curated : sel.items) || []).slice().sort((x, y) => (y.date || '').localeCompare(x.date || ''));
    s.innerHTML = si.length ? `<h4 class="dimh">Selección de iDirectores</h4><div class="ngrid">${si.map(newsCard).join('')}</div>` : '';
    const urls = new Set(si.map(x => x.url)); const ai = auto && auto.items ? auto.items.filter(x => !urls.has(x.url)) : [];
    a.innerHTML = ai.length ? `<h4 class="dimh">Radar automático</h4><p class="muted" style="font-size:13px;margin:-4px 0 12px">Se actualiza cada seis horas con búsquedas sobre clima, sostenibilidad y regulación. Actualizado: ${new Date(auto.updated).toLocaleString('es-CO', {dateStyle:'medium', timeStyle:'short'})}.</p><div class="ngrid">${ai.map((n, k) => newsCard(n, k + 2)).join('')}</div>` : (auto ? '' : '<p class="muted" style="font-size:13px;margin-top:14px">En la página publicada, esta sección suma un radar automático que se actualiza cada seis horas.</p>');
    $$('[data-aq]', root).forEach(x => x.onclick = () => AI.open({ctx: id, q: x.dataset.aq, mode: 'lib'})); });
  if (id === 'cronologia') { const tl = $('.tl', root), w = $('.tlw', root), cnt = $('#tlc', root);
    const upd = () => { const vis = $$('.te', tl).filter(e => e.style.display !== 'none'); const first = vis.findIndex(e => e.offsetLeft + e.offsetWidth / 2 > tl.scrollLeft); const per = Math.max(1, Math.round(tl.clientWidth / 316)); cnt.textContent = vis.length ? `Hitos ${Math.max(1, first + 1)}–${Math.min(vis.length, first + per)} de ${vis.length}` : ''; w.classList.toggle('atl', tl.scrollLeft < 8); w.classList.toggle('atr', tl.scrollLeft + tl.clientWidth > tl.scrollWidth - 8); $('[data-tl="-1"]', root).disabled = tl.scrollLeft < 8; $('[data-tl="1"]', root).disabled = tl.scrollLeft + tl.clientWidth > tl.scrollWidth - 8; };
    $$('[data-tl]', root).forEach(b => b.onclick = () => { tl.scrollBy({left: +b.dataset.tl * Math.max(316, tl.clientWidth * .8), behavior: 'smooth'}); });
    tl.addEventListener('scroll', upd, {passive: true}); tl.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && tl.scrollWidth > tl.clientWidth) { const atEnd = (e.deltaY > 0 && tl.scrollLeft + tl.clientWidth >= tl.scrollWidth - 2) || (e.deltaY < 0 && tl.scrollLeft <= 0); if (!atEnd) { e.preventDefault(); tl.scrollLeft += e.deltaY; } } }, {passive: false});
    let dn = null; tl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('a,button')) return; dn = {x: e.clientX, s: tl.scrollLeft}; tl.classList.add('drag'); }); addEventListener('pointermove', e => { if (dn) tl.scrollLeft = dn.s - (e.clientX - dn.x); }); addEventListener('pointerup', () => { dn = null; tl.classList.remove('drag'); });
    $$('[data-tg]', root).forEach(b => b.onclick = () => { $$('[data-tg]', root).forEach(x => x.classList.toggle('on', x === b)); $$('.te', root).forEach(e => e.style.display = !b.dataset.tg || e.dataset.g === b.dataset.tg ? '' : 'none'); tl.scrollLeft = 0; upd(); });
    requestAnimationFrame(upd); }
  if (id === 'glosario') { const re = () => { $('#gll', root).innerHTML = glCards(); wg(); }; const wg = () => $$('[data-gk]', root).forEach(b => b.onclick = () => { ST.glos[b.dataset.gk] = ST.glos[b.dataset.gk] === b.dataset.gv ? null : b.dataset.gv; save(); $('#glc', root).textContent = `${CLIMA.glossary.filter(g => ST.glos[g.t] === 'ok').length} de ${CLIMA.glossary.length}`; re(); }); $('#gls', root).oninput = e => { GF.q = e.target.value; re(); }; $$('[data-gc]', root).forEach(b => b.onclick = () => { GF.c = b.dataset.gc; $$('[data-gc]', root).forEach(x => x.classList.toggle('on', x === b)); re(); }); $('#glrv', root).onclick = e => { e.preventDefault(); GF.rv = !GF.rv; e.target.textContent = GF.rv ? 'ver todos' : 'ver solo por repasar'; re(); }; wg(); }
  if (id === 'preguntas') { const cnt = () => $('#qn', root).textContent = Object.values(ST.qs).filter(Boolean).length + ' seleccionadas'; $$('[data-qk]', root).forEach(c => c.onchange = () => { ST.qs[c.dataset.qk] = c.checked; save(); cnt(); }); $('[data-qcopy]', root).onclick = async () => { const t = CLIMA.questions.map((g, gi) => { const s = g.q.filter((_, qi) => ST.qs[gi + '_' + qi]); return s.length ? g.g.toUpperCase() + '\n' + s.map(x => '• ' + x).join('\n') : ''; }).filter(Boolean).join('\n\n'); if (!t) return toast('Seleccione al menos una pregunta'); try { await navigator.clipboard.writeText('Preguntas para la próxima sesión · Climate Governance · iDirectores\n\n' + t); toast('Lista copiada'); } catch (e) { toast('No se pudo copiar desde este navegador'); } }; cnt(); }
  if (id === 'quiz') { const draw = () => { $('.sh-body .content').innerHTML = R.quiz(); bind('quiz', $('.sh-body .content')); }; $$('[data-qa]', root).forEach(b => b.onclick = () => { ST.quiz[b.dataset.qa] = +b.dataset.qo; save(); draw(); }); const Q = QZ(), ans = Object.keys(ST.quiz).length; if (ans === Q.length) { const ok = Q.filter((q, i) => ST.quiz[i] === q.a).length; $('#qzr', root).innerHTML = `<div class="verdict"><h4>${ok} de ${Q.length}</h4><p style="margin:0">${ok >= 7 ? 'Podría defender el tema en la próxima sesión.' : ok >= 5 ? 'Tiene la base. Repase el glosario y la cápsula de NIIF S2.' : 'Vale la pena empezar por las lecturas rápidas.'}</p><button class="btn btn-d btn-s" style="margin-top:12px" id="qzrs">Repetir</button></div>`; $('#qzrs', root).onclick = () => { ST.quiz = {}; save(); draw(); }; } }
  if (id === 'diez') { const box = $('#rank .ord', root); $$('[data-mv]', box).forEach(b => b.onclick = () => { const row = b.parentElement, mv = +b.dataset.mv; if (mv < 0 && row.previousElementSibling) box.insertBefore(row, row.previousElementSibling); if (mv > 0 && row.nextElementSibling) box.insertBefore(row.nextElementSibling, row); ST.rank.o = $$('div', box).map(r => +r.dataset.i); save(); }); $('[data-rk]', root).onclick = () => { const cur = $$('div', box).map(r => +r.dataset.i), ok = cur.filter((v, i) => v === i).length; $('#rkres', root).innerHTML = `<div class="gap"><b>${ok} de 6 en su lugar.</b> La secuencia recomendada: primero el posicionamiento (dirección), luego datos y escenarios (freno), después metas e incentivos (acelerador) y por último la comunicación. Invertir el orden, anunciando primero, es la ruta más corta al greenwashing.</div>`; }; }
  if (id === 'posicion') $$('[data-pv]', root).forEach(b => b.onclick = () => { ST.poll.v = +b.dataset.pv; save(); $('#poll', root).outerHTML = pollBox(); bind('posicion', root); });
  if (id === 'biblioteca') lib().then(() => { const lg = $('#lg', root); const dr = () => { lg.innerHTML = libCards(); wireDocs(lg); $$('[data-askdoc]', lg).forEach(b => b.onclick = () => AI.open({doc:b.dataset.askdoc})); }; dr(); $$('[data-lc]', root).forEach(b => b.onclick = () => { LF = b.dataset.lc; $$('[data-lc]', root).forEach(x => x.classList.toggle('on', x === b)); dr(); });
    const go = () => { const v = $('#ls', root).value.trim(), box = $('#hits', root); if (!v) { box.innerHTML = ''; return; } const hs = search([v], {k:8, per:2}); box.innerHTML = `<p class="muted" style="font-size:13px;margin:14px 0 4px">${hs.length ? 'Fragmentos más relevantes en el texto completo' : 'Sin resultados. Pruebe en inglés: muchos documentos están en ese idioma.'}</p>` + hs.map(h => { const t = h.text.replace(/\s+/g, ' '), w = toks(v)[0] || '', ix = w ? norm(t).indexOf(w) : -1, at = ix < 0 ? 0 : Math.max(0, ix - 120); return `<div class="hit" data-doc="${h.doc.id}" data-page="${h.pi}" data-hl="${esc(v)}"><b>${esc(h.doc.title)}${pgLabel(h.doc, h.pi)}</b>…${esc(t.slice(at, at + 280))}…</div>`; }).join(''); wireDocs(box); };
    $('[data-ls]', root).onclick = go; $('#ls', root).onkeydown = e => { if (e.key === 'Enter') go(); }; }).catch(e => { $('#lg', root).innerHTML = `<p class="muted">${esc(e.message)}</p>`; });
}

/* ---------- hoja de cápsula ---------- */
function openC(id){
  const c = byC(id); if (!c) return; ST.seen[id] = 1; ST.last = id; save(); renderHome();
  const sh = $('#sheet');
  sh.innerHTML = `<div class="sh-top"><div class="wrap"><button class="x" data-close aria-label="Cerrar">×</button><div class="ttl">${esc(c.t)}</div><div class="jump"><button data-jt>Todo el contenido ▾</button><div class="jmenu hide">${C.map(x => `<a href="#${x.id}"><span class="ok">${ST.seen[x.id] ? '✓' : ''}</span>${esc(x.t)}<small>${x.k}</small></a>`).join('')}</div></div><button class="btn btn-o btn-s" data-ai>Pregúntele a la IA</button></div></div>
   <div class="sh-hero"><div class="bg" style="background-image:url(${IMG(c.img || 'board')})"></div><div class="wrap"><div class="tg" style="display:flex;gap:8px"><span class="pill o">${c.k}</span>${c.min ? `<span class="pill">${c.min} min</span>` : ''}</div><h1>${esc(c.t)}</h1><p>${esc(c.sum)}</p></div></div>
   <div class="sh-body"><div class="content">${R[id]()}</div>${askbar(c)}<h3 style="font-size:24px;margin-top:10px">Siga por aquí</h3><div class="next">${c.rel.map(r => cardHtml(byC(r), true)).join('')}</div></div>`;
  sh.classList.add('open'); sh.scrollTop = 0; document.body.style.overflow = 'hidden';
  $('[data-close]', sh).onclick = () => closeC(); $('[data-ai]', sh).onclick = () => AI.open({ctx:id});
  $('[data-jt]', sh).onclick = e => { e.stopPropagation(); $('.jmenu', sh).classList.toggle('hide'); };
  bind(id, $('.content', sh)); $$('.askbar [data-aq]', sh).forEach(b => b.onclick = () => b.dataset.aq ? AI.open({ctx:id, q:b.dataset.aq}) : AI.open({ctx:id}));
  $$('.next .card', sh).forEach(b => b.onclick = () => { location.hash = b.dataset.c; });
  AI.ctx = id; if ($('#drw').classList.contains('open')) drawAI();
  if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
}
function closeC(fromNav){ $('#sheet').classList.remove('open'); document.body.style.overflow = ''; AI.ctx = null; if (fromNav !== true && location.hash) { try { history.pushState(null, '', location.pathname + location.search); } catch (e) { history.replaceState(null, '', location.pathname + location.search); } } }
document.addEventListener('click', () => { const j = $('.jmenu'); if (j) j.classList.add('hide'); });
function route(){ const h = location.hash.slice(1); if (byC(h)) openC(h); else if (h === 'consultor') AI.open({}); else if ($('#sheet').classList.contains('open')) closeC(true); }
window.addEventListener('hashchange', () => { $$('.rd').forEach(m => m.remove()); route(); });

/* ---------- formulario de activación ---------- */
function leadForm(){
  const r = dcalc(), L = CLIMA.levels, m = document.createElement('div'); m.className = 'fm';
  if (ST.lead.sent) { m.innerHTML = `<div class="in"><h3>Solicitud registrada</h3><p>${esc(ST.lead.sent)}</p><button class="btn btn-o" data-x>Cerrar</button></div>`; }
  else m.innerHTML = `<div class="in"><span class="lbl">Governance Consultants</span><h3>Conversemos sobre su board</h3><p>Un socio de Governance Consultants le contacta para conversar sobre su board y sobre cómo sería un proceso de activación en climate governance. Sin costo y sin compromiso.</p>
   <form class="fg" id="lf"><label>Nombre<input name="name" required></label><label>Rol en el board<input name="role" placeholder="Ej. Miembro independiente"></label><label>Organización<input name="org" required></label><label>Correo de contacto<input name="email" type="email" required></label><label>Tipo de organización<select name="orgType"><option>Compañía listada</option><option>Empresa familiar</option><option>Holding o grupo empresarial</option><option>Entidad financiera</option><option>Empresa estatal</option><option>Otra</option></select></label><label>País<input name="country" placeholder="Ej. Colombia"></label><label class="f">Qué le gustaría resolver<textarea name="msg" rows="3">${r.done ? `Nuestro diagnóstico nos ubica como board ${L[r.level]} y queremos ser ${L[r.amb]}.` : ''}</textarea></label><div class="f" style="display:flex;gap:10px"><button class="btn btn-o" type="submit">Solicitar conversación</button><button class="btn btn-g" type="button" data-x>Cancelar</button></div></form></div>`;
  document.body.appendChild(m); $$('[data-x]', m).forEach(b => b.onclick = () => m.remove()); m.onclick = e => { if (e.target === m) m.remove(); };
  const f = $('#lf', m); if (f) f.onsubmit = async e => { e.preventDefault(); const v = Object.fromEntries(new FormData(f).entries()); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || '')) return toast('Escriba un correo válido');
    const payload = {type:'activacion-clima', ...v, diag: r.done ? {hoy:L[r.level], quiere:L[r.amb], dims:r.dims} : null};
    payload.at = new Date().toISOString(); let msg = null;
    try { const db = await getDb(); if (db) { const u = await getUser(); const uid = u && await u.id(); if (uid) { await db.doc('solicitudes/' + uid).set(payload); msg = 'Gracias. Su solicitud quedó registrada y el equipo de Governance Consultants le contactará pronto.'; } } } catch (err) {}
    if (!msg) try { const x = await fetch(API + 'data?kind=requests', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(payload)}); if (!x.ok) throw 0; msg = 'Gracias. Su solicitud llegó al equipo de Governance Consultants; le contactaremos en 24 horas hábiles.'; } catch (err) {}
    let mailed = false; try { const a = await fetch(API + 'aviso-activacion', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(payload)}); mailed = a.ok; } catch (e) {}
    if (!msg && mailed) msg = 'Gracias. Su solicitud llegó al equipo de Governance Consultants; le contactaremos en 24 horas hábiles.';
    if (!msg) { try { const k = JSON.parse(localStorage.getItem('cg2_leads') || '[]'); k.push(payload); localStorage.setItem('cg2_leads', JSON.stringify(k)); } catch (x) {} msg = 'No pudimos enviar su solicitud desde aquí. Escríbanos a contacto@governanceconsultants.com y con gusto conversamos sobre su board.'; }
    ST.lead.sent = msg; save(); m.remove(); leadForm(); };
}

/* ---------- inicio ---------- */
function vizHtml(v){
  if (v === 'radar') { const r = dcalc(); return `<div class="viz" style="background:radial-gradient(600px 300px at 80% 30%,rgba(240,146,16,.35),transparent 60%),linear-gradient(135deg,#071E2B,#12405A)"><div style="position:absolute;right:26px;top:50%;transform:translateY(-50%);width:230px;opacity:.95">${radar(r.done ? r : {dims:{pos:1.6, risk:.8, inc:.4, ops:1.2}, amb:2}, 230).replace(/<text[^>]*>[^<]*<\/text>/g, '').replace(/#E7E2D7/g, 'rgba(255,255,255,.22)')}</div></div>`; }
  if (v === 'tiles') return `<div class="viz" style="background:linear-gradient(135deg,#0B3044,#071E2B)"><div style="position:absolute;right:44px;top:22px;display:grid;grid-template-columns:repeat(3,30px);gap:5px;opacity:.95">${['MX','','','','CR','','','PA','','','CO','','','PE','BR','','CL',''].map(c => { const reg = c && CLIMA.region.find(x => x.p === ISO[c]); return c ? `<span style="height:30px;border-radius:8px;display:grid;place-items:center;font:700 10.5px var(--disp);background:${{ob:'#1FA391', ap:'#F09210', vo:'#2D6CDF', fu:'#6C5CE7'}[reg.k]}">${c}</span>` : '<span></span>'; }).join('')}</div></div>`;
  if (v === 'words') return `<div class="viz" style="background:linear-gradient(135deg,#12405A,#071E2B);overflow:hidden"><div style="position:absolute;inset:18px 18px 150px;overflow:hidden;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;opacity:.55;font:600 12px var(--sans)">${CLIMA.glossary.slice(0, 26).map(g => `<span style="border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:3px 9px">${g.t}</span>`).join('')}</div></div>`;
  return '';
}
function cardHtml(c, small){
  return `<button class="card ${small ? '' : c.size || ''}" data-c="${c.id}" data-tags="${c.tags.join(' ')}" data-min="${c.min}">${c.viz && !small ? vizHtml(c.viz) : `<div class="im" style="background-image:url(${IMG(c.img || 'board')})"></div>`}${ST.seen[c.id] ? '<span class="done">✓</span>' : ''}<div class="ct"><div class="tg"><span class="pill ${c.tags.includes('simulacion') ? 'o' : ''}">${c.k}</span>${c.min ? `<span class="pill">${c.min} min</span>` : ''}</div><h3>${esc(c.t)}</h3>${small ? '' : `<p>${esc(c.sum)}</p>`}</div></button>`;
}
let FLT = '';
function renderHome(){
  const g = $('#bento'); if (!g) return;
  g.innerHTML = C.map(c => cardHtml(c)).join('');
  $$('.card', g).forEach(b => b.onclick = () => { location.hash = b.dataset.c; });
  applyFlt();
  const cont = $('#cont'); if (cont) { const seen = Object.keys(ST.seen); const last = ST.last && byC(ST.last);
    const sug = (last ? last.rel : ['por-que', 'diag', 'niif']).filter(x => !ST.seen[x]).slice(0, 3);
    const list = sug.length ? sug : C.filter(c => !ST.seen[c.id]).slice(0, 3).map(c => c.id);
    cont.innerHTML = `<div class="contb"><div><span class="lbl">${last ? 'Continúe su recorrido' : 'Si es su primera vez'}</span><b>${last ? 'Lo último que vio: ' + esc(last.t) : 'Tres buenos puntos de partida'}</b></div><div class="contc">${list.map(id => { const c = byC(id); return `<button data-c="${id}"><span>${c.k}${c.min ? ' · ' + c.min + ' min' : ''}</span>${esc(c.t)}</button>`; }).join('')}</div></div>`;
    $$('#cont [data-c]').forEach(b => b.onclick = () => { location.hash = b.dataset.c; }); }
  const n = Object.keys(ST.seen).length, p = n / C.length;
  $('#prog').innerHTML = `<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="3"/><circle cx="18" cy="18" r="15" fill="none" stroke="#F09210" stroke-width="3" stroke-linecap="round" stroke-dasharray="${94.2 * p} 94.2" transform="rotate(-90 18 18)"/></svg><span>${n} de ${C.length} explorados</span>`;
}
function applyFlt(){
  $$('#bento .card').forEach(b => { const c = byC(b.dataset.c); let on = true;
    if (FLT === 't3') on = c.min && c.min <= 4; else if (FLT === 't10') on = c.min && c.min <= 8; else if (FLT) on = c.tags.includes(FLT);
    b.classList.toggle('dim', !on); });
  $$('#flt button').forEach(x => x.classList.toggle('on', x.dataset.f === FLT));
}
const QUOTES = [
 ['Enséñales cuánto están perdiendo en ingresos y cuánto podrían perder si no atienden los riesgos climáticos.'],
 ['Al elegir a los miembros del board, además de su expertise técnico, hay que considerar qué tan desarrollado está el director en liderazgo sostenible.'],
 ['Empezar de manera didáctica, con temas prácticos que se puedan implementar poco a poco en la empresa y que generen valor.'],
 ['El primer reto es involucrar al equipo de la administración al mismo tiempo que al board.'],
 ['Necesitamos manuales o ejemplos para implementar por tipo de industria.'],
];
let QI = 0;
function drawQ(){ $('#vq').style.opacity = 0; setTimeout(() => { $('#vq').textContent = QUOTES[QI][0]; $('#vq').style.opacity = 1; $$('#qd button').forEach((b, i) => b.classList.toggle('on', i === QI)); }, 250); }

function init(){
  $('#bento') && renderHome();
  $$('#flt button').forEach(b => b.onclick = () => { FLT = FLT === b.dataset.f ? '' : b.dataset.f; applyFlt(); });
  $$('[data-time]').forEach(b => b.onclick = () => { FLT = b.dataset.time; applyFlt(); $('#explorar').scrollIntoView({behavior:'smooth'}); });
  const ha = $('#hask'); const goAsk = () => { const v = ha.value.trim(); ha.value = ''; AI.open(v ? {q:v, mode:'lib'} : {}); };
  $('#haskb').onclick = goAsk; ha.onkeydown = e => { if (e.key === 'Enter') goAsk(); };
  const ph = ['¿Qué le exige la NIIF S2 a mi board?','¿Debo atar el bono del CEO a una meta climática?','¿Qué cambió en Brasil y Chile este año?','¿Cómo escruto una meta net zero?'];
  let pi = 0; setInterval(() => { if (document.activeElement !== ha) { pi = (pi + 1) % ph.length; ha.placeholder = ph[pi]; } }, 3200);
  $$('[data-hq]').forEach(b => b.onclick = () => AI.open({q:b.dataset.hq, mode:'lib'}));
  $$('[data-open]').forEach(b => b.onclick = () => { location.hash = b.dataset.open; });
  $$('[data-ai]').forEach(b => b.onclick = () => AI.open({}));
  $$('[data-lead]').forEach(b => b.onclick = leadForm);
  $('#fab').onclick = () => AI.open({}); $('#drw .x').onclick = AI.close;
  $$('#drw .md button').forEach(b => b.onclick = () => { AI.mode = b.dataset.m; drawAI(); });
  const go = () => { const t = $('#aiq'); const v = t.value; t.value = ''; send(v); };
  $('#aisend').onclick = go; $('#aiq').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } };
  const nav = $('.nav'), onS = () => nav.classList.toggle('solid', scrollY > 60); addEventListener('scroll', onS, {passive:true}); onS();
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12}); $$('.rev').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, to = +el.dataset.n, t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('es-CO'); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); cio.unobserve(el); }), {threshold:.6}); $$('[data-n]').forEach(el => cio.observe(el));
  route(); lib().catch(() => {});
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
