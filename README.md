# Chat IA

Chat con tu IA local (Ollama o llama.cpp), al estilo del de llama.cpp. Se instala como app en el móvil y en el PC.

**Abrir:** https://drac311.github.io/ai-chat-god/

## Qué tiene

- Conversaciones guardadas en el dispositivo: renombrar, borrar, editar un mensaje, volver a generar, copiar, exportar e importar.
- Respuestas en directo con Markdown, tablas, código con colores y fórmulas (LaTeX). Muestra el razonamiento de los modelos que piensan.
- Adjuntar fotos (si el modelo ve imágenes), PDF y archivos de texto; también pegando o arrastrando.
- Botón **Deberes**: sube el PDF o la foto de los ejercicios y tu IA los resuelve como los escribiría un alumno: sin negritas, títulos, listas innecesarias ni frases de IA, sin copiar los enunciados (solo el número del ejercicio). Se activa solo al adjuntar un PDF. Tu IA recibe el texto del PDF y también sus páginas como imagen (hasta 6), así lee los PDF escaneados y los dibujos.
- Herramientas: buscar en internet, leer páginas, calculadora y fecha.
- **MCP**: usa los servidores MCP que tengas configurados en tu PC (locales o remotos) como herramientas del modelo.
- Respeta la cola de turnos: si hay gente delante, lo dice.

## Conexión

En **Ajustes** se ponen la **URL** y la **clave** de tu IA (las que muestra la ventana del `.bat` en el PC). Se guardan solo en ese dispositivo.

El servidor del PC tiene que ofrecer:

- `/v1/models` y `/v1/chat/completions` (compatible con OpenAI; Ollama y `llama-server` lo son). Para las herramientas, llama.cpp necesita `--jinja`.
- `/scrito/search`, `/scrito/fetch` y `/scrito/mcp` para buscar en internet, leer páginas y MCP. Si no existen, el chat funciona igual, sin esas herramientas.
- Clave como `Authorization: Bearer …`.

Por seguridad, los servidores MCP solo se pueden añadir o cambiar desde el propio PC; desde el móvil se usan pero no se tocan.

## Instalar como app

- **Android (Chrome):** «Instalar la app» en la barra lateral, o menú → «Añadir a pantalla de inicio».
- **iPhone (Safari):** Compartir → «Añadir a pantalla de inicio».
- **PC (Chrome o Edge):** «Instalar la app» en la barra lateral.

Para publicarla: Settings → Pages → «Deploy from a branch» → `main` y `/ (root)`.

## Modelos en este dispositivo

Además de tu IA del PC, el chat puede usar un modelo pequeño que funciona dentro del propio navegador, sin PC y, tras descargarlo una vez, sin internet. Se eligen en el selector de modelo, en «En este dispositivo»:

| Modelo | Descarga | RAM | |
|---|---|---|---|
| Qwen3.5 2B | 1,3 GB (+0,7 GB la primera vez que mandas una foto) | unos 2 GB (2,5 GB con fotos) | el más listo para todo y lee fotos |
| Qwen2.5 1.5B | 1,1 GB | unos 1,6 GB | equilibrado |
| Qwen2.5 Math 1.5B | 1,0 GB | unos 1,5 GB | matemáticas paso a paso, rápido (suele explicar en inglés) |
| DeepScaleR 1.5B | 1,1 GB | unos 1,6 GB | matemáticas difíciles: piensa antes de responder, más lento |

Funcionan con [wllama](https://github.com/ngxson/wllama) (llama.cpp en WebAssembly): usan la GPU con WebGPU (Chrome, Edge, Safari reciente) y, si no hay, el procesador. Los modelos se guardan en el navegador; en Ajustes se pueden borrar. No usan herramientas (buscar en internet, MCP): eso necesita tu PC.

## Diseño

La interfaz copia el diseño de [Llama Chat](https://github.com/ggml-org/llama.cpp/tree/master/ui/apps/chat), el chat de llama.cpp (licencia MIT): barra lateral, caja de mensaje de cristal mate, hojas de ajustes y los mismos colores en claro y oscuro. Usa sus letras Llama Sans y Llama Mono (basadas en Geist, licencia SIL OFL; ver `fonts/OFL.txt`).
