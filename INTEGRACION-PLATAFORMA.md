# Climate Governance Essentials · integración en iDirectores Academia (versión 2)

Una experiencia independiente que se abre como un curso más del catálogo.

## Contenido del paquete

| Archivo | Para qué sirve |
|---|---|
| `clima/index.html` | La experiencia completa, en un solo archivo. |
| `clima/clima-lib.json` | El índice de la biblioteca: el texto de los 27 documentos que usan la IA y el buscador (unos 3 MB). |
| `clima/docs/` | Los 20 documentos de terceros en su PDF original, comprimidos (unos 60 MB). Se muestran dentro de la experiencia, página por página. |
| `clima/covers/` | La portada de cada documento, para la biblioteca. |
| `clima/pdfjs/` | El visor de PDF (PDF.js de Mozilla, licencia Apache 2.0). Va incluido; no depende de servicios externos. |
| `clima/img/` | Las fotografías, tomadas de Unsplash. |
| `api/chat.js` | La IA ("Pregúntele a la IA"). |
| `api/aviso-activacion.js` | Envía un correo a contacto@governanceconsultants.com por cada solicitud de activación. |

---

## 1. Publicar la experiencia

1. Copie la carpeta `clima/` en la carpeta pública del proyecto. Debe quedar en `https://<dominio>/clima/`.
2. Copie los dos archivos de `api/` dentro de la carpeta `api/` del proyecto, junto a `content`, `auth` y `data`.
   La página llama a las rutas **absolutas** `/api/chat`, `/api/aviso-activacion` y `/api/data?kind=requests`, así que funciona aunque esté dentro de `/clima/`.
3. En el catálogo, cree la tarjeta del curso "Climate Governance Essentials" con enlace a `/clima/`.

## 2. Dejar la IA funcionando

### a) Cuenta y clave de Anthropic
1. Cree una organización en https://platform.claude.com (o use la de Governance Consultants), cargue saldo o un medio de pago y genere una **API key**.
2. Ponga un **límite de gasto mensual** en la consola. Es la protección más sencilla contra el uso abusivo.

### b) Variables de entorno en Vercel
Configúrelas en Project → Settings → Environment Variables, para Production y Preview:

| Variable | Valor |
|---|---|
| `ANTHROPIC_API_KEY` | La clave generada. **Nunca** debe ir en el HTML ni en el repositorio. |
| `ANTHROPIC_MODEL` | Opcional. Por defecto `claude-sonnet-5-5`. |
| `ANTHROPIC_MODEL_FAST` | Opcional. Por defecto `claude-haiku-5-5`. Se usa para la búsqueda en la biblioteca. |

Después de crear las variables, **vuelva a desplegar**: Vercel solo las aplica a los despliegues nuevos.

> Los modelos se retiran con el tiempo. `claude-sonnet-4-5` se retira el 30 de noviembre de 2026, por eso el código ya usa la familia 5.5. Revise https://platform.claude.com/docs/en/about-claude/model-deprecations una vez al año y actualice `ANTHROPIC_MODEL` si hace falta.

### c) Formato de módulos
`api/chat.js` y `api/aviso-activacion.js` usan `module.exports` (CommonJS). Si el `package.json` del proyecto tiene `"type": "module"`, cambie la línea `module.exports = async (req, res) => {` por `export default async function handler(req, res) {` y cierre la función igual que las demás funciones del proyecto.

### d) Duración de las funciones
Con Fluid compute, que viene activado por defecto, las funciones pueden correr hasta 300 s, y eso alcanza de sobra. El chat responde **en streaming**: el texto aparece a medida que se escribe, igual que en Claude.

### e) Cómo funciona por dentro, en tres pasos
1. La pregunta del usuario se amplía con términos de búsqueda en español e inglés. Esto usa el modelo rápido.
2. La página busca en el texto completo de la biblioteca (`clima-lib.json`) los 7 fragmentos más relevantes.
3. `api/chat` envía a Claude las instrucciones (voz de iDirectores, marco de referencia, regulación vigente) y esos fragmentos. La respuesta cita las fuentes y muestra el enlace a la página exacta del documento.

### f) Prueba rápida después de desplegar
```bash
curl -N -X POST https://<dominio>/api/chat \
  -H 'content-type: application/json' \
  -d '{"system":"Responde en una frase.","messages":[{"role":"user","content":"¿Qué es la NIIF S2?"}]}'
```
Debe devolver texto. Si devuelve:
- `500 Falta ANTHROPIC_API_KEY`: falta la variable o no se volvió a desplegar;
- `502` con un mensaje del proveedor: la clave no es válida, no hay saldo o el nombre del modelo está mal;
- `404`: el archivo no quedó en `api/`.

Después abra `/clima/`, haga una pregunta y revise los registros en Vercel (Deployments → Functions → Logs).

### g) Antes de abrirlo a directores externos
- **Exigir sesión:** en `api/chat.js`, antes de llamar a Anthropic, valide la sesión del usuario con la misma lógica de `api/auth` y devuelva 401 si no hay sesión.
- **Límite de uso:** por ejemplo, 30 preguntas diarias por usuario o por IP, con Vercel KV, Upstash o la base que ya usen.
- **Registro (opcional):** guardar las preguntas, sin datos personales, para ver qué consultan los directores y mejorar el contenido.

## 3. Aviso por correo de solicitudes de activación

1. Cree una cuenta en https://resend.com (o adapte `api/aviso-activacion.js` al proveedor de correo que ya usen) y verifique el dominio remitente.
2. Configure estas variables en Vercel:
   - `RESEND_API_KEY`;
   - `AVISO_FROM`, por ejemplo `iDirectores <avisos@idirectores.com>`;
   - opcional: `AVISO_TO`, que por defecto es contacto@governanceconsultants.com.
3. Así queda el recorrido de una solicitud:
   1. La persona llena el formulario.
   2. La solicitud se guarda en `api/data?kind=requests` con tipo `activacion-clima` y aparece en la bandeja de solicitudes del administrador.
   3. Llega un correo a contacto@governanceconsultants.com. Si se responde, la respuesta va directo a la persona.

## 4. Otros pendientes
- Los documentos de terceros se alojan como copia. Antes de abrir el curso al público, revisar la licencia de cada uno; si alguno no permite redistribución, basta con borrar su PDF de `clima/docs/` y quitar `pdf` en su registro de `clima-lib.json`: el visor mostrará el texto y el enlace a la fuente.
- Revisar las licencias de los documentos de terceros de la biblioteca antes de abrir el curso al público.
