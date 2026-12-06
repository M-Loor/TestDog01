## Qué se especifica

- **Parte:** FLU · Flujo, menús y cinemáticas
- **Alcance:** título, "Elegir sección", páginas de controles y de leyenda, orden de etapas, punto de guardado, cinemáticas 1 (Pesadilla) y 3 (La verdad) con su escenario, controles y animación del amuleto.
- **Fuera de alcance:** cinemática 5, final, créditos y todo lo posterior al campamento de la 4.1; el campamento (ver 13).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `STAGES` L70–L84, `CINE` L178–L194, `preset()` L608–L621, `goStage()`/`startStage()`/`restartStage()`/`completeStage()` L624–L644, `amuFinish()` L659–L671, `endCine()` L692–L697, `drawTitle()`/`drawSelect()`/`drawInfo()` L3248–L3314, `drawCine()`/`updCine()` L3367–L3451, `update()` L3576–L3591.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Secuencia de etapas (copiada de `STAGES` L70–L84)
| Índice | id | Nombre (literal) | Tipo | En alcance |
|---|---|---|---|---|
| 0 | c1 | 1. Pesadilla (cinemática) | cinemática | Sí |
| 1 | tut | 2. Tutorial: tras la paloma | tutorial | Sí |
| 2 | c3 | 3. La verdad (cinemática) | cinemática | Sí |
| 3 | b1 | 4.1 Baja: Río crecido | nivel | Sí (+ campamento) |
| 4–12 | b2 … end | 4.2 Baja: La cueva · 4.3 Baja: Ceibo gigante · Mini jefe: Jaguar de Sombra · 4.4 Alta: Pantano del hoacín · 4.5 Alta: Trampas de Iwia · 4.6 Alta: La gran cascada · 5. Encuentro con Iwia (cinemática) · 5. Pelea final: Iwia (vista lateral) · Final y créditos | — | No (solo aparecen como nombres en gris, sin poder elegirse, en "Elegir sección" del build de depuración) |

### Cinemática 1 · Pesadilla (`CINE.c1`, L179–L186)
Origen (L260, L3267): que Iwia mató a los padres, crio a Etsa y se comía las aves es de la leyenda; la pesadilla y "Pasaron muchos años..." son invento del juego.

| Toma | Fondo y personajes | Líneas (hablante: texto literal) |
|---|---|---|
| 0 | selva SC(1, 0.05, 0, 3, true, 0, true) (aldea en llamas, noche); Iwia en (252, 126) de espaldas/silueta | N: Cada noche, Etsa tenía el mismo sueño. · N: La aldea ardía entre gritos, e Iwia avanzaba entre las casas. · N: Plumas cayendo por todas partes, y ni un solo pájaro en el cielo. · E: ¡Mamá! ¡Papá! ¿Dónde están? |
| 1 | interior de la casa (jea); Etsa en (118, 126) cuadro 5 | E: Otra vez ese sueño... · N: Etsa era apenas un niño. Vivía con Iwia, el gigante que lo crio desde pequeño. |
| 2 | interior de la casa; Etsa (100, 126) cuadro 0; Iwia (198, 126) | E: Buenos días, padre Iwia. · I: Etsa, tengo hambre. · I: Ve a la selva. Tráeme aves. · E: Sí, padre. Voy a buscar aves, vuelvo antes de que anochezca. |
| 3 | selva SC(0.35, 0.35, 0, 0, false, 1, false); Etsa desde (88, 126) caminando | N: Etsa se internó en la selva, cada vez más lejos. · N: Pero no se oía ningún canto, solo silencio y sombras. · E: ¿Por qué ya no cantan los pájaros? |
| 4 | selva SC(0.3, 0.55, 0, 0, false, 0, false) con haz de luz; paloma grande en (236, 86); Etsa (86, 126) | Q: Etsa... · E: ¿Quién anda ahí? · N: Una paloma de pecho claro lo miró un instante y se perdió entre los árboles. |
| 5 | cartel | "Pasaron muchos años..." 3,5 s |

### Cinemática 3 · La verdad (`CINE.c3`, L187–L194)
Origen: Yápankam le cuenta la verdad a Etsa y Etsa revive aves soplando plumas: leyenda; el amuleto y las 3 llamadas: invento (L3267).

| Toma | Fondo y personajes | Líneas (hablante: texto literal) |
|---|---|---|
| 0 | selva SC(0.7, 0.05, 0, 0, false, 1, false); paloma (236, 86); Etsa (86, 126) | Y: Al fin llegaste, Etsa. Soy Yápankam. · Y: Ya eres un cazador. Es hora de que conozcas la verdad. · E: ¿Qué verdad? |
| 1 | selva SC(1, 0, 16, 3, false, 2, false) (aldea feliz, 16 aves); etiqueta "ANTES" | Y: Así era la selva antes: llena de cantos, de colores y de vida. · Y: Aquí vivías con tus padres. Tu aldea era feliz. |
| 2 | selva SC(1, 0.05, 0, 3, true, 0, true); Iwia (252, 126) | Y: Iwia los mató. Luego te llevó con él y te crio como si fuera tu padre. |
| 3 | selva SC(0, 0.15, 0, 3, false, 1, true) (gris, en ruinas); etiqueta "AHORA" | Y: Cada ave que le llevas, se la come. Por eso la selva está en silencio. · E: Mis pesadillas no eran sueños... eran recuerdos. |
| 4 | igual a la toma 0 | Y: Pero las plumas todavía guardan el aliento de las aves. Sopla sobre ellas y volverán a vivir. · E: Entonces devolveré las aves a la selva. Y Iwia pagará por lo que hizo. · Y: Lleva este amuleto. Cuando de verdad me necesites, llámame y vendré. · N: Recibiste el amuleto de Yápankam. |

Decisión de Luis 2026-12-06 (OBS-01): la toma 5 de La verdad (cartel "AMAZONÍA BAJA" 2,5 s, `CINE.c3` L193) se quita; La verdad termina en la toma 4 y el único cartel "AMAZONÍA BAJA" es el de entrada a la 4.1 (REQ-RIO-016). La Page todavía tiene esa toma.

`SC(sat, dark, birds, huts, fire, sky, ruin)`: saturación, oscuridad, número de aves volando, número de casas, fuego, cielo (0 noche, 1 atardecer, 2 día, 3 tormenta) y ruinas (L177, L3334–L3365).

## Requisitos

### REQ-FLU-001 · Pantalla de título
- **EARS:** Mientras está el título, el juego deberá dibujar la selva SC(0.9, 0.1, 6, 1, false, 1, false) oscurecida 25 %, "ETSA" #ffd27a tamaño 30 en y 16, "y el demonio Iwia" #f4ead8 tamaño 12 en y 50, una línea de puntos #b5201c/#ffd21a en y 68, un marco (78, 76, 164 × 62) con las opciones "Jugar", "Elegir sección (para el equipo)" (solo en build de depuración; en release ver REQ-FLU-025), "Controles" y "Leyenda e invención" cada 13 px desde y 82, "Equipo Pluma viva · ESPOL PyWeekend" y "Flechas/W/S y Enter, o clic · M: sonido" (táctil: "Toca una opción").
- **Fuente:** `drawTitle()` L3248–L3258, `scenery()` L1561–L1576 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que abro un build de depuración
  Cuando aparece el título
  Entonces leo "ETSA", "y el demonio Iwia" y las 4 opciones con "▸ Jugar" resaltado
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** textos literales.

### REQ-FLU-002 · Navegar el título
- **EARS:** Mientras está el título, el juego deberá mover la selección en ciclo con ↑/W y ↓/S, marcar la elegida con "▸ " en #ffd27a, y ejecutarla con Enter, Espacio o clic: "Jugar" partida nueva desde la cinemática 1; "Elegir sección…" abre esa lista; "Controles" y "Leyenda e invención" abren su página de información. "Elegir sección…" solo existe en el build de depuración.
- **Fuente:** `update()` L3576–L3580 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título en "Jugar"
  Cuando pulso ↑
  Entonces queda seleccionado "Leyenda e invención"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-003 · Elegir sección (solo depuración)
- **EARS:** Mientras está "Elegir sección" en un build de depuración, el juego deberá mostrar "Elegir sección (prueba del equipo)", los 13 nombres de etapa cada 11 px desde y 20 con la elegida sobre una franja rgba(181,32,28,0.4) y las 9 etapas posteriores a la 4.1 en gris (aspecto exacto Pendiente, ver PEND-05) sin poder elegirse, y "Enter: jugar desde ahí (con progreso simulado) · Esc: volver" (táctil: "Toca una sección para jugarla (con progreso simulado)"); con ↑/↓ en ciclo, Enter/Espacio/clic para jugar una etapa de la 1 a la 4.1 y Esc para volver al título con "Elegir sección (para el equipo)" seleccionada.
- **Fuente:** `drawSelect()` L3259–L3264, `update()` L3582–L3588; decisión de Luis 2026-12-06 (PEND-03) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título de un build de depuración
  Cuando elijo "Elegir sección (para el equipo)"
  Entonces veo 13 etapas, de "1. Pesadilla (cinemática)" a "Final y créditos"
  Y las 9 etapas posteriores a la 4.1 (de "4.2 Baja: La cueva" a "Final y créditos") se ven en gris
  Cuando elijo una etapa en gris con Enter, Espacio o clic
  Entonces no empieza ninguna etapa y sigo en la lista
  ```
- **Verificación:** Automática (la lista y la imposibilidad de elegir) + Manual (el gris).
- **Fidelidad:** la Page deja elegir las 13 y no tiene gris; el gris y su aspecto exacto (color, opacidad y si el cursor salta esas filas o se detiene en ellas) son Pendiente PEND-05, para que Juegos · Leyendas los refleje en la Page. En el build de release esta lista no existe (REQ-FLU-025).

### REQ-FLU-004 · Progreso simulado
- **EARS:** Cuando el jugador elige en "Elegir sección" (solo depuración) una de las 4 etapas en alcance, el juego deberá empezar esa etapa con este progreso: cinemática 1 o tutorial, nivel 1, vida 100/100 y 2 chontaduros; cinemática 3, nivel 2, vida 104/104, 3 chontaduros, 1 ave revivida y códices Nanki y Tantar vistos; 4.1, lo mismo más el amuleto y 3 llamadas.
- **Fuente:** `preset()` L608–L621 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en "Elegir sección"
  Cuando elijo "4.1 Baja: Río crecido"
  Entonces empiezo la 4.1 con Nv 2, 104/104, 3 chontaduros y 3 llamadas a Yápankam
  ```
- **Verificación:** Automática.
- **Fidelidad:** el orden normal de etapas está en REQ-ALC-001; las etapas posteriores a la 4.1 ya no se pueden elegir (REQ-FLU-003).

### REQ-FLU-005 · Página de controles
- **EARS:** Mientras está la página de controles, el juego deberá mostrar el título "CONTROLES (teclado y mouse)" (táctil: "CONTROLES (pantalla táctil)") y la ayuda en columnas (`HELP` o `HELPT`) mostrando las filas de la 4.1 con " (solo en 4.1)" al final, y "Enter o Esc: volver" (táctil: "Toca para volver").
- **Fuente:** `drawInfo()` L3304–L3313, `helpRows()` L3273, `INFO[0]` L3266, `INFOT` L212 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título con teclado
  Cuando elijo "Controles"
  Entonces veo la fila "C recargar (solo en 4.1)"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** ver OBS-14: `INFO[0]` (salvo el título) e `INFOT` (salvo el título) no se muestran.

### REQ-FLU-006 · Página Leyenda e invención
- **EARS:** Mientras está la página "Leyenda e invención", el juego deberá mostrar el título "LEYENDA E INVENCIÓN" #ffd27a tamaño 9 y las 10 líneas de `INFO[1]` literalmente, en #e8dcc0 tamaño 8 cada 13 px, y "Enter o Esc: volver" (táctil: "Toca para volver").
- **Fuente:** `drawInfo()` L3309–L3313, `INFO[1]` L3267 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título
  Cuando elijo "Leyenda e invención"
  Entonces leo "De la tradición shuar: Iwia mató a los padres de Etsa" y "Inventado: pesadilla, regiones, Jaguar, enemigos,"
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales; separa leyenda e invento.

### REQ-FLU-007 · Volver de las páginas de información
- **EARS:** Mientras está una página de información, cuando el jugador pulsa Enter, Esc, Espacio o hace clic, el juego deberá volver al título con seleccionada la opción de esa página ("Controles" o "Leyenda e invención").
- **Fuente:** `update()` L3589 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en "Leyenda e invención"
  Cuando pulso Esc
  Entonces vuelvo al título con "▸ Leyenda e invención"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-008 · Punto de guardado por etapa
- **EARS:** Cuando empieza una etapa, el juego deberá guardar una copia completa del progreso de la partida; y cuando el jugador reintenta o reinicia, restaurar esa copia y empezar la misma etapa otra vez.
- **Fuente:** `goStage()` L624, `restartStage()` L631 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entré a la 4.1 con 3 chontaduros y gané 2 más
  Cuando caigo y reintento
  Entonces vuelvo al inicio de la 4.1 con 3 chontaduros
  ```
- **Verificación:** Automática.
- **Fidelidad:** "Se guarda tu progreso al empezar la siguiente etapa" (campamento).

### REQ-FLU-009 · Inicio limpio de etapa
- **EARS:** Cuando empieza una etapa, el juego deberá cerrar cualquier capa y diálogo, vaciar la cola de códices y el aviso, conservar las subidas de nivel pendientes (momento en que se ofrecen: Pendiente, ver PEND-11) y, si la etapa no es cinemática ni tutorial, pasar a la cola los códices guardados del tutorial.
- **Fuente:** `startStage()` L625–L630; decisión de Luis 2026-12-06 (OBS-15) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que quedó una subida de nivel pendiente al completar la 4.1
  Cuando empieza la etapa siguiente
  Entonces la subida de nivel no se pierde: el juego me ofrece su elección de mejora (momento exacto Pendiente) y puedo elegir una mejora
  ```
- **Verificación:** Automática.
- **Fidelidad:** la Page borra las subidas pendientes (`pendLv = 0`) al empezar una etapa; del 1 al 4.1 la elección se abre antes, pero el juego final no debe perder ninguna (P-FLU-04). Pendiente PEND-11: cuándo se ofrece.

### REQ-FLU-010 · Líneas de las cinemáticas
- **EARS:** Mientras corre una cinemática, el juego deberá mostrar sus tomas y líneas en el orden de las tablas de esta parte (La verdad termina en la toma 4, sin cartel final), con el hablante, el texto literal, el fondo y los personajes indicados.
- **Fuente:** `CINE` L178–L194; decisión de Luis 2026-12-06 (OBS-01) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que empiezo con "Jugar"
  Cuando avanzo la Pesadilla
  Entonces leo las 16 líneas de la tabla en orden y luego "Pasaron muchos años..."
  Dado que llego a la última línea de La verdad ("Recibiste el amuleto de Yápankam.")
  Cuando la completo y avanzo
  Entonces empieza la 4.1 sin ningún cartel antes del cartel "AMAZONÍA BAJA" de entrada
  ```
- **Verificación:** Automática (secuencia) + Manual (escena).
- **Fidelidad:** textos literales; la Page todavía tiene el cartel final de La verdad, que se quita (OBS-01).

### REQ-FLU-011 · Avanzar en las cinemáticas
- **EARS:** Mientras una línea de cinemática se escribe a 45 caracteres/s (×3 con Shift), cuando el jugador pulsa Enter, Espacio, E o hace clic, el juego deberá completarla si está incompleta o pasar a la siguiente si está completa, sin avanzar solo.
- **Fuente:** `updCine()` L3421, L3445–L3450 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una línea de la cinemática ya está completa
  Cuando espero 10 s sin tocar nada
  Entonces la línea sigue en pantalla
  ```
- **Verificación:** Automática.
- **Fidelidad:** decisión de diseño: el jugador controla el ritmo.

### REQ-FLU-012 · Retroceder en las cinemáticas
- **EARS:** Mientras corre una cinemática, cuando el jugador pulsa Retroceso, el juego deberá mostrar completa la línea anterior; si está en la primera línea de una toma y la toma anterior tiene líneas y no es cartel, ir a la última línea de esa toma; y sonar un tono cuadrado de 330 Hz de 0,04 s.
- **Fuente:** `updCine()` L3423–L3426 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la primera línea de la toma 2 de la Pesadilla
  Cuando pulso Retroceso
  Entonces veo completa "Etsa era apenas un niño. Vivía con Iwia, el gigante que lo crio desde pequeño."
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-013 · Saltar una cinemática
- **EARS:** Mientras corre una cinemática, cuando el jugador pulsa Tab (o Saltar), el juego deberá terminarla y pasar a la etapa siguiente; si es La verdad y Etsa no tiene el amuleto, dárselo con 3 llamadas.
- **Fuente:** `updCine()` L3416, `endCine()` L692–L697 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la toma 1 de La verdad
  Cuando pulso Tab
  Entonces empieza la 4.1 y tengo el amuleto con 3 llamadas
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-014 · Carteles
- **EARS:** Mientras la toma es un cartel, el juego deberá dibujar fondo negro, el texto #f4ead8 tamaño 14 centrado en y 78 y una línea de puntos #b5201c en y 100 de x 100 a 220, con opacidad min(t, duración − t); y pasar a la toma siguiente cuando se cumple la duración o, después de 0,6 s, al pulsar confirmar o clic.
- **Fuente:** `drawCine()` L3369, `updCine()` L3419 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que aparece "Pasaron muchos años..."
  Cuando no toco nada
  Entonces se ve, se desvanece y a los 3,5 s empieza el tutorial
  ```
- **Verificación:** Automática + Manual.
- **Fidelidad:** con la decisión OBS-01 el único cartel del 1 al 4.1 es "Pasaron muchos años...".

### REQ-FLU-015 · Entrada de cada toma
- **EARS:** Cuando empieza una toma, el juego deberá cubrirla con negro que se desvanece linealmente en 0,4 s.
- **Fuente:** `drawCine()` L3412 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que paso a la toma siguiente
  Cuando miro los primeros 0,4 s
  Entonces la escena aparece desde negro
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-FLU-016 · Canto de Yápankam al hablar
- **EARS:** Cuando empieza una línea de Yápankam en una cinemática, el juego deberá sonar el canto de la paloma.
- **Fuente:** `updCine()` L3422 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego a "Al fin llegaste, Etsa. Soy Yápankam."
  Cuando empieza a escribirse
  Entonces suena el canto de la paloma
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-FLU-017 · Caja de diálogo de cinemática
- **EARS:** Mientras corre una cinemática con una línea, el juego deberá dibujar una sola caja (x 4, ancho 312, pegada abajo a 4 px) con el nombre del hablante en su color arriba a la izquierda, el texto #f4ead8 tamaño 8 cada 9 px, y si el hablante no es el Narrador, su retrato de 40 × 40 a la derecha dentro de la caja separado por una línea #8a5a2a.
- **Fuente:** `dlgBoxCine()` L3177–L3202 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Iwia dice "Etsa, tengo hambre."
  Cuando miro la caja
  Entonces veo "Iwia" en rojo anaranjado y su retrato a la derecha
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-FLU-018 · Ayudas en cinemáticas
- **EARS:** Mientras corre una cinemática, el juego deberá mostrar "Tab: saltar" arriba a la derecha (solo con teclado); mientras la línea se escribe, "Shift »  Retroceso ◂  Tab saltar" (táctil: "Saltar: omitir") abajo en la caja; y con la línea completa, "Enter ▸" (táctil: "Toca ▸") en #ffd27a parpadeando 2,5 veces por s.
- **Fuente:** `drawCine()` L3411, `dlgBoxCine()` L3203–L3205 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una línea de la Pesadilla se está escribiendo
  Cuando miro la pantalla
  Entonces veo "Tab: saltar" arriba y "Shift »  Retroceso ◂  Tab saltar" en la caja
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** —

### REQ-FLU-019 · Etiquetas ANTES y AHORA
- **EARS:** Mientras una toma tiene etiqueta, el juego deberá dibujarla arriba a la izquierda en un marco en (6, 6) de alto 15, en #ffd27a tamaño 9.
- **Fuente:** `drawCine()` L3389 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego a la toma 1 de La verdad
  Cuando miro arriba a la izquierda
  Entonces leo "ANTES"
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-FLU-020 · Escenario y personajes de las cinemáticas
- **EARS:** Mientras corre la Pesadilla o La verdad, el juego deberá dibujar los fondos con el escenario de cinemática (árboles, matas y casas en sitios fijos, suelo en y 126), Iwia con el sprite de 16 px a 2×, la paloma grande con destellos, el haz de luz centrado en la paloma, y Etsa a 2× solo en la Pesadilla; en la toma 3 de la Pesadilla, hacer avanzar a Etsa 7 px/s con los cuadros de caminar 1–4 a 7 por s.
- **Fuente:** `drawCine()` L3370–L3388, `sceneryCine()` L3334–L3365, `jeaInCine()` L3323–L3333, `doveBig()` L418–L425, `drawIwia16()` L1608, `IW16_ST` L1593, `IW16_FR` L1599, `IP` L1623, `portraitIwia16()` L1616 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la toma 3 de la Pesadilla
  Cuando espero 2 s
  Entonces Etsa avanzó unos 14 px caminando por la selva
  ```
- **Verificación:** Manual (comparación lado a lado con la Page).
- **Fidelidad:** escenas idénticas a la Page.

### REQ-FLU-021 · Animación del amuleto
- **EARS:** Mientras se muestra la línea "Lleva este amuleto…", el juego deberá hacer brillar el amuleto en el cuello de la paloma 0,4 s y luego llevarlo en 1,6 s por un arco cuadrático suavizado (punto de control 42 px sobre el más alto de los extremos) hasta el pecho de Etsa, con una estela de hasta 18 puntos #ffe28a/#fff6c8 que se apagan a 1,8 por s; al llegar, dar el amuleto y 3 llamadas, un destello #fff6c8 de 0,4 s en el pecho y los tonos 784, 1046 y 1318 Hz.
- **Fuente:** `updCine()` L3429–L3444, `amuFinish()` L659–L671, `amuArcPt()` L686–L691, `drawAmulet()`/`drawPendant()` L330–L358, `drawCine()` L3391–L3410 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego a "Lleva este amuleto. Cuando de verdad me necesites, llámame y vendré."
  Cuando espero 2 s
  Entonces el amuleto vuela de la paloma a Etsa y destella en su pecho
  ```
- **Verificación:** Automática (estado) + Manual (animación).
- **Fidelidad:** —

### REQ-FLU-022 · Confirmar durante el vuelo del amuleto
- **EARS:** Mientras el amuleto está en vuelo, cuando el jugador confirma, el juego deberá terminar la animación (dar el amuleto con sus efectos) y pasar a la línea siguiente.
- **Fuente:** `updCine()` L3447 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que el amuleto está a medio vuelo
  Cuando pulso Enter
  Entonces Etsa ya tiene el amuleto y leo "Recibiste el amuleto de Yápankam."
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-023 · Retroceder alrededor del amuleto
- **EARS:** Mientras corre La verdad, cuando el jugador retrocede, el juego deberá dejar el amuleto entregado si la línea mostrada es posterior a la del amuleto, repetir el vuelo si vuelve a la línea del amuleto sin haberlo entregado, y no mostrar vuelo en líneas anteriores.
- **Fuente:** `syncAmuCine()` L672–L676 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que ya recibí el amuleto
  Cuando retrocedo a "Lleva este amuleto…"
  Entonces el amuleto no vuelve a volar y sigo teniéndolo
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-FLU-024 · Collar de la paloma
- **EARS:** Mientras se dibuja a la paloma, el juego deberá mostrar su collar (píxeles #e8c860, #b08830, #a8e0f0 y #6eb4d2) solo si Etsa aún no tiene el amuleto; en La verdad, quitarlo cuando el amuleto sale del cuello (0,4 s después de empezar la línea del amuleto) y no mostrarlo en las líneas posteriores.
- **Fuente:** `doveCollarVis()` L405–L412, `doveFrm()` L413–L416, `DPAL`/`DPALB` L54, L403 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la toma 0 de La verdad
  Cuando miro a la paloma
  Entonces lleva un collar dorado y celeste
  Y después de que el amuleto vuela a Etsa ya no lo lleva
  ```
- **Verificación:** Automática (estado) + Manual.
- **Fidelidad:** último cambio publicado de la Page (collar).

### REQ-FLU-025 · Título del build de release
- **EARS:** El juego deberá mostrar en el build de release el título con las opciones "Jugar", "Controles" y "Leyenda e invención", sin la opción "Elegir sección (para el equipo)" ni la lista de etapas.
- **Fuente:** decisión de Luis 2026-12-06 (PEND-03); `drawTitle()` L3248–L3258 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado el build de release
  Cuando aparece el título
  Entonces veo "Jugar", "Controles" y "Leyenda e invención"
  Y no existe "Elegir sección (para el equipo)", ni con el teclado ni con el mouse ni en táctil
  ```
- **Verificación:** Automática.
- **Fidelidad:** la Page tiene 4 opciones; la posición del marco y de las opciones con 3 opciones es Pendiente PEND-06.

## Propiedades e invariantes

- **P-FLU-01 (causalidad):** la 4.1 solo empieza después del tutorial y de La verdad (salvo con "Elegir sección" en el build de depuración).
- **P-FLU-02 (seguridad):** reintentar una etapa nunca conserva lo ganado dentro de ese intento.
- **P-FLU-03 (acotación):** en una cinemática nunca se muestra más de una línea a la vez.
- **P-FLU-04 (seguridad):** ninguna subida de nivel pendiente se pierde al cambiar de etapa: si hay n subidas pendientes al cambiar de etapa, el jugador recibe después exactamente n elecciones de mejora.
- **P-FLU-05 (seguridad):** en el build de release no existe "Elegir sección" ni forma de empezar una etapa distinta de la primera (salvo con el progreso normal).

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Título: "ETSA" | tamaño 30, y 16, #ffd27a | — | L3252 | Vigente |
| Título: opciones | marco (78, 76, 164 × 62); cada 13 px desde y 82 | px | L3254–L3255 | Vigente |
| Elegir sección: filas | cada 11 px desde y 20 | px | L3262 | Vigente |
| Progreso simulado c1/tut | Nv 1, 100/100, 2 chontaduros | — | L608–L612 | Vigente |
| Progreso simulado c3 | Nv 2, 104/104, 3 chontaduros, 1 revivida, Nanki y Tantar vistos | — | L608–L615 | Vigente |
| Progreso simulado 4.1 | como c3 + amuleto, 3 llamadas | — | L618 | Vigente |
| Escritura | 45 caracteres/s; Shift ×3 | — | L3421, L3427 | Vigente |
| Cartel "Pasaron muchos años..." | 3,5 | s | L185 | Vigente |
| Cartel "AMAZONÍA BAJA" (cinemática 3) | eliminado | — | L193; decisión OBS-01 | Pendiente de reflejar en el prototipo |
| Gris de las etapas posteriores a la 4.1 en "Elegir sección" | Pendiente (PEND-05) | color/opacidad | decisión PEND-03 | Pendiente de reflejar en el prototipo |
| Posición del marco y opciones del título en release (3 opciones) | Pendiente (PEND-06) | px | decisión PEND-03 | Pendiente de reflejar en el prototipo |
| Confirmar en cartel tras | 0,6 | s | L3419 | Vigente |
| Entrada de toma | 0,4 s desde negro | s | L3412 | Vigente |
| Etsa caminando (toma 3) | 7 px/s; cuadros 1–4 a 7 por s | — | L3379 | Vigente |
| Amuleto: brillo / vuelo | 0,4 s / 1,6 s | s | L3431–L3439 | Vigente |
| Amuleto: punto de control | 42 px sobre el extremo más alto | px | L688 | Vigente |
| Amuleto: estela | 18 puntos; se apagan 1,8 por s | — | L3437, L3443 | Vigente |
| Amuleto: destello y tonos | 0,4 s; 784, 1046, 1318 Hz | — | L666–L669 | Vigente |
| Tono de retroceso | 330 Hz cuadrada 0,04 s | — | L3425 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Ritmo | Cinemáticas 1 y 3 | Se leen a mi ritmo y se pueden saltar | Se sienten largas o avanzan solas |
| Feel | Entrega del amuleto | El vuelo y el destello se sienten como un regalo | Pasa desapercibido |
| Legibilidad | Textos de las cinemáticas | Cada línea cabe y se lee completa | Líneas cortadas |
| Legibilidad | Título y menús | Se entiende qué hace cada opción | Opciones confusas |

## Checklist de fidelidad al prototipo

- [ ] Mismas tomas, fondos, personajes y líneas en el mismo orden (salvo el cartel final de La verdad, que se quita).
- [ ] Mismos carteles y duraciones.
- [ ] Misma animación del amuleto.
- [ ] Mismo título (en depuración con "Elegir sección"; en release sin ella) y páginas de información.
- [ ] En "Elegir sección" las etapas posteriores a la 4.1 salen en gris y no se pueden elegir.
- [ ] La verdad termina en la toma 4, sin cartel final.
- [ ] Mismo orden de etapas y punto de guardado.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-FLU-001 | `drawTitle()` L3248–L3258, `scenery()` L1561–L1576 | Gherkin REQ-FLU-001 | — | Ambas |
| REQ-FLU-002 | `update()` L3576–L3580 | Gherkin REQ-FLU-002 | — | Automática |
| REQ-FLU-003 | `drawSelect()` L3259–L3264, `update()` L3582–L3588; decisión de Luis 2026-12-06 (PEND-03) | Gherkin REQ-FLU-003 | — | Ambas |
| REQ-FLU-004 | `preset()` L608–L621 | Gherkin REQ-FLU-004 | P-FLU-01 | Automática |
| REQ-FLU-005 | `drawInfo()` L3304–L3313, `helpRows()` L3273, `INFO[0]` L3266, `INFOT` L212 | Gherkin REQ-FLU-005 | — | Ambas |
| REQ-FLU-006 | `drawInfo()` L3309–L3313, `INFO[1]` L3267 | Gherkin REQ-FLU-006 | — | Automática |
| REQ-FLU-007 | `update()` L3589 | Gherkin REQ-FLU-007 | — | Automática |
| REQ-FLU-008 | `goStage()` L624, `restartStage()` L631 | Gherkin REQ-FLU-008 | P-FLU-02 | Automática |
| REQ-FLU-009 | `startStage()` L625–L630; decisión de Luis 2026-12-06 (OBS-15) | Gherkin REQ-FLU-009 | P-FLU-04 | Automática |
| REQ-FLU-010 | `CINE` L178–L194; decisión de Luis 2026-12-06 (OBS-01) | Gherkin REQ-FLU-010 | — | Ambas |
| REQ-FLU-011 | `updCine()` L3421, L3445–L3450 | Gherkin REQ-FLU-011 | — | Automática |
| REQ-FLU-012 | `updCine()` L3423–L3426 | Gherkin REQ-FLU-012 | — | Automática |
| REQ-FLU-013 | `updCine()` L3416, `endCine()` L692–L697 | Gherkin REQ-FLU-013 | — | Automática |
| REQ-FLU-014 | `drawCine()` L3369, `updCine()` L3419 | Gherkin REQ-FLU-014 | — | Ambas |
| REQ-FLU-015 | `drawCine()` L3412 | Gherkin REQ-FLU-015 | — | Manual |
| REQ-FLU-016 | `updCine()` L3422 | Gherkin REQ-FLU-016 | — | Manual |
| REQ-FLU-017 | `dlgBoxCine()` L3177–L3202 | Gherkin REQ-FLU-017 | — | Manual |
| REQ-FLU-018 | `drawCine()` L3411, `dlgBoxCine()` L3203–L3205 | Gherkin REQ-FLU-018 | — | Ambas |
| REQ-FLU-019 | `drawCine()` L3389 | Gherkin REQ-FLU-019 | — | Manual |
| REQ-FLU-020 | `drawCine()` L3370–L3388, `sceneryCine()` L3334–L3365, `jeaInCine()` L3323–L3333, `doveBig()` L418–L425, `drawIwia16()` L1608, `IW16_ST` L1593, `IW16_FR` L1599, `IP` L1623, `portraitIwia16()` L1616 | Gherkin REQ-FLU-020 | — | Manual |
| REQ-FLU-021 | `updCine()` L3429–L3444, `amuFinish()` L659–L671, `amuArcPt()` L686–L691, `drawAmulet()`/`drawPendant()` L330–L358, `drawCine()` L3391–L3410 | Gherkin REQ-FLU-021 | — | Ambas |
| REQ-FLU-022 | `updCine()` L3447 | Gherkin REQ-FLU-022 | — | Automática |
| REQ-FLU-023 | `syncAmuCine()` L672–L676 | Gherkin REQ-FLU-023 | — | Automática |
| REQ-FLU-024 | `doveCollarVis()` L405–L412, `doveFrm()` L413–L416, `DPAL`/`DPALB` L54, L403 | Gherkin REQ-FLU-024 | — | Ambas |
| REQ-FLU-025 | decisión de Luis 2026-12-06 (PEND-03); `drawTitle()` L3248–L3258 | Gherkin REQ-FLU-025 | P-FLU-05 | Automática |

## Certificación del desarrollador

Definición de terminado de la parte FLU: los 25 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 5 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 25 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
