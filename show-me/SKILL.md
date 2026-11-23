---
name: show-me
description: Explicar con diagramas el tema de la conversación, sobre todo un cambio o una PR antes de aprobarlo: flujo antes y después, diagrama de secuencia, diff del código y cómo se comprobó. Diagramas Mermaid en el chat de T3.
disable-model-invocation: true
---

# show-me

Explica con diagramas el tema de la conversación. Casi siempre es un cambio, un plan o una PR que la persona tiene que entender antes de aprobarlo.

## Idioma

- Escribe en el idioma de la conversación, aunque esta skill esté en otro.
- En español, usa lenguaje claro (UNE-ISO 24495-1): frases cortas, voz activa y la misma palabra para la misma cosa.
- Los nombres técnicos van tal cual: funciones, rutas, tablas, servicios y PRs.
- Sin preámbulo. Cada diagrama lleva encima una o dos frases que dicen qué muestra.

## Medio

- **Mermaid en el chat, por defecto.** T3 los dibuja en escritorio y en el móvil.
- **HTML** solo cuando la persona lo pide o hace falta algo que Mermaid no da: capturas, una maqueta pulsable o una tabla con cifras. Monta ese HTML con la skill `respuesta-visual`, dibuja los Mermaid dentro con `mermaid@11.4.1` y guárdalo en `~/visuales/AAAA-MM-DD-show-me-<tema>.html`.
- **Bloques de texto** (diff, árbol de llamadas, árbol de ficheros, pseudocódigo) para lo que es código o estructura, no un flujo.

## Si es un cambio o una PR: el kit

Muestra estas piezas, en este orden. Quita solo las que no aporten nada.

1. **Qué cambia: flujo antes → después.** Dos `flowchart TD`, o uno con dos `subgraph` («Antes» y «Después»). En el «después», marca lo nuevo en verde y lo que sale en rojo (ver «Diff de un diagrama», abajo).
2. **Cómo funciona: diagrama de secuencia** del caso principal, con los participantes reales (servicios, colas, tablas). Usa `alt` para los casos de error que importan.
3. **Un diagrama por caso de uso.** Si el cambio toca varios casos (reintento, fallo, caso nuevo), haz uno para cada caso en vez de un diagrama que lo mezcle todo.
4. **El código clave en `diff`.** Solo las líneas que explican el cambio. Pon encima la ruta con `archivo:línea`.
5. **Si es una PR: cómo se comprobó.**
   - Tests añadidos o cambiados, y qué caso cubre cada uno.
   - Estado del CI.
   - Lo que nadie ha probado todavía, por ejemplo en producción o con datos reales.

   Léelo en el diff y en los checks. No lo deduzcas.

Para estados (`pending → running → done`), añade un `stateDiagram-v2`.

## Diff de un diagrama

Para comparar el antes y el después de un flujo:

```mermaid
flowchart TD
    A[POST mensaje] --> B[API guarda el run]
    B --> C[Cloud Tasks]:::added
    C --> D[Worker ejecuta]:::added
    B -.-> X[Fiber dentro de la API]:::removed
    classDef added fill:#16a34a22,stroke:#16a34a
    classDef removed fill:#dc262622,stroke:#dc2626,stroke-dasharray:4 3
```

- Verde (`added`): lo nuevo.
- Rojo y discontinuo (`removed`): lo que sale.
- Sin clase: lo que no cambia.

## Reglas de los diagramas

- **Primero el móvil.** Usa `flowchart TD`, no `LR`. Deja 12 nodos como mucho por diagrama y etiquetas cortas. Corta con `<br/>` si una etiqueta pasa de 4 palabras.
- Usa nombres reales: servicios, colas, tablas y endpoints del código, no «Servicio A».
- Pon las cifras que importan en el propio nodo o en la flecha: timeouts, reintentos, límites.

## Otros temas (no un cambio)

Elige la vista más pequeña que lo aclare:

| Tema | Vista |
| --- | --- |
| Flujo entre componentes | Mermaid `sequenceDiagram` o `flowchart TD` |
| Llamadas en tiempo de ejecución | árbol de llamadas en `text` |
| Estructura de UI | árbol de componentes en `tsx`, con estado y ruta del fichero |
| Qué fichero hace qué | árbol de ficheros en `text` |
| Lógica o algoritmo | pseudocódigo en `text` |

## Argumentos

Lo que la persona escribe tras `/show-me` se suma al kit, no lo sustituye. Por ejemplo:

- «con capturas»: pasa a HTML.
- «state charts»: añade un `stateDiagram-v2`.
- «cómo se haría»: diff del código propuesto sobre los ficheros reales.
