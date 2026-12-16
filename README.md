# Chat IA

Chat con tu IA local (Ollama o llama.cpp), al estilo del de llama.cpp. Se instala como app en el móvil y en el PC.

**Abrir:** https://drac311.github.io/ai-chat-god/

## Qué tiene

- Conversaciones guardadas en el dispositivo: renombrar, borrar, editar un mensaje, volver a generar, copiar, exportar e importar.
- Respuestas en directo con Markdown, tablas, código con colores y fórmulas (LaTeX). Muestra el razonamiento de los modelos que piensan.
- Adjuntar fotos (si el modelo ve imágenes), PDF y archivos de texto; también pegando o arrastrando.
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
