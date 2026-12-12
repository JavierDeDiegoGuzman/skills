---
name: show-me
description: Revisar planes y PRs desde el problema de producto hasta la persistencia. Mostrar el antes y el después con Mermaid, wireframes, capturas, mocks y diffs de pseudocódigo, APIs, tipos y esquemas.
disable-model-invocation: true
---

# show-me

Ayúdame a decidir si doy luz verde a un plan o apruebo una PR. La revisión por sí sola no autoriza implementar, aprobar, fusionar ni desplegar.

## Identifica qué revisamos

- **Plan** si revisamos una propuesta. Contrástala con el código actual.
- **PR** si revisamos cambios implementados. Lee el diff contra su base, el código afectado, los tests y los checks del último commit.
- Si hay plan y PR del mismo cambio, revisa la PR contra el plan. Señala las diferencias y su impacto.
- Usa el objeto del que hablamos. Si hay varios candidatos y la elección cambia la revisión, pregunta cuál.
- «Otra vez» o «again» actualiza la revisión y destaca qué cambió desde la anterior. Una petición concreta puede acotar la respuesta.

## Abre siempre con el contexto de producto

En pocas frases, cuenta quién intenta hacer qué, qué ocurre hoy y qué resultado necesita. Usa un ejemplo real del hilo, la tarea o el código. Para un fallo, distingue el reporte, la causa confirmada y las hipótesis. Si el cambio es interno, explica qué fallo evita o qué garantía aporta.

Si hay varios cambios, enuméralos por comportamiento. Desarrolla cada bloque en ese orden. Sigue el mismo ejemplo desde la pantalla hasta el dato guardado. Explica por qué cada decisión técnica resuelve el problema.

## Qué enseñar en cada bloque

Revisa todas las capas. Muestra las que cambian o explican la decisión. Si una capa importante queda intacta, confírmalo en una línea tras comprobarlo. Distingue «sin cambios» de «sin verificar». Agrupa los contratos compartidos para evitar repeticiones.

### 1. Qué ve y hace la persona

- **Plan.** Si cambia la estructura o la navegación, dibuja un wireframe de la pantalla actual y la propuesta. Incluye jerarquía, acciones y destinos. Si importa el aspecto final, añade un mock. Si importa la interacción, hazlo pulsable. Rotula las propuestas.
- **PR.** Muestra capturas reales de página completa por pantalla y estado modificado. Empareja antes y después cuando puedas reproducir ambos. Añade un recorte si el detalle es pequeño. Indica entorno y datos de prueba. Si falta una captura, explica el motivo. Puedes añadir un wireframe o mock rotulado, pero sigue pendiente verificar la interfaz real.
- Pon cada imagen junto a la explicación del cambio. Incluye estados vacíos, errores y permisos cuando cambien.

### 2. Cómo funciona · Mermaid

Usa todos los diagramas que aporten información distinta. Pueden aparecer los tres en el mismo bloque. Escribe una frase sobre cada uno que explique qué debe mirar la persona.

- `flowchart TD` para el recorrido antes y después, con las decisiones que abren caminos distintos. Marca altas en verde y bajas en rojo discontinuo. Identifícalas también con texto.
- `sequenceDiagram` para seguir una acción entre la UI, HTTP, servicios, colas y almacenamiento. Nombra las llamadas y respuestas. Usa `alt` para fallos relevantes y `loop` para reintentos.
- `stateDiagram-v2` para estados, eventos, condiciones y transiciones que ahora se permiten o se impiden. Distingue el estado visual del persistido.

Usa los nombres del código y los límites reales. En móvil, divide flujos de más de 12 nodos y secuencias demasiado anchas. Separa casos si cambia el resultado.

### 3. Qué regla cambia · diff de pseudocódigo

Cuando cambia la lógica, muestra por defecto un bloque `diff` con pseudocódigo. Usa `-` para la regla anterior y `+` para la nueva. Conserva condiciones, orden, errores y efectos que cambien el resultado. Recorre un ejemplo con la misma entrada antes y después. Enlaza la implementación real con archivo y línea. Añade código literal solo si su forma exacta importa.

### 4. Qué contratos cambian · antes → después

Muestra las firmas o estructuras relevantes en bloques `diff`. Explica qué consumidor debe adaptarse y si sigue funcionando el anterior.

- **Servicios importantes.** Método, parámetros, retorno y errores. Señala quién lo llama y dónde cambia la responsabilidad.
- **HTTP.** Método y ruta, permisos, parámetros, cuerpo, respuesta y códigos de error afectados. Usa un ejemplo mínimo de petición y respuesta cuando cambie el formato.
- **Tipos y schemas.** Campos añadidos o retirados, variantes, opcionalidad, nulabilidad, valores por defecto y validaciones. Distingue el tipo en código del schema que valida los datos en ejecución.

### 5. Qué queda guardado

- Compara la tabla o el documento antes y después. Usa un diff de esquema para columnas, tipos, claves, restricciones e índices afectados. Si cambia un JSON dentro de la misma columna, muestra el formato de ambos valores.
- Enseña una fila o documento de ejemplo antes y después. Explica qué ocurre con registros existentes, nuevas escrituras y lectores antiguos.
- Comprueba migración, relleno de datos, orden de despliegue y reversión cuando correspondan. Distingue la migración escrita de la aplicada. Usa `erDiagram` si cambian relaciones y ayuda a entenderlas.

## Cómo cerrar la revisión

### Plan · ¿Merece la pena implementarlo así?

Contrasta la propuesta con el código actual. Marca como propuestos los contratos, esquemas y cambios de lógica futuros. Si el plan deja algo abierto, identifícalo. Si propones una solución, explica su coste y la alternativa relevante.

Expón el riesgo que podría invalidar el plan. Define criterios de aceptación con acción y resultado esperado, incluido el caso de fallo. Recomienda seguir, ajustar o descartar. Si queda una decisión, formula la pregunta y recomienda una opción.

### PR · ¿Qué puedo aprobar con la evidencia disponible?

1. **Alcance real.** Identifica la PR y el commit revisado. Compara lo solicitado con lo implementado. Destaca omisiones y cambios ajenos al objetivo.
2. **Comprobación.** Relaciona cada criterio con su test o prueba manual y su resultado. Distingue tests escritos de tests ejecutados. Indica el CI del commit revisado y qué sigue sin verificar.
3. **Decisión.** Recomienda aprobar, pedir cambios o esperar una comprobación concreta. Para cada bloqueo, indica el escenario, el impacto, la evidencia y la corrección mínima. Separa las mejoras opcionales.

Si falta acceso al diff o a los checks, delimita la conclusión. No deduzcas que algo funciona porque el CI esté verde.

## Cómo mostrarlo

- Escribe en el idioma de la conversación. Usa frases cortas y nombres reales. Empieza por el caso de producto.
- Usa Mermaid y bloques de código en el chat de T3. Para wireframes sencillos usa texto monoespaciado. Para capturas usa imágenes ampliables.
- Para una maqueta, una comparación interactiva o un informe HTML solicitado, usa `respuesta-visual`. Guarda el HTML en `~/visuales/AAAA-MM-DD-show-me-<tema>.html`.
