# skills

Skills para agentes de código (Claude Code, Codex, OpenCode, Pi…).

## respuesta-visual

Hace que el agente elija, en el chat de [T3 Code](https://github.com/pingdotgg/t3code), el formato más ligero que le baste a cada respuesta:

1. **Texto**, para un dato, un sí o un no o un aviso de progreso.
2. **Markdown nativo de T3**: capturas con `![](ruta)`, que se pueden ampliar, tablas sencillas y enlaces clicables.
3. **Visual HTML** (`html_render`): un titular que ya es la respuesta y una pieza por tipo de dato.
4. **Maqueta pulsable**, para animaciones e interacciones.

Piezas del visual: veredicto, cifras clave, serie, reparto, ranking, antes y después, cambio de textos, tabla con minicomponentes, flujo, línea de tiempo, embudo, matriz 2×2, opciones con la recomendada, estado agrupado, pasos y maqueta pulsable.

- `SKILL.md`: el procedimiento (elegir el medio, montar, revisar con `html_preview`, mostrar y escribir el mensaje).
- `plantilla.html`: las piezas, con los colores del tema de T3 y valores de reserva para abrir el fichero fuera del chat.

Instalación: copia o enlaza `respuesta-visual/` en la carpeta de skills de tu agente (`~/.agents/skills`, `~/.claude/skills`…) y añade a tus instrucciones globales algo como:

> En T3 Code (si tienes `html_render`), elige el formato de cada respuesta con la skill `respuesta-visual` cuando tenga desglose, cifras, comparación, opciones, estado, flujo o capturas. Si te escribe otro agente o eres un subagente, responde en texto.

## show-me

Usa `$show-me` en T3 para revisar un plan antes de implementarlo o una PR antes de aprobarla. La skill parte del problema de producto y sigue un ejemplo desde la interfaz hasta los datos guardados.

- En un plan, muestra wireframes o mocks, decisiones técnicas, riesgos y criterios de aceptación.
- En una PR, contrasta el diff con el objetivo, muestra capturas reales de la interfaz modificada y comprueba las pruebas y el CI del commit revisado.

Según el cambio, incluye diagramas Mermaid de flujo, secuencia y estados, y diffs de pseudocódigo, APIs, tipos y esquemas de persistencia. Cierra con una recomendación.

Puedes acotar la revisión con `$show-me solo los cambios de API` o pedir las novedades con `$show-me again`.

Instalación: enlaza `show-me/` en la carpeta de skills de tu agente (`~/.claude/skills`, `~/.agents/skills`…).

## try-me

Usa `$try-me` para probar una rama, una PR o una maqueta. El agente prepara datos, comprueba los enlaces y explica qué acción probar. Puedes pedirle «regenera las URLs» o «cierra el entorno» en el mismo hilo.

En Proxus aprovecha el entorno del worktree y los casos QA de UGC. El selector temporal de desarrollo permite elegir solo los casos relevantes. Consulta [la guía de Proxus](try-me/references/proxus.md).

Instalación local desde la raíz de este repositorio con `ln -s "$PWD/try-me" ~/.agents/skills/try-me`.
