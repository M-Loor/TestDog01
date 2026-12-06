## Qué se especifica

- **Parte:** UI · Interfaz, HUD y textos
- **Alcance:** marcos, HUD de la vista desde arriba, minimapa, avisos, cartel grande, flecha guía, textos flotantes, hablantes y retratos, códices, pausa y derrota.
- **Fuera de alcance:** caja de diálogo del juego con opciones (no se usa en 1 a 4.1; queda para la entrega de la 4.2, ver OBS-16), HUD de la pelea lateral, barra del Jaguar, Soplo del Sol, créditos; caja de diálogo de cinemática (ver 10); pantalla "Mis aves" (ver 07); elección de mejora (ver 13); textos del tutorial (ver 11).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `hud()` L3086–L3156, `portrait()` L3159–L3175, `drawOverlays()` L3490–L3528, `updOverlay()` L3529–L3556, `update()` L3569–L3605, `CODEX` L147–L157, `CODEXT` L206–L211, `WHO` L172–L175, `HELP`/`HELPT` L213–L259.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Hablantes (copiado de `WHO`, L172–L175)
| Clave | Nombre mostrado | Color | Etiqueta | Retrato |
|---|---|---|---|---|
| N | Narrador | #c9b48c | — | sin retrato |
| E | Etsa | #ffd21a | — | cuadro de frente de Etsa a 2× (con collar si lleva el amuleto) |
| I | Iwia | #ff6a4a | — | Iwia (versión de 16 px en 1 a 4.1) |
| IE | Iwia | #ff4a2a | Enemigo | Iwia (fuera de alcance: solo en cinemática 5) |
| Y | Yápankam | #e8eef4 | — | paloma animada, cuadros [0, 1, 0, 2] a 2,5 por s |
| Q | ??? | #e8eef4 | — | igual que Y |

### Códices de las etapas 1 a 4.1 (copiados literalmente de `CODEX` L147–L156 y `CODEXT` L206–L211)
| Clave | Título | Texto (d) | Texto de juego teclado (g) | Texto de juego táctil | Cuándo aparece |
|---|---|---|---|---|---|
| tantar | Tantar (escudo) | Escudo shuar. Se usaba para protegerse durante la guerra y también con fines ceremoniales en los ritos. | En el juego: mantén clic derecho o F para bloquear. Si lo levantas justo a tiempo, devuelves las espinas. | En el juego: mantén Tantar para bloquear. Si lo levantas justo a tiempo, devuelves las espinas. | paso 4 del tutorial (L1191) |
| nanki | Nanki (lanza) | Arma de guerra y de caza elaborada con chonta. En algunos casos se adorna con plumas de loro. | En el juego: arma cuerpo a cuerpo (Q para cambiar). Empuja a los enemigos y puede causar sangrado. | En el juego: arma cuerpo a cuerpo (toca Arma para cambiar). Empuja a los enemigos y puede causar sangrado. | primer cambio al Nanki (L1245) |
| chonta | Chonta y chontaduro | La chonta es una palmera. Su fruto rojizo, el chontaduro, es muy nutritivo y un alimento principal de los pueblos de la Amazonía. | En el juego: pulsa R para comer y curarte, o guárdalo para el campamento. | En el juego: toca Chontaduro para comer y curarte, o guárdalo para el campamento. | primer chontaduro recogido o cosechado fuera del tutorial (L1256, L1320); al completar el tutorial se marca como visto sin mostrarse (L634) |
| flechas | Flechas y dardos envenenados | Armas de madera usadas para la caza. Se envenenaban con anticipación y se secaban al fuego. | En el juego: tus dardos envenenan y hacen daño cada medio segundo (el número verde). | (igual que teclado) | al elegir la mejora Veneno (L599) |
| paloma | Yápankam, la paloma | En la leyenda, la paloma Yápankam le cuenta a Etsa la verdad sobre Iwia. En la cultura shuar, Yápankam es la Paloma Ventriblanca (Columba cayennensis). | Con el amuleto, pulsa V para llamar a Yápankam. Puede ayudarte tres veces en toda la aventura. | Con el amuleto, toca Paloma para llamar a Yápankam. Puede ayudarte tres veces en toda la aventura. | inicio de la 4.1 con amuleto (L1034) |
| aves | Las aves y sus dones | Las 9 aves del juego son especies reales de la Amazonía ecuatoriana. Que Etsa revive aves soplando sus plumas viene de la leyenda. | En el juego (invento): al terminar cada nivel, las aves que reviviste te dan un don permanente y te ayudan. | (igual que teclado) | inicio de un nivel con alguna especie rescatada (L1034); en 1 a 4.1 solo vía "Elegir sección" |

Clasificación "texto inventado" por códice (decisión de Luis 2026-12-06, OBS-02): Pendiente (PEND-07). Dato de la Page: `aves` es el único que se declara inventado ("En el juego (invento): …"); los demás mezclan texto de la tradición o de especies reales con una línea "En el juego: …" escrita por el equipo.

## Requisitos

### REQ-UI-001 · Marco de los cuadros
- **EARS:** El juego deberá dibujar cada cuadro de interfaz con fondo rgba(16,10,8,0.9), borde exterior #0a0605, borde interior #8a5a2a, una línea de puntos de acento (por defecto #b5201c) arriba y también abajo si mide más de 24 px de alto, y cruces #ffd21a en las 4 esquinas.
- **Fuente:** `frameBox()` L462–L470 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando miro el botón "Menú"
  Entonces tiene el borde café, puntos rojos arriba y cruces amarillas en las esquinas
  ```
- **Verificación:** Manual.
- **Fidelidad:** mismo estilo de marco en todos los cuadros.

### REQ-UI-002 · Botón Menú y reloj
- **EARS:** Mientras se juega, el juego deberá mostrar arriba a la izquierda el botón "Menú" (2, 2, 32 × 12) que abre la pausa al hacer clic, y arriba a la derecha (282, 2, 36 × 12) el tiempo de partida en formato m:ss.
- **Fuente:** `hud()` L3108–L3109, `fmt` L276, `update()` L3599 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llevo 75 s de partida
  Cuando miro arriba a la derecha
  Entonces leo "1:15"
  Y al hacer clic en "Menú" se abre la pausa
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-003 · Panel inferior: arma
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar el panel (2, 144, 152 × 34) con el icono del arma actual en un cuadro #24180e de 18 × 18 px, el icono de la otra arma al 60 % debajo, y la letra "Q" #ffd27a (solo con teclado).
- **Fuente:** `hud()` L3111–L3112, `wIcon()` L471–L474 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo la cerbatana
  Cuando miro el panel inferior
  Entonces veo la cerbatana grande y el Nanki pequeño y tenue debajo
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-UI-004 · Barra de vida
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar la barra de vida de 48 × 5 px (fondo #3a1010, relleno #e84a4a proporcional, brillo #ff8a7a de 1 px) y a su derecha el texto "{vida redondeada hacia arriba}/{vida máxima}".
- **Fuente:** `hud()` L3113 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 52,3 de 100 de vida
  Cuando miro el panel
  Entonces la barra está a la mitad y dice "53/100"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-005 · Dardos en el panel
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar un trazo de 2 × 6 px cada 4 px por cada dardo de la capacidad (#e8dcc0 si está cargado, #3a2a1a si no) y a la derecha "Nanki" (#c9b48c) si el arma es el Nanki, o "{dardos}/{capacidad}" si es la 4.1 con la cerbatana.
- **Fuente:** `hud()` L3114–L3117 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 con 4 de 8 dardos y la cerbatana
  Cuando miro el panel
  Entonces veo 4 trazos claros, 4 oscuros y "4/8"
  ```
- **Verificación:** Automática.
- **Fidelidad:** el color amarillo al recargar está en 05.

### REQ-UI-006 · Barra de experiencia
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar la barra de EXP de 64 × 3 px (fondo #0a2028, relleno #5ae8f0 proporcional a EXP / EXP para subir) y a su derecha "Nv {nivel}".
- **Fuente:** `hud()` L3119 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en nivel 2 con 26 de 74 EXP
  Cuando miro el panel
  Entonces la barra está a un tercio y dice "Nv 2"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-007 · Ranuras de habilidades
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar 4 ranuras de 14 × 14 px: "⇧" dash (apagada al 35 % sin ermitaño), "F" Tantar (cubierta oscura según resistencia gastada), "V" paloma y la ranura del escudo de plumas (vacía sin guacamayo); con la tecla en #ffd27a solo con teclado.
- **Fuente:** `slot()` L3087–L3092, `hud()` L3120–L3125 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que gasté la mitad de la resistencia del Tantar
  Cuando miro la ranura F
  Entonces está cubierta a la mitad por un velo oscuro
  ```
- **Verificación:** Manual.
- **Fidelidad:** ranura V detallada en REQ-AVE-016.

### REQ-UI-008 · Minimapa
- **EARS:** Mientras se juega en la vista desde arriba, el juego deberá dibujar el minimapa (266, 146, 52 × 32) con 1 px por casilla, una ventana de 48 × 28 casillas centrada en Etsa, puntos de enemigos #ff3a2a (1 px), plumas pendientes #ffd21a, salida abierta #ffffff, personajes y objetos pendientes #5ae8d0 (el cofre solo si ya se vio) y Etsa parpadeando entre #ffffff y #2fd39a 4 veces por s (2 px).
- **Fuente:** `hud()` L3128–L3136 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 sin haber visto el cofre
  Cuando miro el minimapa
  Entonces veo las plumas amarillas y no veo el cofre
  ```
- **Verificación:** Manual + Automática (lista de puntos).
- **Fidelidad:** —

### REQ-UI-009 · Contador de plumas
- **EARS:** Mientras la etapa es un nivel (4.1), el juego deberá mostrar arriba al centro (126, 2, 68 × 12) "Plumas {revividas}/{obligatorias}" en #f4ead8, o "¡A la salida!" en #ffd27a cuando la salida está abierta.
- **Fuente:** `hud()` L3138–L3139 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que reviví 1 pluma de la 4.1
  Cuando miro arriba
  Entonces leo "Plumas 1/2"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-010 · Mensajes de aviso
- **EARS:** Cuando el juego muestra un aviso, deberá mostrarlo centrado a y = 18 (48 en el tutorial, y 13 px más abajo si hay cartel grande), en #fff0b0 tamaño 8, cortado en líneas de 290 px con máximo 2 líneas, sobre una franja rgba(10,6,4,0.6) de 296 px, con una duración tope de 3,2 s en la vista desde arriba y desvanecido en el último medio segundo; un aviso nuevo reemplaza al anterior.
- **Fuente:** `say()` L577, `hud()` L3147–L3150 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando aparece "¡El río te arrastró!"
  Entonces lo leo arriba al centro y desaparece en menos de 3,2 s
  ```
- **Verificación:** Automática (duración) + Manual.
- **Fidelidad:** decisión de Luis 2026-12-06 (OBS-06): el consejo de la 4.1 dura 3,2 s, igual que el tope.

### REQ-UI-011 · Cartel grande de región
- **EARS:** Mientras dura el cartel grande, el juego deberá dibujar su texto en #ffd27a tamaño 9 centrado a y = 18 sobre una franja rgba(10,6,4,0.65) de 180 × 11 px con línea inferior #b5201c, desvanecido en el último medio segundo.
- **Fuente:** `hud()` L3149 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando miro arriba
  Entonces veo "AMAZONÍA BAJA" 2,6 s y debajo el aviso de la etapa
  ```
- **Verificación:** Manual.
- **Fidelidad:** decisión de Luis 2026-12-06 (OBS-01): este es el único cartel "AMAZONÍA BAJA"; ya no hay otro al final de La verdad.

### REQ-UI-012 · Flecha guía
- **EARS:** Mientras no hay capa abierta y el objetivo está a menos de 8 px del borde o fuera de pantalla, el juego deberá dibujar un triángulo #fff6c8 en el borde de la pantalla (10 px a los lados, 22 px arriba, 42 px abajo) apuntando al objetivo: la paloma en el tutorial, la salida si está abierta, o la pluma pendiente más cercana.
- **Fuente:** `drawTop()` L3028–L3031, `edgeP()` L2664 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que la pluma del mirlo está fuera de pantalla a la derecha
  Cuando miro el borde derecho
  Entonces veo un triángulo claro apuntando hacia ella
  ```
- **Verificación:** Automática (objetivo) + Manual.
- **Fidelidad:** —

### REQ-UI-013 · Textos flotantes
- **EARS:** Cuando el juego crea un texto flotante, deberá mostrarlo centrado en su punto (con ±3 px de variación en x) en tamaño 8, subiendo 18 px/s durante 0,8 s y desvaneciéndose en los últimos 0,4 s.
- **Fuente:** `flo()` L592, `update()` L3574, `drawTop()` L3017 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que golpeo a una sombra
  Cuando aparece el número de daño
  Entonces sube y se desvanece en menos de 1 s
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-UI-014 · Retratos
- **EARS:** Cuando el juego dibuja un retrato, deberá usar el de la tabla de hablantes dentro de un cuadro #0e0a08 de 40 × 40 px.
- **Fuente:** `portrait()` L3159–L3175 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa ya tiene el amuleto
  Cuando habla en un diálogo
  Entonces su retrato muestra el collar
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-UI-015 · Capa de códice
- **EARS:** Mientras hay un códice abierto, el juego deberá oscurecer la pantalla rgba(0,0,0,0.55), dibujar un marco (20, 14, 280 × 152) con acento #ffd21a, el título "Códice: {título}" #ffd27a tamaño 10, el texto (d) #f4ead8 tamaño 9 cortado a 260 px, el texto de juego #a8e8d0 tamaño 8 (variante táctil si existe), el pie y "Enter para continuar" (táctil: "Toca para continuar"); y cerrarlo con Enter, Espacio, E o clic.
- **Fuente:** `drawOverlays()` L3492–L3497, `updOverlay()` L3531 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que cambio al Nanki por primera vez fuera del tutorial
  Cuando se abre el códice
  Entonces leo "Códice: Nanki (lanza)" y "Enter para continuar"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** textos literales de la tabla.

### REQ-UI-016 · Pie del códice sin texto inventado
- **EARS:** Mientras hay un códice abierto que no tiene texto inventado (clasificación por códice Pendiente, ver PEND-07), el juego deberá mostrar al pie "Basado en relatos de la tradición shuar." si la etapa es la 4.1, o "Fuente: material del equipo. Verifícalo con fuentes shuar." en cualquier otra etapa.
- **Fuente:** `drawOverlays()` L3497; decisión de Luis 2026-12-06 (OBS-02) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando se abre un códice clasificado como sin texto inventado (clasificación Pendiente)
  Entonces el pie dice "Basado en relatos de la tradición shuar."
  ```
- **Verificación:** Automática (una vez definida la clasificación).
- **Fidelidad:** la Page pone ese pie en todos los códices de la 4.1; el juego final lo deja solo para los que no tienen texto inventado. Clasificación: ver PEND-07.

### REQ-UI-017 · Cola de códices
- **EARS:** Cuando se gana un códice que no se ha visto, el juego deberá marcarlo visto y encolarlo; si la etapa es el tutorial, guardarlo para mostrarlo al empezar la siguiente etapa jugable, en el orden en que se ganó.
- **Fuente:** `codex()` L593, `startStage()` L626 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que en el tutorial gané Nanki y luego Tantar
  Cuando empieza la 4.1
  Entonces veo primero el códice del Nanki, luego el del Tantar y luego el de la paloma
  ```
- **Verificación:** Automática.
- **Fidelidad:** en el tutorial no se interrumpe con códices.

### REQ-UI-018 · Orden de capas en cada cuadro
- **EARS:** Mientras se juega, el juego deberá procesar en cada cuadro, en este orden y atendiendo solo lo primero que aplique: la capa abierta; Esc/P o el botón "Menú" para pausar; el siguiente códice en cola; una subida de nivel pendiente; y la guarda tras cerrar un diálogo.
- **Fuente:** `update()` L3597–L3603 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que revivo un ave que me sube de nivel y hay un códice en cola
  Cuando termina el cuadro
  Entonces se abre primero el códice y después la elección de mejora
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-019 · Pantalla de pausa
- **EARS:** Mientras está la pausa, el juego deberá oscurecer rgba(0,0,0,0.65), dibujar el marco (14, 8, 292 × 164) con "PAUSA" #ffd27a tamaño 11, la ayuda de teclas en columnas (`HELP` o `HELPT` en táctil, mostrando las filas "solo 4.1" únicamente en la 4.1), los botones "Seguir", "Reiniciar", "Pantalla", "Sonido: sí"/"Sonido: no" y "Título", el botón "Mis aves {n}/10" y "Etapa: {nombre} · flechas y Enter" (táctil: sin " · flechas y Enter").
- **Fuente:** `drawOverlays()` L3501–L3506, `drawHelp()` L3289–L3303, `helpRows()` L3269–L3277, `HELP` L213–L237, `HELPT` L238–L259 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando pauso
  Entonces veo la fila "C recargar" y "Etapa: 4.1 Baja: Río crecido · flechas y Enter"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** textos literales de HELP/HELPT.

### REQ-UI-020 · Navegar la pausa
- **EARS:** Mientras está la pausa, el juego deberá mover la selección con ←/A y →/D en ciclo por las 6 opciones, ir a "Mis aves" con ↓/S, volver a "Seguir" con ↑/W desde "Mis aves", resaltar la elegida en #ffd27a, ejecutar la elegida con Enter o clic, y cerrar la pausa con Esc o P.
- **Fuente:** `updOverlay()` L3536–L3539 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la pausa en "Seguir"
  Cuando pulso ←
  Entonces queda seleccionado "Mis aves"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-UI-021 · Acciones de la pausa
- **EARS:** Cuando el jugador elige una opción de la pausa, el juego deberá: "Seguir" cerrar la pausa; "Reiniciar" reiniciar la etapa desde su punto de guardado; "Pantalla" alternar pantalla completa (si falla, "Pantalla completa no disponible aquí" 2 s; si no existe, "En este celular no hay pantalla completa. El juego ya se ajusta al área visible; úsalo en horizontal." 3 s); "Sonido" alternar el silencio; "Título" volver al título con "Jugar" seleccionado; "Mis aves" abrir esa pantalla.
- **Fuente:** `updOverlay()` L3540–L3550 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la pausa
  Cuando elijo "Reiniciar"
  Entonces vuelvo al inicio de la etapa con los valores con que entré
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-UI-022 · Pantalla de derrota
- **EARS:** Mientras la capa es la de derrota, el juego deberá oscurecer rgba(20,0,0,0.65) y mostrar "ETSA CAYÓ" #ff6a4a tamaño 16, "Enter: reintentar desde el inicio de esta etapa" (táctil: "Toca para reintentar desde el inicio de esta etapa") y, solo con teclado, "Esc: volver al título".
- **Fuente:** `drawOverlays()` L3525–L3526 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que mi vida llega a 0
  Cuando aparece la derrota
  Entonces leo "ETSA CAYÓ" y las dos instrucciones
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** el comportamiento está en REQ-JUG-013/014.

### REQ-UI-023 · Pie del códice con texto inventado
- **EARS:** Mientras hay un códice abierto que tiene texto inventado (clasificación por códice Pendiente, ver PEND-07), el juego deberá mostrar al pie un texto distinto de "Basado en relatos de la tradición shuar." cuyo contenido es Pendiente (ver PEND-07).
- **Fuente:** decisión de Luis 2026-12-06 (OBS-02); `drawOverlays()` L3497 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que se abre un códice clasificado como con texto inventado (clasificación Pendiente)
  Cuando miro el pie
  Entonces el pie dice el texto nuevo (Pendiente) y no dice "Basado en relatos de la tradición shuar."
  ```
- **Verificación:** Automática (una vez definidos el texto y la clasificación).
- **Fidelidad:** la Page no tiene este pie. El único códice que se declara a sí mismo inventado es `aves` ("En el juego (invento): …").

## Propiedades e invariantes

- **P-UI-01 (acotación):** un aviso en la vista desde arriba nunca dura más de 3,2 s ni ocupa más de 2 líneas.
- **P-UI-02 (seguridad):** cada códice se muestra como máximo una vez por partida.
- **P-UI-03 (seguridad):** con una capa abierta (diálogo, códice, mejora, pausa, aves o derrota) el mundo no avanza.
- **P-UI-04 (seguridad):** ningún códice con texto inventado muestra el pie "Basado en relatos de la tradición shuar.".

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Botón Menú | (2, 2, 32 × 12) | px | L3108 | Vigente |
| Reloj | (282, 2, 36 × 12), m:ss | px | L3109 | Vigente |
| Panel inferior | (2, 144, 152 × 34) | px | L3111 | Vigente |
| Barra de vida | 48 × 5; #3a1010 / #e84a4a / #ff8a7a | px | L3113 | Vigente |
| Trazo de dardo | 2 × 6 cada 4 px | px | L3115 | Vigente |
| Barra EXP | 64 × 3; #0a2028 / #5ae8f0 | px | L3119 | Vigente |
| Ranura | 14 × 14; borde #8a5a2a; apagada 35 % | px | L3087–L3089 | Vigente |
| Minimapa | (266, 146, 52 × 32); ventana 48 × 28 casillas | px | L3128 | Vigente |
| Contador de plumas | (126, 2, 68 × 12) | px | L3139 | Vigente |
| Aviso: y | 18 (tutorial 48) | px | L3148 | Vigente |
| Aviso: ancho / líneas / tope | 290 px / 2 / 3,2 s (vista desde arriba) | — | L577, L3150 | Vigente |
| Cartel grande | 180 × 11, 2,6 s | px / s | L1030, L3149 | Vigente |
| Pie del códice con texto inventado | Pendiente (PEND-07) | texto | decisión OBS-02 | Pendiente de reflejar en el prototipo |
| Flecha guía: márgenes | 10 px lados, 22 px arriba, 42 px abajo | px | L2664 | Vigente |
| Texto flotante | 0,8 s, sube 18 px/s, desvanece 0,4 s, máx. 60 | — | L592, L3574 | Vigente |
| Códice | marco (20, 14, 280 × 152); ancho de texto 260 | px | L3493–L3496 | Vigente |
| Pausa | marco (14, 8, 292 × 164); botones 54 × 14 cada 57 px desde x 22, y 128; Mis aves 68 × 14 en (126, 145) | px | L3502–L3505 | Vigente |
| Derrota: Enter habilitado tras | 0,5 | s | L3555 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Legibilidad | Leer vida, dardos y plumas en plena pelea | Se entiende de un vistazo | Hay que detenerse a buscar |
| Legibilidad | Avisos y códices | Se leen completos sin cortarse | Textos cortados o encimados |
| Ritmo | Códices al entrar a la 4.1 | Se leen y se cierran rápido | Interrumpen demasiado |
| Feel | Abrir y cerrar pausa y códices | Responden al instante a la tecla | Hay retraso o se cierran solos |

## Checklist de fidelidad al prototipo

- [ ] Misma disposición del HUD (posiciones y tamaños).
- [ ] Mismos colores de barras, puntos del minimapa y textos.
- [ ] Mismos textos literales en avisos, códices, pausa y derrota.
- [ ] Mismo pie de códice según la etapa.
- [ ] Mismos retratos de cada hablante.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-UI-001 | `frameBox()` L462–L470 | Gherkin REQ-UI-001 | — | Manual |
| REQ-UI-002 | `hud()` L3108–L3109, `fmt` L276, `update()` L3599 | Gherkin REQ-UI-002 | — | Automática |
| REQ-UI-003 | `hud()` L3111–L3112, `wIcon()` L471–L474 | Gherkin REQ-UI-003 | — | Manual |
| REQ-UI-004 | `hud()` L3113 | Gherkin REQ-UI-004 | — | Automática |
| REQ-UI-005 | `hud()` L3114–L3117 | Gherkin REQ-UI-005 | — | Automática |
| REQ-UI-006 | `hud()` L3119 | Gherkin REQ-UI-006 | — | Automática |
| REQ-UI-007 | `slot()` L3087–L3092, `hud()` L3120–L3125 | Gherkin REQ-UI-007 | — | Manual |
| REQ-UI-008 | `hud()` L3128–L3136 | Gherkin REQ-UI-008 | — | Ambas |
| REQ-UI-009 | `hud()` L3138–L3139 | Gherkin REQ-UI-009 | — | Automática |
| REQ-UI-010 | `say()` L577, `hud()` L3147–L3150 | Gherkin REQ-UI-010 | P-UI-01 | Ambas |
| REQ-UI-011 | `hud()` L3149 | Gherkin REQ-UI-011 | — | Manual |
| REQ-UI-012 | `drawTop()` L3028–L3031, `edgeP()` L2664 | Gherkin REQ-UI-012 | — | Ambas |
| REQ-UI-013 | `flo()` L592, `update()` L3574, `drawTop()` L3017 | Gherkin REQ-UI-013 | — | Manual |
| REQ-UI-014 | `portrait()` L3159–L3175 | Gherkin REQ-UI-014 | — | Manual |
| REQ-UI-015 | `drawOverlays()` L3492–L3497, `updOverlay()` L3531 | Gherkin REQ-UI-015 | — | Ambas |
| REQ-UI-016 | `drawOverlays()` L3497; decisión de Luis 2026-12-06 (OBS-02) | Gherkin REQ-UI-016 | P-UI-04 | Automática |
| REQ-UI-017 | `codex()` L593, `startStage()` L626 | Gherkin REQ-UI-017 | P-UI-02 | Automática |
| REQ-UI-018 | `update()` L3597–L3603 | Gherkin REQ-UI-018 | — | Automática |
| REQ-UI-019 | `drawOverlays()` L3501–L3506, `drawHelp()` L3289–L3303, `helpRows()` L3269–L3277, `HELP` L213–L237, `HELPT` L238–L259 | Gherkin REQ-UI-019 | — | Ambas |
| REQ-UI-020 | `updOverlay()` L3536–L3539 | Gherkin REQ-UI-020 | — | Automática |
| REQ-UI-021 | `updOverlay()` L3540–L3550 | Gherkin REQ-UI-021 | — | Automática |
| REQ-UI-022 | `drawOverlays()` L3525–L3526 | Gherkin REQ-UI-022 | — | Ambas |
| REQ-UI-023 | decisión de Luis 2026-12-06 (OBS-02); `drawOverlays()` L3497 | Gherkin REQ-UI-023 | P-UI-04 | Automática |

## Certificación del desarrollador

Definición de terminado de la parte UI: los 23 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 4 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 23 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
