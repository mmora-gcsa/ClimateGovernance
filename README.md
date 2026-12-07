# Climate Governance Essentials · iDirectores Academia

Una experiencia de microlearning para miembros de board sobre gobierno climático. Incluye:

- 14 cápsulas;
- una biblioteca de 27 documentos con visor de PDF;
- una IA ("Pregúntele a la IA") que responde con base en la biblioteca y cita la página exacta;
- un formulario de solicitudes que avisa por correo a contacto@governanceconsultants.com.

El proyecto está listo para GitHub y Vercel: es un sitio estático con dos funciones serverless, sin dependencias ni paso de compilación.

---

## 1. Qué hay en el repositorio

```
index.html            La experiencia completa (HTML, CSS y JS en un solo archivo)
clima-lib.json        Índice de la biblioteca: texto de los documentos para la IA y el buscador (~3 MB)
docs/                 Los 20 documentos en PDF (~62 MB en total; el más grande pesa 16,6 MB)
covers/               Portadas de los documentos
img/                  Fotografías (Unsplash, licencia libre)
pdfjs/                Visor de PDF (PDF.js de Mozilla, licencia Apache 2.0)
api/chat.js           Función de la IA (llama a la API de Anthropic)
api/aviso-activacion.js   Función que envía el aviso por correo (Resend)
fuente/               Archivos fuente de index.html y el script para regenerarlo
vercel.json           Configuración de Vercel (cabeceras, caché y duración de las funciones)
package.json          Metadatos del proyecto (Node 20 o superior; sin dependencias)
.env.example          Nombres de las variables de entorno (sin valores)
INTEGRACION-PLATAFORMA.md   Cómo integrarlo dentro de iDirectores Academia en lugar de publicarlo aparte
```

## 2. Qué se necesita antes de empezar

| Qué | Para qué | Dónde |
|---|---|---|
| Cuenta de GitHub | Alojar el código | github.com |
| Cuenta de Vercel conectada a GitHub | Publicar el sitio | vercel.com |
| API key de Anthropic, con saldo o medio de pago | Que funcione la IA | platform.claude.com → API Keys |
| Cuenta de Resend con un dominio verificado | Enviar el aviso de solicitudes | resend.com → Domains y API Keys |

> En la consola de Anthropic, fije un **límite de gasto mensual** (Settings → Limits) antes de publicar.

## 3. Subir el proyecto a GitHub

**Opción A: con la terminal (recomendada).**
```bash
cd climate-governance-essentials
git init
git add .
git commit -m "Climate Governance Essentials: primera versión"
git branch -M main
git remote add origin https://github.com/<organizacion>/climate-governance-essentials.git
git push -u origin main
```

**Opción B: GitHub Desktop.** Use *Add local repository*, luego *Publish repository*. Puede ser privado.

> No use la carga por arrastre en la web de GitHub: acepta como máximo 100 archivos por vez y este proyecto tiene más.

Nunca suba un archivo `.env` con claves reales. El `.gitignore` ya los excluye.

## 4. Publicar en Vercel

1. En Vercel, entre a **Add New → Project**, elija el repositorio y pulse **Import**.
2. Configure el proyecto así:
   - **Framework Preset:** `Other`;
   - **Root Directory:** `./`;
   - **Build Command:** vacío (no hay compilación);
   - **Output Directory:** vacío.
3. En **Environment Variables**, agregue estas variables para *Production* y *Preview*:

| Variable | Obligatoria | Valor |
|---|---|---|
| `ANTHROPIC_API_KEY` | Sí | La clave de Anthropic |
| `RESEND_API_KEY` | Sí, para recibir avisos | La clave de Resend |
| `AVISO_FROM` | Sí, para recibir avisos | Remitente de un dominio verificado en Resend, por ejemplo `iDirectores <avisos@idirectores.com>` |
| `AVISO_TO` | No | Destinatario. Por defecto, contacto@governanceconsultants.com |
| `ANTHROPIC_MODEL` | No | Modelo principal. Por defecto, `claude-sonnet-5-5` |
| `ANTHROPIC_MODEL_FAST` | No | Modelo para la búsqueda. Por defecto, `claude-haiku-5-5` |

4. Pulse **Deploy**.
   > Si agrega o cambia variables después, hay que **volver a desplegar** (Deployments → ⋯ → Redeploy). Vercel solo las aplica a los despliegues nuevos.
5. Si van a usar un dominio propio, configúrelo en **Settings → Domains**, por ejemplo `clima.idirectores.com`.

## 5. Comprobar que todo funciona

**a) La IA desde la terminal:**
```bash
curl -N -X POST https://<su-dominio>/api/chat \
  -H 'content-type: application/json' \
  -d '{"system":"Responde en una frase.","messages":[{"role":"user","content":"¿Qué es la NIIF S2?"}]}'
```
Debe devolver texto. Si sale un error, consulte la tabla de la sección 8.

**b) En el navegador:** abra el sitio y revise estos puntos.
- [ ] La portada carga con fotos y las 14 cápsulas.
- [ ] **Biblioteca:** abrir un documento muestra el PDF página por página. El botón ↓ PDF lo descarga.
- [ ] **Pregúntele a la IA:** la respuesta aparece mientras se escribe y trae "Fuentes de la biblioteca". Al hacer clic en una fuente, se abre el PDF en la página citada.
- [ ] **Formulario** ("¿Quiere trabajar esto con su board?"): una solicitud de prueba hace llegar un correo a contacto@governanceconsultants.com. Si se responde ese correo, la respuesta va a quien llenó el formulario.
- [ ] En celular la experiencia se ve bien.

**c) Registros:** en Vercel, entre a **Deployments → (último) → Functions → Logs**.

## 6. Antes de abrirlo a directores externos

- [ ] **Exigir sesión.** Si el curso se integra en iDirectores Academia, `api/chat.js` debe validar la sesión del usuario, con la misma lógica de `api/auth` de la plataforma, y devolver 401 si no la hay. Si se publica aparte, al menos proteja el proyecto (Vercel → Settings → Deployment Protection) o agregue un control de acceso.
- [ ] **Límite de uso.** Por ejemplo, 30 preguntas diarias por usuario o por IP, con Vercel KV o Upstash Redis o la base que ya tengan. También puede activar el Firewall de Vercel con *rate limiting* para `/api/chat`.
- [ ] **Tope de gasto** en la consola de Anthropic.
- [ ] **Licencias.** Los PDF de terceros de `docs/` se alojan como copia. Revise la licencia de cada uno. Si alguno no permite redistribución, borre su PDF de `docs/` y quite el campo `pdf` de su registro en `clima-lib.json`: el visor mostrará el texto y el enlace a la fuente oficial.
- [ ] **Datos personales.** El formulario recoge nombre, cargo, organización y correo. Agregue el enlace a la política de tratamiento de datos de Governance Consultants o iDirectores (Ley 1581 de 2012 en Colombia).

## 7. Cómo actualizar el contenido

- **Textos, cápsulas, glosario, cronología e instrucciones de la IA:** edite los archivos de `fuente/`.
  - `fuente/data.js`: glosario, cronología, mapa, diagnóstico y quiz;
  - `fuente/app.js`: cápsulas e instrucciones de la IA (constante `BASE`);
  - `fuente/styles.css`: estilos.

  Luego ejecute `python3 fuente/build.py` para regenerar `index.html`, y haga commit y push: Vercel publica solo.
- **Agregar un documento a la biblioteca:**
  1. Ponga el PDF en `docs/<id>.pdf` y su portada en `covers/<id>.jpg`.
  2. Agregue su registro en `clima-lib.json`: `id`, `title`, `org`, `year`, `cat`, `lang`, `kind`, `url`, `summary`, `pages` (el texto de cada página, que usan la IA y el buscador), `pdf` y `np` (número de páginas).
- **Modelos de IA:** los modelos se retiran con el tiempo. Revise una vez al año https://platform.claude.com/docs/en/about-claude/model-deprecations y, si hace falta, cambie `ANTHROPIC_MODEL` en Vercel, sin tocar el código.
- **Regulación:** el contenido tiene corte a diciembre de 2026. Conviene revisarlo cada trimestre.

## 8. Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| La IA responde "todavía no está conectada" (404) | La carpeta `api/` no quedó en la raíz | Verifique que exista `api/chat.js` en la raíz del repositorio |
| `500 Falta ANTHROPIC_API_KEY` | Falta la variable o no se volvió a desplegar | Agregue la variable y haga *Redeploy* |
| `502` con un mensaje de Anthropic | Clave inválida, sin saldo o modelo mal escrito | Revise la clave, el saldo y `ANTHROPIC_MODEL` |
| El formulario dice "No pudimos enviar su solicitud" | Resend no está configurado o el remitente no está verificado | Configure `RESEND_API_KEY` y `AVISO_FROM` con un dominio verificado |
| Los PDF no se ven y se muestra el texto | El navegador no pudo cargar `pdfjs/` | Verifique que la carpeta `pdfjs/` se haya subido y que `/pdfjs/pdf.min.mjs` abra en el navegador |
| Error `module is not defined` en las funciones | El proyecto se configuró como módulos ES | No agregue `"type": "module"` al `package.json`. Si hace falta, cambie `module.exports = async (req, res) =>` por `export default async function handler(req, res)` |

## 9. Cómo funciona la IA

1. **Búsqueda.** El navegador amplía la pregunta con términos en español e inglés, usando el modelo rápido a través de `/api/chat`, y busca en `clima-lib.json` los 7 fragmentos más relevantes.
2. **Respuesta.** `/api/chat` envía a Claude las instrucciones (voz de iDirectores, marco de referencia y regulación vigente), los fragmentos y la conversación. La respuesta llega en streaming y cita las fuentes con [n].
3. **Seguridad de la clave.** La clave de Anthropic vive solo en el servidor y nunca llega al navegador.

---
Desarrollado por iDirectores con Governance Consultants. Contenido con corte a diciembre de 2026.
