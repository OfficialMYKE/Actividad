# Cómo Agregar Sonidos y Música Oficiales del Programa

Para usar los efectos de sonido y música oficiales de "¿Quién Quiere Ser Millonario?", sigue estos pasos:

## 1. Descargar los Sonidos y Música

Visita: https://voicebot.su/es/category/quien-quiere-ser-millonario/

### Efectos de Sonido Requeridos:

- **pregunta.mp3** - Sonido cuando aparece una pregunta
- **seleccion.mp3** - Sonido al hacer clic en una respuesta
- **respuesta-correcta.mp3** - Sonido de respuesta correcta
- **respuesta-incorrecta.mp3** - Sonido de respuesta incorrecta
- **pierde-vida.mp3** - Sonido al perder una vida
- **comodin.mp3** - Sonido al usar un comodín
- **sube-nivel.mp3** - Sonido al subir de nivel
- **cambio-turno.mp3** - Sonido al cambiar de equipo
- **game-over.mp3** - Sonido de fin del juego
- **victoria.mp3** - Sonido de victoria
- **tension.mp3** - Música de tensión
- **respuesta-final.mp3** - Sonido de respuesta final

### Música de Fondo Requerida:

- **intro.mp3** - Música de introducción
- **pregunta-tension.mp3** - Música de tensión durante la pregunta
- **pensando.mp3** - Música mientras el concursante piensa
- **respuesta-final.mp3** - Música dramática antes de revelar la respuesta
- **correcto-bajo.mp3** - Música de respuesta correcta (niveles 1-4)
- **correcto-medio.mp3** - Música de respuesta correcta (niveles 5-9)
- **correcto-alto.mp3** - Música de respuesta correcta (niveles 10-14)
- **correcto-millon.mp3** - Música de respuesta correcta (nivel 15 - millón)
- **incorrecto.mp3** - Música de respuesta incorrecta
- **game-over.mp3** - Música de fin del juego
- **victoria.mp3** - Música de victoria final

## 2. Crear las Carpetas

En tu proyecto, crea las siguientes carpetas:

- `public/sounds/` - Para efectos de sonido
- `public/sounds/music/` - Para música de fondo

## 3. Agregar los Archivos

Coloca los archivos descargados en sus respectivas carpetas:

La estructura debe verse así:
\`\`\`
public/
sounds/
-pregunta.mp3
seleccion.mp3
-respuesta-correcta.mp3
-respuesta-incorrecta.mp3
-pierde-vida.mp3
-comodin.mp3
-sube-nivel.mp3
-cambio-turno.mp3
-game-over.mp3
-victoria.mp3
-tension.mp3
-respuesta-final.mp3
music/
-intro.mp3
-pregunta-tension.mp3
-pensando.mp3
-respuesta-final.mp3
-correcto-bajo.mp3
-correcto-medio.mp3
correcto-alto.mp3
correcto-millon.mp3
-incorrecto.mp3
-game-over.mp3
-victoria.mp3
\`\`\`

## 4. Controles de Audio

El juego incluye dos controles de audio separados:

- **Botón de Música** (icono de nota musical) - Controla la música de fondo
- **Botón de Sonido** (icono de volumen) - Controla los efectos de sonido

Puedes silenciar cada uno independientemente según tus preferencias.

## 5. Reiniciar el Servidor

Si el servidor de desarrollo está corriendo, reinícialo para que detecte los nuevos archivos.

## Nota Importante

Si los archivos de sonido o música no están disponibles, el juego usará automáticamente sonidos generados por Web Audio API como respaldo. El juego funcionará perfectamente en ambos casos, pero la experiencia será más auténtica con los archivos oficiales del programa.

## Consejos para Encontrar los Archivos

En la página de voicebot.su, busca archivos con nombres similares a:

- "Quien quiere ser millonario música"
- "Millonario respuesta correcta"
- "Millonario tensión"
- "Millonario final"

Algunos archivos pueden tener nombres ligeramente diferentes. Descarga los que mejor se ajusten a cada categoría y renómbralos según la lista anterior.
