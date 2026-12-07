// /api/chat · IA de Climate Governance Essentials (iDirectores)
// Función serverless de Vercel (Node 20+). La página busca en la biblioteca del lado del cliente
// y envía aquí las instrucciones (system) y la conversación. La clave nunca llega al navegador.
//
// Proveedor de IA: OpenAI (recomendado si la organización ya tiene cuenta de API) o Anthropic.
//   AI_PROVIDER            (opcional)  "openai" o "anthropic". Si se omite, usa OpenAI cuando existe OPENAI_API_KEY.
//
// OpenAI (API de Responses):
//   OPENAI_API_KEY         (obligatoria con OpenAI) clave de https://platform.openai.com/api-keys
//   OPENAI_MODEL           (opcional)  modelo principal; por defecto gpt-6.2-sol
//   OPENAI_MODEL_FAST      (opcional)  modelo para la búsqueda en la biblioteca; por defecto gpt-6-luna
//   OPENAI_EFFORT          (opcional)  razonamiento del modelo principal; por defecto "low" (respuestas ágiles)
//   OPENAI_EFFORT_FAST     (opcional)  razonamiento del modelo rápido; por defecto "none"
//
// Anthropic (alternativa):
//   ANTHROPIC_API_KEY, ANTHROPIC_MODEL (claude-sonnet-5-5), ANTHROPIC_MODEL_FAST (claude-haiku-5-5)
//
// Respuestas: con quick=true devuelve JSON {text}. Si no, devuelve el texto en streaming
// (text/plain, por fragmentos), para que la respuesta aparezca mientras se escribe.

const MAX_MESSAGES = 30;
const MAX_CHARS = 60000;

function provider() {
  const p = (process.env.AI_PROVIDER || '').toLowerCase();
  if (p === 'openai' || p === 'anthropic') return p;
  return process.env.OPENAI_API_KEY ? 'openai' : 'anthropic';
}

// Lee un flujo SSE y llama a onEvent con cada objeto JSON de las líneas "data:".
async function readSSE(body, onEvent) {
  const reader = body.getReader(), dec = new TextDecoder(); let buf = '';
  for (;;) {
    const {value, done} = await reader.read(); if (done) break;
    buf += dec.decode(value, {stream: true});
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim(); if (!data || data === '[DONE]') continue;
      try { onEvent(JSON.parse(data)); } catch (e) {}
    }
  }
}

async function errorMessage(r, fallback) {
  try { const j = await r.json(); return (j.error && (j.error.message || j.error)) || fallback; } catch (e) { return fallback; }
}

/* ---------- OpenAI · Responses API ---------- */
async function callOpenAI({system, msgs, quick, res}) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(500).json({error: 'Falta OPENAI_API_KEY en el servidor'});
  const model = quick ? (process.env.OPENAI_MODEL_FAST || 'gpt-6-luna') : (process.env.OPENAI_MODEL || 'gpt-6.2-sol');
  const effort = quick ? (process.env.OPENAI_EFFORT_FAST || 'none') : (process.env.OPENAI_EFFORT || 'low');
  const payload = {
    model,
    instructions: String(system),
    input: msgs.map(m => ({role: m.role, content: m.content})),
    max_output_tokens: quick ? 2000 : 6000,
    stream: !quick,
    store: false
  };
  if (effort && effort !== 'default') payload.reasoning = {effort};

  let r;
  try {
    r = await fetch('https://api.openai.com/v1/responses', {method: 'POST',
      headers: {'content-type': 'application/json', authorization: 'Bearer ' + key}, body: JSON.stringify(payload)});
  } catch (e) { return res.status(502).json({error: 'No se pudo contactar al proveedor de IA'}); }
  if (!r.ok) return res.status(502).json({error: await errorMessage(r, 'Error del proveedor de IA')});

  if (quick) {
    const j = await r.json();
    const text = j.output_text || (j.output || []).filter(o => o.type === 'message')
      .flatMap(o => o.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('');
    return res.status(200).json({text});
  }
  res.writeHead(200, {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no'});
  try {
    await readSSE(r.body, ev => { if (ev.type === 'response.output_text.delta' && ev.delta) res.write(ev.delta); });
  } catch (e) {}
  res.end();
}

/* ---------- Anthropic · Messages API ---------- */
async function callAnthropic({system, msgs, quick, res}) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({error: 'Falta ANTHROPIC_API_KEY en el servidor'});
  const model = quick ? (process.env.ANTHROPIC_MODEL_FAST || 'claude-haiku-5-5') : (process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5');
  const payload = {model, max_tokens: quick ? 2000 : 6000, system: String(system), messages: msgs, stream: !quick};
  if (/sonnet-5-5/.test(model)) payload.thinking = {type: 'between_tools'};

  let r;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', {method: 'POST',
      headers: {'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01'}, body: JSON.stringify(payload)});
  } catch (e) { return res.status(502).json({error: 'No se pudo contactar al proveedor de IA'}); }
  if (!r.ok) return res.status(502).json({error: await errorMessage(r, 'Error del proveedor de IA')});

  if (quick) {
    const j = await r.json();
    return res.status(200).json({text: (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('')});
  }
  res.writeHead(200, {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no'});
  try {
    await readSSE(r.body, ev => { if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') res.write(ev.delta.text); });
  } catch (e) {}
  res.end();
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({error: 'Método no permitido'}); }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const {system = '', messages = [], quick = false} = body || {};
  const msgs = (Array.isArray(messages) ? messages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return res.status(400).json({error: 'La conversación debe terminar con un mensaje del usuario'});
  const size = String(system).length + msgs.reduce((n, m) => n + m.content.length, 0);
  if (size > MAX_CHARS) return res.status(413).json({error: 'La conversación es demasiado larga'});

  const args = {system, msgs, quick: !!quick, res};
  return provider() === 'openai' ? callOpenAI(args) : callAnthropic(args);
};
