# Calendario de Adviento 💌

Web estática (HTML + CSS + JS, sin instalar nada). Una puerta por día del 1 al 25 de diciembre; las futuras quedan bloqueadas hasta las 00:00 de su día (hora del celular de ella). El día 8 es una "historia" especial de primer mes.

## 1. Personalizar (todo en `js/config.js`)

- Arriba del archivo: su nombre (`herName`), el tuyo (`fromName`), el año y la fecha en que empezaron (`since`).
- Cada día tiene un `type`: `letter` (carta con sobre), `photo` (polaroids), `vinyl` (vinilo + canción + foto, como tu referencia), `coupon` (vale canjeable), `reasons`, `quiz`, `video`, `story` (días 8 y 25).
- En los textos, `{her}` y `{me}` se reemplazan por los nombres.
- Los textos que vienen son de ejemplo: **reemplázalos por los tuyos** (sobre todo el día 1, que ella abre hoy, y las preguntas del quiz del día 13).

### Archivos que debes agregar

| Carpeta | Archivos |
|---|---|
| `photos/` | `dia02.jpg`, `dia03.jpg`, `dia06-1.jpg` a `dia06-3.jpg`, `dia08-1.jpg` a `dia08-3.jpg`, `dia10.jpg`, `dia12.jpg`, `dia15.jpg`, `dia17-1.jpg`, `dia17-2.jpg`, `dia21.jpg`, `dia22.jpg`, `dia24.jpg`, `dia25-1.jpg`, `dia25-2.jpg` |
| `music/` | `dia03.mp3`, `dia08.mp3` (fondo de la historia), `dia10.mp3`, `dia15.mp3`, `dia21.mp3`, `dia25.mp3` |
| `videos/` | `dia09.mp4` (o usa `youtube: "ID"` con un video "no listado") |

Si falta una foto se ve un marcador "tu foto aquí"; si falta un mp3 el vinilo avisa. Así puedes ir completando día a día.

Consejos: fotos de máximo ~1600 px y <400 KB; mp3 a 128 kbps; videos cortos. En vez de mp3 puedes poner `spotify: "ID_DE_LA_CANCION"` (en Spotify, "Compartir" → copiar enlace; el id es lo que va tras `/track/`).

### Vales por WhatsApp
Pon tu número en `whatsapp` (ej. `"50588881234"`) y al canjear un vale se abrirá un WhatsApp contigo con el mensaje listo.

## 2. Probarlo antes de enviarlo

Abre una terminal en esta carpeta y ejecuta `python3 -m http.server 8000`; luego entra a
`http://localhost:8000/?preview=cambia-esta-clave`.
Aparece una barra "Vista previa" para simular cualquier fecha, avanzar días y reiniciar. Solo se ve con esa clave (cámbiala en `config.js`). Para verlo en vivo, entra con esa misma clave a la URL de Vercel.

## 3. Subirlo gratis a Vercel

**Opción A (con GitHub):**
1. Crea un repositorio en github.com y sube el contenido de esta carpeta (botón "Add file → Upload files").
2. En vercel.com → *Add New → Project* → importa el repositorio.
3. *Framework Preset*: **Other**. Sin comandos de build. Pulsa *Deploy*.
4. Cada vez que cambies algo en GitHub, Vercel se actualiza solo.

**Opción B (terminal):** `npx vercel --prod` dentro de esta carpeta.

Alternativa aún más simple: arrastrar la carpeta a https://app.netlify.com/drop.

Ponle al proyecto un nombre poco adivinable (ej. `nuestro-adviento-x7k2`) para que la dirección sea solo de ustedes. La página lleva `noindex`, así que Google no la lista.

## Cosas a saber

- **Los días se bloquean con el reloj del dispositivo.** Si ella cambia la hora del celular podría adelantar días. Además, el contenido está en `config.js`, así que alguien técnico podría leerlo. Es un regalo de confianza, no una caja fuerte.
- `allowPastDays: true` deja abrir un día que se le pasó (nunca los futuros). Ponlo en `false` si quieres que cada día solo se pueda abrir el mismo día.
- Los días abiertos y vales canjeados se guardan en su navegador. Si borra los datos del navegador o cambia de celular, empieza de cero.
- Los colores están en `css/style.css` (variables `--wine` y `--blush`: Raspberry Wine `#7B3B4B` y Blush Breeze `#DFD4D8`).
