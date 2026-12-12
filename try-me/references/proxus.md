# Proxus · preparar una prueba

Trabaja desde la raíz del worktree de la tarea. Comprueba los scripts de esa rama antes de usarlos.

## Desarrollo privado

- Usa Node 24 o posterior. Si falta node_modules, ejecuta `pnpm install --frozen-lockfile --prefer-offline`.
- Consulta `pnpm dev:status`. Comprueba root, running, ready y surfaces. Un supervisor gestiona una API y una PGlite por worktree. No abras otra conexión de proceso a esa base. Si faltan superficies, evita interrumpir una sesión que esté en uso.
- En T3 remoto, por ejemplo, ejecuta `pnpm dev:t3 ugc admin --tailscale` en una terminal persistente. Elige solo los frontales necesarios entre webapp, admin y ugc. Fuera de T3 existe `pnpm dev:worktree` con los mismos argumentos. En el mismo equipo puedes omitir --tailscale. La API permanece local tras los proxies. Evita --real-email.
- Espera ready y lee services.<superficie>.tailscaleUrl o url del estado. Verifica cada URL desde el origen de entrega. No deduzcas el host de Admin a partir del de UGC. No cambies otros túneles. Si falla, revisa el log del supervisor, el estado de Portless y la disponibilidad de la tailnet.
- Para cerrar, verifica el PID supervisor y su directorio antes de enviar SIGTERM. Espera la retirada de rutas y confirma con dev:status. No cierres el proxy global.

## Casos de UGC

Local sirve `/qa/` en el origen UGC. La preview de PR con QA habilitada sirve `/ugc/qa/` detrás de su acceso normal. Ambas usan `apps/ugc/qa/index.html`. Comprueba los casos contra `packages/backend-infra/src/database/ugc-qa.seed.ts` y las cuentas en `packages/backend-infra/src/auth-qa/`. El selector cierra la sesión anterior, limpia el almacenamiento del origen, inicia la cuenta QA o entra como visitante y abre la ruta. No restaura los datos escritos. El punto de color indica escritura. El buzón QA permite comprobar correos simulados. El reset completo afecta a todos los datos y sesiones del entorno.

Para varios casos del catálogo local o un caso que requiere login, usa el script de esta skill. Desde la raíz de Proxus, ajusta la ruta si la skill está instalada en otro sitio.

```bash
helper="$HOME/.agents/skills/try-me/scripts/ugc.mjs"
node "$helper" list
node "$helper" create "Enviar solicitud" "Pagos del creador"
```

Elige nombres exactos que sirvan para el cambio. El comando imprime un nombre temporal único en apps/ugc. Abre ese archivo desde la raíz del frontend UGC de desarrollo, por ejemplo `<origen-ugc>/try-me-….html`. El selector invoca los botones originales en el mismo origen. No crea datos ni cambia sus destinos. Prueba los botones y las ventanas emergentes. Si el navegador bloquea el recorrido, usa el catálogo original e indica el nombre exacto. No subas el archivo a git ni lo incluyas en una build. Antes de entregar una PR comprueba el staging. Al cerrar ejecuta `node "$helper" remove NOMBRE_GENERADO.html`.

Para un caso sin botón, como el mismo formulario con una sesión distinta, prepara la cuenta mediante la UI QA disponible y entrega el enlace al destino exacto. Explica el único paso manual si lo hay. Comprueba que el rol no redirige a otro panel. Admin tiene acceso propio. Para Admin o Webapp revisa sus rutas y las fixtures de autenticación. No presupongas que tienen el selector de UGC.

### Ejemplo · /apply con y sin sesión

«Enviar solicitud» inicia como visitante. Para el segundo caso verifica una cuenta activa sin perfil de creador, por ejemplo la fixture student-email si sigue cumpliendo esa condición. Usa el acceso normal de UGC y abre /apply en el mismo perfil. Un creador existente puede acabar en /creator. Compruébalo en apply-entry-screen.tsx de la rama. El selector solo cubre la variante anónima. No uses «Enviar solicitud» tras iniciar sesión porque la cerraría. Si la persona tiene que iniciar sesión desde su móvil, enlaza el acceso y el destino por separado. Prepara otra identidad si el envío consume el caso.

## Preview

Verifica el commit desplegado y las URLs en la PR. Si el usuario pide una preview nueva, sigue el flujo vigente de la etiqueta preview y sus checks. Para una prueba local no hace falta crear una PR ni desplegar. Respeta IAP. Una redirección a Google solo confirma el perímetro. En la preview usa el selector existente y el nombre del caso. No inventes parámetros de autoentrada ni enlaces que el servidor no soporte. Para comportamiento de PostgreSQL, OAuth, cookies entre orígenes o integraciones, explicita qué diferencias impiden extrapolar desde PGlite o un proveedor simulado.
