# Instrucciones para agentes

- Leé PROJECT.md primero; después este archivo, DESIGN.md y docs/HANDOFF.md. El scaffold ya fue completado: el alcance de cada tarea lo fija el pedido actual.
- Trabajá únicamente en `main`, en este repositorio independiente (`Dev-Gus/cero-yuyo`). Nunca leas, modifiques ni accedas a otras carpetas o repositorios; no crees worktrees externos.
- Al comenzar, ejecutá `git remote -v`, `git branch -a` y `git status`. Si el remoto no corresponde a `Dev-Gus/cero-yuyo` o el árbol no está limpio, detenete e informá. Si no estás en main, informá antes de modificar.
- Seguí DESIGN.md. No rediseñes ni agregues contenido fuera del alcance autorizado. No inventes precios, testimonios, fotos, servicios ni promesas de "próximamente".
- Servicios autorizados: corte de pasto, bordeado, desmalezado, poda de arbustos y árboles chicos, canteros. Atención solo en la ciudad de Tacuarembó. Canteros aún no tiene entrada propia en código; documentá esa diferencia, no inventes su copy.
- Nunca menciones trabajos con motosierra en el sitio (incluye copy, alt, metadatos y datos estructurados). No ofrezcas poda en altura.
- Sitio no promocionado: mantené `INDEXABLE=false` y noindex hasta que el dueño decida explícitamente lo contrario. La respuesta del contador por sí sola no autoriza cambiarlo. La 404 siempre conserva noindex. No bloquees el rastreo con `Disallow: /`.
- Objetivo Lighthouse móvil: Performance 95+, Accessibility 100 y Best Practices 100. Informá todas las corridas y su mediana, configuración y variabilidad; no selecciones solo el mejor resultado. El objetivo de Performance aún no está demostrado de forma consistente.
- El formulario no tiene una clave real de Web3Forms: ambas claves públicas siguen como placeholders en `src/data/quote.ts`. No inventes claves ni afirmes entrega real. Las pruebas locales usan mocks sin envíos reales; coordiná cualquier prueba real con el dueño. Nunca guardes secretos en Git.
- Preservá los originales privados ignorados: no modificarlos, borrarlos, versionarlos ni servirlos. Revisá privacidad antes de publicar fotos nuevas. Conservá accesibilidad, alternativas sin JavaScript y movimiento reducido.
- Actualizá Status de PROJECT.md al terminar cada tarea y hacé un commit por tarea. Para el handoff documental solicitado, hacé un único commit con los tres documentos.
- Nunca hagas push sin un mensaje explícito del dueño con este formato exacto: `Approved: push commit <hash> to origin <branch> (<repo>)`. Debe corresponder al hash, rama y repositorio concretos; no reutilices una aprobación para commits posteriores. Prepará y verificá el commit antes de pedirla. No despliegues manualmente sin autorización explícita; un push puede activar Cloudflare.
- Terminá toda tarea con un reporte: hash del commit, archivos cambiados, checks y resultados, Lighthouse móvil (nuevo o histórico claramente identificado, o no ejecutado y motivo), y qué NO pudo verificarse. Informá si hubo push o despliegue.
- Basá las afirmaciones en este repositorio y la historia disponible del hilo. Si no hay evidencia, escribí `UNVERIFIED`. Los artefactos ignorados de `.qa/` no viajan con un clon nuevo.
