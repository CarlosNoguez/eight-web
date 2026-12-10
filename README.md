# Eight — web

Página estática de presentación de Eight (ES por defecto, EN con el selector o `?lang=en`). Sin build, sin dependencias, sin servicios externos. Publicada con GitHub Pages desde `main`.

- `index.html` · `styles.css` · `app.js` · `fonts/` (Fraunces y Source Sans 3, SIL OFL 1.1, ver `fonts/OFL.txt`).
- Probar local: `npx serve .` y abrir el navegador.
- El formulario de beta **no envía ni guarda nada**.

## Videos

Las secciones de video aparecen solas cuando el archivo existe. Si no está, no se muestra nada.

| Archivo | Dónde aparece |
|---|---|
| `assets/video/eight-30s.mp4` | Sección "Mirá qué es Eight", debajo del inicio (vertical 9:16, se reproduce sin sonido cuando está en pantalla) |
| `assets/video/eight-backoffice.mp4` | Bloque "¿Sos parte del equipo de Eight?" dentro de "Detrás de Eight" (horizontal 16:9, no arranca solo) |

Exportalos en MP4 (H.264). Si pesan más de 8 MB: `ffmpeg -i in.mp4 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart out.mp4`.

## Backoffice

El botón "Entrar al backoffice" está oculto hasta que el backoffice tenga una URL pública. Para activarlo, poné la dirección en `BACKOFFICE_URL` dentro de `app.js`.
