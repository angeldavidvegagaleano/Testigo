# Testigo

Experiencia audiovisual reactiva al sonido ambiente. Proyecto en HTML, CSS y JavaScript vanilla, sin dependencias externas.

## Prototipo

1. Añade el archivo de video con sonido en `media/testigo.mp4` (o cambia `video` en `config.js`).
2. Sirve el sitio desde `localhost` o HTTPS; los navegadores requieren un contexto seguro para conceder acceso al micrófono.
3. Pulsa **Activar micrófono** y concede el permiso. El video comienza al detectar silencio y se pausa al detectar ruido.
4. Ajusta los controles de silencio y ruido en la página para el entorno de instalación. El intervalo entre ambos umbrales evita cambios repetidos cuando el sonido está cerca del límite.

El análisis de audio se muestra en **dBFS**, una escala digital relativa, no en dB SPL calibrados. La lectura depende del micrófono, su ganancia y el procesamiento del navegador; los umbrales sirven para calibrar el comportamiento del prototipo en el lugar, no como medición acústica certificada.

## Subtítulos

Edita `window.TESTIGO_SUBTITULOS.versos` en `subtitulos.js`, una línea por verso. Para activarlos, cambia `subtitulosActivos` a `true` en `config.js`. Se muestran cada 2 segundos mientras el nivel está bajo el umbral de silencio y se ocultan al detectar ruido.

## Hoja de datos

La integración con Sheety queda pendiente hasta definir qué datos se recopilarán y recibir la URL de la hoja/API. Este prototipo todavía no envía ni solicita datos personales.
