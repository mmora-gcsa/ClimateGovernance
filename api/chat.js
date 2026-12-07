// /api/chat · IA de Climate Governance Essentials (iDirectores Academia)
// Función serverless de Vercel (Node 18+). La página busca en la biblioteca del lado del cliente
// y envía aquí las instrucciones (system) y la conversación. La clave nunca llega al navegador.
//
// Variables de entorno en Vercel:
//   ANTHROPIC_API_KEY     (obligatoria)
//   ANTHROPIC_MODEL       (opcional)  modelo principal; por defecto claude-sonnet-5-5
//   ANTHROPIC_MODEL_FAST  (opcional)  modelo para la expansión de búsqueda; por defecto claude-haiku-5-5
//
// Respuestas: con quick=true devuelve JSON {text}. Si no, devuelve el texto en streaming
// (text/plain, por fragmentos), para que la respuesta aparezca mientras se escribe.

const MAX_MESSAGES = 30;
const MAX_CHARS = 60000;

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({error: 'Método no permitido'}); }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({error: 'Falta ANTHROPIC_API_KEY en el servidor'});

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const {system = '', messages = [], quick = false} = body || {};
  const msgs = (Array.isArray(messages) ? messages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return res.status(400).json({error: 'La conversación debe terminar con un mensaje del usuario'});
  const size = String(system).length + msgs.reduce((n, m) => n + m.content.length, 0);
  if (size > MAX_CHARS) return res.status(413).json({error: 'La conversación es demasiado larga'});

  const model = quick ? (process.env.ANTHROPIC_MODEL_FAST || 'claude-haiku-5-5') : (process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5');
  const payload = {model, max_tokens: quick ? 2000 : 6000, system: String(system), messages: msgs, stream: !quick};
  // En Sonnet 5.5 el razonamiento previo está activo por defecto; para respuestas de chat ágiles se omite.
  if (/sonnet-5-5/.test(model)) payload.thinking = {type: 'between_tools'};

  let r;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', {method: 'POST',
      headers: {'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01'}, body: JSON.stringify(payload)});
  } catch (e) { return res.status(502).json({error: 'No se pudo contactar al proveedor de IA'}); }
  if (!r.ok) { let m = 'Error del proveedor de IA'; try { const j = await r.json(); m = (j.error && j.error.message) || m; } catch (e) {} return res.status(502).json({error: m}); }

  if (quick) {
    const j = await r.json();
    return res.status(200).json({text: (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('')});
  }
  // streaming: reenvía solo el texto de la respuesta
  res.writeHead(200, {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no'});
  const reader = r.body.getReader(), dec = new TextDecoder(); let buf = '';
  try {
    for (;;) {
      const {value, done} = await reader.read(); if (done) break;
      buf += dec.decode(value, {stream: true});
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:')) continue;
        try { const ev = JSON.parse(line.slice(5)); if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') res.write(ev.delta.text); } catch (e) {}
      }
    }
  } catch (e) {}
  res.end();
};
