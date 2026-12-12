---
name: try-me
description: Prepara, recupera o cierra un entorno para que la persona pruebe una rama, PR o prototipo. Úsala cuando pida probar cambios, URLs exactas, Tailscale, una preview o casos con distintos roles y sesiones. Para explicar o revisar sin arrancar nada usa show-me.
---

# try-me

Deja a la persona a un clic de la acción que quiere evaluar. Haz tú la instalación, el arranque, la preparación de datos y la comprobación. Si pide que tú ejecutes pruebas automáticas sin entregar un entorno, sigue los scripts del proyecto.

## Prepara el recorrido

1. Identifica el worktree, la rama, el commit y los cambios locales. Si pide una PR, contrasta su último commit con el checkout. Conserva el trabajo local. Reutiliza el contexto de la conversación para elegir la superficie y el dispositivo.
2. Convierte el cambio en pocos casos concretos. Para cada uno fija rol, sesión, registro, estado inicial, acción y resultado visible. Incluye la variante que cambia el resultado, como con y sin sesión. No obligues a recorrer todo el onboarding para probar el último paso.
3. En Proxus, lee [la guía de arranque y casos QA](references/proxus.md). En otros proyectos consulta sus lanzadores, fixtures y autenticación de desarrollo. Reutiliza un entorno sano que corresponda a la versión pedida. En una máquina remota prioriza un enlace privado accesible desde el dispositivo del usuario. Usa una preview si la pide, ya existe y conviene, o el comportamiento depende de ella. No publiques una URL abierta a Internet.
4. Si es una maqueta, identifica qué funciona con datos simulados. Si es una implementación, prepara el recorrido real hasta la persistencia cuando aplique. En móvil nativo usa el dispositivo y las herramientas indicadas por el entorno. En una API sin UI deja una petición reproducible contra datos sintéticos, con su respuesta esperada y sin secretos.

## Deja los casos listos

- Usa datos sintéticos aislados y los mecanismos QA existentes. Evita producción, correos reales, cobros, firmas, webhooks y otros efectos externos. Usa los sustitutos locales o sandbox disponibles. Si algo exige permisos adicionales, avanza con lo independiente e identifica el límite.
- Da un enlace exacto si basta. Si hay que cambiar de cuenta o limpiar sesión, ofrece un selector con los casos relevantes. Un enlace abierto en tu navegador autenticado puede fallar en el del usuario. No pongas contraseñas, cookies, tokens ni enlaces de un solo uso en el selector o en el chat.
- Si falta un caso, crea el mínimo dato de prueba en el entorno aislado con los mecanismos del proyecto. No añadas accesos especiales al producto. Para una acción que consume el caso, prueba con un duplicado y deja otro intacto. Prepara la repetición sin borrar datos ajenos.
- No modifiques una preview compartida ni reinicies su base para limpiar un caso sin autorización específica. Para comparar dos sesiones simultáneas usa perfiles aislados. Dos pestañas pueden compartir cookies.

## Comprueba lo que vas a entregar

Abre el enlace final desde una sesión limpia de prueba con las herramientas permitidas. Comprueba redirecciones, identidad, registro, datos, acción y resultado. Para cambios persistentes, recarga y comprueba la lectura. Si importa el móvil, prueba ese tamaño o dispositivo. Si solo puedes comprobar HTTP o llegas al login de infraestructura, describe exactamente hasta dónde llegaste. No anuncies el recorrido como verificado.

Deja el proceso activo tras responder. Anota fuera del repo en un archivo privado por worktree el commit, comando sin secretos, supervisor, URLs, casos y temporales propios. Si piden «regenera», consulta el estado y vuelve a comprobar los enlaces. Recupera solo lo caído. Si piden cerrar, comprueba propietario y ruta, detén solo ese supervisor y retira sus temporales. Conserva los datos salvo petición expresa.

## Entrega

Abre con el enlace al caso principal o al selector. Por cada caso indica en una frase qué tocar y qué debería ocurrir. Señala si escribe datos y cómo repetirlo. Indica versión, acceso necesario, límites comprobados y duración conocida. Si depende de un proceso local, dilo. Evita pedir instalaciones, comandos o búsquedas manuales que puedas resolver tú.
