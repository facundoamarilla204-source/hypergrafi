# Guion de Locución — PC-20261130-DAILY-003
## Tu página web no debería ser solamente bonita

- **Duración objetivo:** 35–45 segundos (estructura visual base: 44.0 s @ 30 FPS)
- **Locución:** Pendiente de grabación manual en ElevenLabs
- **Tono:** Cercano, claro, con criterio profesional (sin tecnicismos innecesarios ni venta agresiva)

---

### Guion completo de referencia

> Una página web puede verse increíble, pero si no consigue resultados, algo está fallando.
>
> Una buena web tiene que hacer mucho más que mostrar información.
>
> Tiene que comunicar claramente qué ofrecés, transmitir confianza y ayudar a tus visitantes a encontrar lo que buscan.
>
> También tiene que funcionar rápido, adaptarse a celulares y tener llamados a la acción que inviten a dar el siguiente paso.
>
> Porque no se trata solamente de tener una web bonita.
>
> Se trata de tener una web que trabaje para tu negocio.
>
> En Playcomun combinamos diseño y desarrollo para crear experiencias digitales que generan resultados.

---

### Mapa temporal editable (referencia por escena)

| Escena | Bloque | Inicio | Duración | Texto en pantalla | Referencia de locución |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Escena 1** | Hook | `0.0 s` | `5.0 s` | TU PÁGINA WEB NO DEBERÍA SER **SOLAMENTE BONITA** | *«Una página web puede verse increíble...»* |
| **Escena 2** | El Problema | `5.0 s` | `6.0 s` | Puede verse increíble, pero... **¿consigue resultados?** | *«...pero si no consigue resultados, algo está fallando. Una buena web tiene que hacer mucho más que mostrar información.»* |
| **Escena 3** | Comunicación y Confianza | `11.0 s` | `7.0 s` | Tiene que **comunicar** y transmitir **confianza** | *«Tiene que comunicar claramente qué ofrecés, transmitir confianza y ayudar a tus visitantes a encontrar lo que buscan.»* |
| **Escena 4** | Experiencia de Usuario | `18.0 s` | `8.0 s` | Tiene que ser **fácil de usar** | *«También tiene que funcionar rápido, adaptarse a celulares...»* |
| **Escena 5** | Conversión | `26.0 s` | `8.0 s` | Tiene que ayudar a **conseguir resultados** | *«...y tener llamados a la acción que inviten a dar el siguiente paso.»* |
| **Escena 6** | Cierre de Marca | `34.0 s` | `10.0 s` | No se trata solamente de tener una web bonita / Se trata de tener una web que **trabaje para tu negocio** / Playcomun | *«Porque no se trata solamente de tener una web bonita. Se trata de tener una web que trabaje para tu negocio. En Playcomun combinamos diseño y desarrollo para crear experiencias digitales que generan resultados.»* |

---

### Instrucciones para incorporar la voz en off (ElevenLabs)

1. Exportar el audio en MP3 o WAV (48 kHz) y guardarlo en:
   - `Playcomun-Studio/productions/2026/11/PC-20261130-DAILY-003/audio/voiceover.mp3`
   - Copia para Remotion en `Playcomun-Studio/assets/audio/pc-20261130-daily-003-voiceover.mp3`
2. Editar `Playcomun-Studio/engines/remotion/src/productions/PC-20261130-DAILY-003/config.ts`:
   - Configurar `VIDEO_03_AUDIO.voiceoverSrc = "audio/pc-20261130-daily-003-voiceover.mp3"`
   - Ajustar `VIDEO_03_AUDIO.musicVolume = 0.06` (ducking)
   - Ajustar `durationSec` en `VIDEO_03_SCENES` según las pausas reales del audio
   - Activar `ENABLE_KARAOKE_CAPTIONS = true` y ajustar los intervalos `startMs` / `endMs` en `VIDEO_03_CAPTIONS_TEMPLATE`
3. Re-renderizar el MP4 final con `npm --prefix engines/remotion run render:daily003`.
