# QUALITY.md — Control de Calidad Integral

> Derivado de `PLAYCOMUN_STUDIO_MASTER.md` (Secciones 4 y 8).

## 1. Principio rector (aprobado)
Ningún video se considera aprobado ni listo para publicar sin **auditoría integral previa y autorización humana expresa del director**. Si una comprobación no puede ejecutarse en el entorno, debe registrarse como `PENDIENTE` o `BLOQUEADO`, nunca como aprobada.

## 2. Dimensiones de auditoría
1. **Técnica (FFmpeg / FFprobe):** existencia e integridad del archivo, resolución (`1080×1920`), relación `9:16`, FPS (`30`), duración exacta, códecs (`H.264` / `AAC`), bitrate/tamaño, cero errores de decodificación (`ffmpeg -v error -i video.mp4 -f null -`), detección de fotogramas negros involuntarios (`blackdetect`).
2. **Visual:** inspección de fotogramas clave por escena y transiciones; contraste Light Mode, legibilidad móvil, ausencia de recortes/desbordamientos, zonas seguras de Instagram Reels, portada editorial.
3. **Narrativa y ritmo:** gancho claro desde el inicio, progresión lógica, comprensión sin sonido, cierre orientado a interacción.
4. **Sonora:** sincronización voz/animación/subtítulos, ausencia de clipping, ducking adecuado de música.
5. **Identidad de marca y licencias:** respeto a `#7C3AED`, tipografías oficiales, logo/nutria originales y licencias documentadas.

## 3. Rúbrica orientativa propuesta (sobre 100)
- Diseño `20%` · Movimiento `20%` · Narrativa `15%` · Audio `10%` · Subtítulos `10%` · Marca `10%` · Técnica `10%` · Portada/CTA `5%`.
- Umbral orientativo: `≥ 90` listo para revisión humana; `80–89` requiere ajustes; `< 80` revisión profunda. Cualquier error crítico bloquea aprobación independientemente de la puntuación.
