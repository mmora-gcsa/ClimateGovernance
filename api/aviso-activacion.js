// /api/aviso-activacion · Aviso por correo de nuevas solicitudes de activación
// Función serverless de Vercel (Node 18+). La página la llama después de registrar una solicitud.
//
// Variables de entorno en Vercel:
//   RESEND_API_KEY  (obligatoria)  clave de https://resend.com (o adapte el envío a su proveedor de correo)
//   AVISO_FROM      (obligatoria)  remitente verificado en el proveedor, p. ej. "iDirectores <avisos@idirectores.com>"
//   AVISO_TO        (opcional)     destinatario; por defecto contacto@governanceconsultants.com

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).slice(0, 2000);

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({error: 'Método no permitido'}); }
  const key = process.env.RESEND_API_KEY, from = process.env.AVISO_FROM, to = process.env.AVISO_TO || 'contacto@governanceconsultants.com';
  if (!key || !from) return res.status(500).json({error: 'Falta configurar RESEND_API_KEY o AVISO_FROM'});
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (b.type !== 'activacion-clima' || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || '')) return res.status(400).json({error: 'Solicitud no válida'});
  const diag = b.diag ? `<p><b>Diagnóstico:</b> hoy ${esc(b.diag.hoy)}, quiere ser ${esc(b.diag.quiere)}</p>` : '<p><b>Diagnóstico:</b> no lo completó</p>';
  const html = `<h2>Nueva solicitud: activación en climate governance</h2>
    <p><b>Nombre:</b> ${esc(b.name)}<br><b>Rol en el board:</b> ${esc(b.role)}<br><b>Organización:</b> ${esc(b.org)} (${esc(b.orgType)})<br><b>País:</b> ${esc(b.country)}<br><b>Correo:</b> ${esc(b.email)}</p>
    ${diag}<p><b>Mensaje:</b><br>${esc(b.msg).replace(/\n/g, '<br>')}</p><p style="color:#888">Enviado desde Climate Governance Essentials · iDirectores Academia</p>`;
  try {
    const r = await fetch('https://api.resend.com/emails', {method:'POST', headers:{'content-type':'application/json', authorization:'Bearer ' + key},
      body: JSON.stringify({from, to:[to], reply_to: b.email, subject: `Solicitud de activación: ${String(b.org || b.name || '').slice(0, 80)}`, html})});
    if (!r.ok) return res.status(502).json({error: 'El proveedor de correo rechazó el envío'});
    return res.status(200).json({ok: true});
  } catch (e) { return res.status(502).json({error: 'No se pudo enviar el aviso'}); }
};
