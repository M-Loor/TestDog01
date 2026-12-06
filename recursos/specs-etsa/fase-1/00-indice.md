## Qué se especifica

- **Parte:** IDX · Índice de las especificaciones de "Etsa y el demonio Iwia", nivel 1 a 4.1 inclusive.
- **Alcance:** lista de archivos, alcance, lo que queda fuera, convenciones, decisiones de Luis del 2026-12-06, Pendientes abiertos y observaciones (diferencias o problemas vistos en el prototipo).
- **Fuera de alcance:** el contenido detallado de cada parte (está en 01 a 15).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714) (fuente de verdad, leída completa con su código el 2026-12-06); decisiones de diseño: conversación del bot Juegos · Leyendas; formato: FORMATO.md.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.

### Para qué sirven estas specs

La fábrica de desarrollo construye en Godot 4.3 o superior (GDScript) un juego igual al prototipo, del nivel 1 al 4.1, y certifica su propio trabajo con los criterios de aceptación. Si algo no está aquí, manda la Page; si la Page y estas specs no coinciden, se reporta a Luis antes de decidir, salvo en los requisitos con estado "Pendiente de reflejar en el prototipo", donde manda la spec.

### Archivos

| Archivo | Parte | Código | Requisitos | Propiedades |
|---|---|---|---|---|
| 00-indice.md | Índice | IDX | — | — |
| 01-alcance-y-vision.md | Alcance y visión | ALC | 9 | 4 |
| 02-presentacion-tecnica.md | Presentación técnica | TEC | 34 | 7 |
| 03-controles.md | Controles | CTL | 25 | 4 |
| 04-jugador.md | Jugador (Etsa) | JUG | 18 | 7 |
| 05-combate-y-armas.md | Combate y armas | CMB | 21 | 5 |
| 06-objetos-y-recursos.md | Objetos y recursos | OBJ | 18 | 4 |
| 07-aves-y-yapankam.md | Aves, plumas y Yápankam | AVE | 20 | 7 |
| 08-enemigos.md | Enemigos | ENE | 17 | 4 |
| 09-ui-hud-y-textos.md | Interfaz, HUD y textos | UI | 23 | 4 |
| 10-flujo-menus-y-cinematicas.md | Flujo, menús y cinemáticas | FLU | 25 | 5 |
| 11-tutorial.md | Tutorial | TUT | 17 | 4 |
| 12-nivel-4-1-rio-crecido.md | Nivel 4.1 Baja: Río crecido | RIO | 19 | 5 |
| 13-campamento-y-progresion.md | Campamento y progresión | CAM | 16 | 3 |
| 14-matriz-de-trazabilidad.md | Matriz de trazabilidad global | MAT | (reúne los anteriores) | — |
| 15-definicion-de-terminado.md | Definición de terminado y certificación | DOD | 11 condiciones DOD | 3 |
| **Total** | | | **262** | **63** |

### Alcance

En alcance, en este orden: título (con "Elegir sección" solo en el build de depuración, "Controles" y "Leyenda e invención"), "1. Pesadilla (cinemática)", "2. Tutorial: tras la paloma", "3. La verdad (cinemática)", "4.1 Baja: Río crecido" y su campamento hasta el botón "Continuar ▸ 4.2 Baja: La cueva". Incluye pausa, "Mis aves", códices, derrota y reintento, subida de nivel y controles de teclado, mouse y táctiles.

### Fuera de alcance (solo se lista, no se especifica)

- 4.2 Baja: La cueva · 4.3 Baja: Ceibo gigante · 4.4 Alta: Pantano del hoacín · 4.5 Alta: Trampas de Iwia · 4.6 Alta: La gran cascada.
- Mini jefe: Jaguar de Sombra.
- 5. Encuentro con Iwia (cinemática), 5. Pelea final: Iwia (vista lateral), Final y créditos.
- Dash del ermitaño y la mejora "Pies ligeros"; Soplo del Sol.
- Efectos en juego de los dones de las aves (se otorgan en el campamento de la 4.1 pero actúan desde la 4.2), aves acompañantes y la mejora "Aves feroces".
- Garza, espíritu ancestral, altar, jaulas, guardián, enemigos élite, región alta y las mecánicas de 4.2 a 4.6.
- La caja de diálogo del juego con opciones (retrato grande, opciones y ayuda del primer diálogo): no se usa del 1 al 4.1 y queda para la entrega de la 4.2 (decisión de Luis 2026-12-06, OBS-16).
- Cualquier efecto o gancho de prueba sobre las etapas posteriores a la 4.1: en "Elegir sección" aparecen en gris y no se pueden elegir (REQ-FLU-003).

### Convenciones

- Requisitos REQ-[PARTE]-NNN en EARS con un solo "deberá"; criterios en Gherkin (Dado/Cuando/Entonces) con resultado observable; propiedades P-[PARTE]-NN de seguridad, acotación o causalidad.
- "L####" = número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06 (para ubicar la fuente; si la Page cambia, manda el nombre de la función o constante citada).
- Verificación: "Automática" = prueba automatizada en Godot; "Manual" = una persona jugando o mirando; "Ambas".
- Coordenadas en px de la pantalla nativa de 320 × 180; casillas de 16 px; colores en hexadecimal tal como en la Page.
- Textos entre comillas = copia literal de la Page (tildes, signos y espacios incluidos). Variante táctil entre paréntesis.
- Origen leyenda / invento: según "Leyenda e invención" (L3267) y los créditos (L260) de la Page.
- Estado de un requisito: "Vigente" = coincide con la Page; "Pendiente de reflejar en el prototipo" = es el comportamiento exigido por una decisión de Luis del 2026-12-06 que la Page todavía no tiene (su fuente dice "Decisión de Luis 2026-12-06, OBS-xx"); mientras la Page y el requisito difieran, manda el requisito. Un valor "Pendiente" = falta que Luis lo defina; no se inventa.
- Builds: "depuración" = con ganchos de prueba y "Elegir sección"; "release" = sin ninguno de los dos.

### Decisiones de Luis (2026-12-06)

| ID | Decisión | Dónde quedó |
|---|---|---|
| PEND-01 | Se exigen ganchos de prueba equivalentes a `window.__etsa` (leer estado, leer mapa, saltar a etapa y más), solo en builds de depuración y no en el de release. | REQ-TEC-027 a REQ-TEC-034, REQ-ALC-009, P-TEC-06, P-TEC-07 |
| PEND-02 | El generador de mapas es idéntico al de la Page (`sr()`/mulberry32, misma semilla por nivel): mapa igual casilla por casilla. | REQ-TEC-021 (ahora Vigente), P-TEC-05 |
| PEND-03 | "Elegir sección (para el equipo)" existe solo en builds de depuración; muestra las 13 etapas y las posteriores a la 4.1 salen en gris y no se pueden elegir. El aspecto exacto del gris es Pendiente de reflejar en el prototipo. | REQ-FLU-001 a REQ-FLU-004, REQ-FLU-025, P-FLU-05 |
| PEND-04 | La entrega es en escritorio, web y celular táctil; los requisitos táctiles se certifican en esta entrega. | REQ-ALC-008, DOD-09, DOD-10, 02, 03 |
| OBS-01 | Se quita el cartel "AMAZONÍA BAJA" del final de La verdad; queda solo el de entrada a la 4.1. | REQ-FLU-010, REQ-FLU-014, REQ-RIO-016, REQ-UI-011 |
| OBS-02 | Los códices con texto inventado llevan un pie distinto de "Basado en relatos de la tradición shuar."; el texto nuevo es Pendiente. | REQ-UI-016, REQ-UI-023, P-UI-04 |
| OBS-04 | Daño BASE del Nanki 22; el multiplicador general (REQ-CMB-011) sigue aplicando; se elimina la referencia a la mejora `nankiF`. Confirmado el 2026-12-06. | REQ-CMB-009, REQ-CMB-011, P-CMB-05 |
| OBS-05 | Si el mouse no se mueve durante un tiempo, la puntería vuelve a la dirección en la que mira Etsa, aunque esté quieta; el tiempo es Pendiente. | REQ-CTL-003 |
| OBS-06 | El consejo de la 4.1 dura 3,2 s; se quita el valor 5 s. | REQ-RIO-016, REQ-UI-010 |
| OBS-07 | El paso 6 del tutorial se completa solo al comer el chontaduro con R, no al recogerlo. | REQ-TUT-010, REQ-TUT-016, REQ-TUT-017, P-TUT-04 |
| OBS-10 | El mensaje "Sellado por espinas de Iwia…" se ve desde fuera del anillo de espinas; la distancia nueva es Pendiente. | REQ-OBJ-010 |
| OBS-13 | El camino de Yápankam no convierte espinas en sendero; las palmeras quedan como en el prototipo. | REQ-AVE-015, P-AVE-07 |
| OBS-18 | El camino de Yápankam no convierte el ojo de piedra (casilla 15) en sendero, igual que las espinas. Las palmeras siguen como en la Page. | REQ-AVE-015, P-AVE-07 |
| OBS-15 | Ninguna subida de nivel pendiente se pierde al cambiar de etapa. | REQ-FLU-009, P-FLU-04 |
| OBS-16 | La caja de diálogo con opciones NO se especifica; queda para la entrega de la 4.2. | Fuera de alcance (arriba) |
| OBS-17 | Se queda sin palmera en la sala de la emboscada. | REQ-RIO-002 |
| OBS-03, 08, 09, 11, 12, 14 | Solo informativas; quedan como están. | Ver la tabla de observaciones |

### Pendientes abiertos para Luis

Cada uno bloquea la certificación del requisito indicado hasta que Luis defina el valor; mientras tanto el requisito dice "Pendiente" y no se inventa nada.

| ID | Pregunta concreta | Afecta |
|---|---|---|
| PEND-05 | ¿Qué color u opacidad tiene el gris de las etapas posteriores a la 4.1 en "Elegir sección" y el cursor las salta o se detiene en ellas sin hacer nada? (Juegos · Leyendas lo refleja en la Page.) | REQ-FLU-003 |
| PEND-06 | En el build de release el título tiene 3 opciones: ¿se queda el marco (78, 76, 164 × 62) con las opciones cada 13 px desde y 82, o se reacomoda? | REQ-FLU-025 |
| PEND-07 | ¿Qué texto lleva el pie de los códices con texto inventado, y cuáles son: solo `aves` (que dice "(invento)") o también Tantar, Nanki, Chonta, Flechas y Paloma por su línea "En el juego: …"? | REQ-UI-016, REQ-UI-023 |
| PEND-08 | Cofre sellado: ¿a qué distancia se ve el mensaje, sale al pulsar E o solo por acercarse, y la pista "E: abrir cofre" y la revelación del cofre (hoy a 48 px) cambian con esa distancia? | REQ-OBJ-010 |
| PEND-09 | Mouse quieto: ¿cuántos segundos de reposo? Y al volver, ¿apunta solo en la dirección de Etsa, o usa la puntería automática (enemigo cercano y, si no hay, la dirección de Etsa)? | REQ-CTL-003, REQ-CTL-004 |
| PEND-10 | Paso 6 del tutorial: ¿cuál es el texto nuevo (teclado y táctil), que hoy dice "o guárdalo…"? Y si se acaba el tiempo (13 s) sin comer, ¿la vida se llena sola o se queda en 70, y con cuánta vida empieza la 4.1? | REQ-TUT-016, REQ-TUT-017, tabla de pasos |
| PEND-11 | Si queda una subida de nivel pendiente al cambiar de etapa, ¿cuándo se ofrece la elección: al empezar la etapa siguiente jugable u otro momento? | REQ-FLU-009 |

### Observaciones (informativas o decididas; la columna "Estado" dice cuál)

| ID | Observación | Dónde | Estado |
|---|---|---|---|
| OBS-01 | "AMAZONÍA BAJA" salía dos veces seguidas: cartel final de La verdad (2,5 s) y cartel grande al entrar a la 4.1 (2,6 s). | REQ-FLU-010, REQ-RIO-016 | Decidida: se quita el del final de La verdad |
| OBS-02 | En la 4.1 todos los códices llevan el pie "Basado en relatos de la tradición shuar.", incluso los que traen texto inventado. | REQ-UI-016, REQ-UI-023 | Decidida: pie distinto para los inventados (texto Pendiente) |
| OBS-03 | `LCF.b1` dice ancho 64 y `LV.b1` dice 60; el juego usa 60. | REQ-RIO-001 | Informativa |
| OBS-04 | El daño del Nanki usa una mejora "nankiF" que no existe en `PERKS`, así que siempre es 22. | REQ-CMB-009, REQ-CMB-011 | Decidida: 22 es la base; el multiplicador general (REQ-CMB-011) sigue aplicando; sin `nankiF` (confirmado 2026-12-06) |
| OBS-05 | El indicador de uso del mouse solo baja mientras Etsa se mueve; quieta, la puntería sigue al mouse aunque no se toque. | REQ-CTL-003 | Decidida: vuelve a la dirección de Etsa tras un reposo (tiempo Pendiente) |
| OBS-06 | El consejo de la 4.1 se pide por 5 s, pero el tope de avisos lo corta a 3,2 s. | REQ-UI-010, REQ-RIO-016 | Decidida: dura 3,2 s |
| OBS-07 | Paso 6 del tutorial: el texto dice "cómelo con R para curarte", pero el paso se completa al recogerlo y la vida se llena sola. | REQ-TUT-010, REQ-TUT-016 | Decidida: se completa al comer con R |
| OBS-08 | Duración del tutorial: mínimo ≈ 55 s (44 s + 6 × 1,8 s) y máximo ≈ 110 s (99 s + 10,8 s); la meta de la conversación era ≈ 1,5 min. | 11 | Informativa |
| OBS-09 | En un punto de la conversación se dijo que R recarga; la Page usa C (R come) y luego se acordó C. Manda la Page. | REQ-CTL-010 | Informativa |
| OBS-10 | El mensaje "Sellado por espinas de Iwia…" del cofre casi no se podía ver: el anillo de espinas no deja llegar a 26 px del cofre. | REQ-OBJ-010 | Decidida: se ve desde fuera del anillo (distancia Pendiente) |
| OBS-11 | Los créditos tienen "Integrante 1 · Integrante 2 / Integrante 3 · Integrante 4" de relleno (fuera de alcance). | — | Informativa |
| OBS-12 | El comentario de L95 dice que los monstruitos son "azules", pero se dibujan negros como la sombra (L2631 dice que es a propósito). Manda el dibujo. | REQ-ENE-015 | Informativa |
| OBS-13 | El camino de Yápankam convertía en sendero cualquier casilla sólida de su línea, incluidas espinas y palmeras. | REQ-AVE-015 | Decidida: no abre espinas; palmeras como el prototipo |
| OBS-14 | La página "Controles" solo usa el título de `INFO[0]`/`INFOT`; el resto de esas líneas no se muestra (se usan `HELP`/`HELPT`). | REQ-FLU-005 | Informativa |
| OBS-15 | Una subida de nivel pendiente se borraba al empezar la etapa siguiente. | REQ-FLU-009 | Decidida: no se pierde ninguna (P-FLU-04) |
| OBS-16 | La caja de diálogo del juego (con retrato grande, opciones y ayuda del primer diálogo) solo se usa después de la 4.1. | 09 | Decidida: no se especifica; queda para la entrega de la 4.2 |
| OBS-17 | La regla de palmeras pone una en la sala de la emboscada (casilla (35, 6)), pero el despeje de la orilla del segundo río la borra. | REQ-RIO-002 | Decidida: queda sin palmera en la emboscada |
| OBS-18 | El camino de Yápankam también convertía en sendero el ojo de piedra (casilla 15), que es sólido. | REQ-AVE-015 | Decidida: no abre el ojo de piedra ni las espinas; palmeras como el prototipo (2026-12-06) |

## Requisitos

No aplica: este archivo no define requisitos.

## Propiedades e invariantes

No aplica.

## Tabla de valores de ajuste

No aplica: cada parte tiene la suya.

## Prueba jugable manual

No aplica: ver cada parte y 15-definicion-de-terminado.md.

## Checklist de fidelidad al prototipo

- [ ] Antes de empezar, el desarrollador abrió la Page y jugó del título al campamento de la 4.1.
- [ ] Decisiones de Luis del 2026-12-06 reflejadas en las specs y Pendientes PEND-05 a PEND-11 respondidos o aceptados por Luis.

## Trazabilidad

Ver 14-matriz-de-trazabilidad.md.

## Certificación del desarrollador

Ver 15-definicion-de-terminado.md.

