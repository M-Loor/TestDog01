## Qué se especifica

- **Parte:** TUT · Tutorial: tras la paloma
- **Alcance:** mapa, 7 pasos, textos, tiempos, objetos de práctica, paloma guía, sin daño, saltar y fin del tutorial.
- **Fuera de alcance:** cinemáticas (ver 10), controles en sí (ver 03), resaltado de botones táctiles (ver 03).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `TUT`/`TUTT`/`TUTB` L202–L205, `LCF.tut` L86, `genMap()` L705–L735, `TUT_MIN`/`TUT_MAX` L1184, `tutClear()`/`tutGo()`/`tutDone()`/`tutAh()`/`tutSkip()`/`updTut()` L1185–L1227, `loadLevel()` L1023, `hud()` L3140.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Pasos del tutorial (textos literales de `TUT` L202 y `TUTT` L204; tiempos `TUT_MIN`/`TUT_MAX` L1184; botón resaltado `TUTB` L205)
| Paso | Texto teclado | Texto táctil | Se completa cuando | Mín. (s) | Máx. (s) | Botón táctil resaltado |
|---|---|---|---|---|---|---|
| 1 | Muévete con WASD o las flechas. Camina un poco para continuar. | Muévete con el joystick (abajo a la izquierda). Camina un poco para continuar. | Etsa recorrió > 50 px | 6 | 13 | joystick |
| 2 | Apunta con el ratón y dispara a la sombra: clic izquierdo o J. | Toca Atacar para disparar a la sombra: apunta sola. | no quedan enemigos vivos | 6 | 14 | Atacar |
| 3 | Pulsa Q (o la rueda del ratón) para el Nanki y golpea a la sombra con J. | Toca Arma para cambiar al Nanki y golpea a la sombra con Atacar. | se cambió al Nanki y no quedan enemigos vivos | 6,5 | 15 | Arma |
| 4 | Mantén clic derecho o F (Tantar) y bloquea una espina. | Mantén Tantar y bloquea una espina. | se bloqueó ≥ 1 espina | 6,5 | 14 | Tantar |
| 5 | Párate sobre la pluma y mantén E para soplarla y revivir al ave. | Párate sobre la pluma y mantén Soplar para revivir al ave. | la pluma está revivida | 6 | 14 | Soplar |
| 6 | Chontaduro: cómelo con R para curarte, o guárdalo para cambiarlo por mejoras en los campamentos de los siguientes niveles. (texto en la Page; el texto nuevo es Pendiente, PEND-10) | Chontaduro: recógelo en la palma. Toca Chontaduro para curarte, o guárdalo para el campamento. (texto en la Page; el texto nuevo es Pendiente, PEND-10) | el jugador come un chontaduro con R (táctil: botón Chontaduro); recogerlo ya no basta (decisión de Luis 2026-12-06, OBS-07; la Page lo completa al recogerlo) | 6 | 13 | joystick |
| 7 | Acércate a la paloma y pulsa E para hablar. | Acércate a la paloma y toca Hablar. | se habla con la paloma (o se llega al máximo) | 7 | 16 | Hablar |

Origen: el tutorial completo es invento del juego (L3267: "Tantar, Nanki, dardos, chonta y tzantza: texto del equipo"). La paloma que guía es Yápankam (leyenda) antes de presentarse.

## Requisitos

### REQ-TUT-001 · Mapa del tutorial
- **EARS:** Cuando empieza el tutorial, el juego deberá crear un mapa de 26 × 11 casillas con semilla 3: borde sólido de 2 casillas, interior de pasto con flores, sin grupos de árboles ni palmeras, un sendero recto en la fila 6 de la casilla 3 a la 22 con 1 casilla despejada a cada lado, y Etsa en la casilla (3, 6).
- **Fuente:** `genMap()` L705–L735, `LCF.tut` L86 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que empiezo el tutorial
  Cuando miro el mapa
  Entonces es un claro con un sendero recto hacia la derecha y Etsa a la izquierda
  ```
- **Verificación:** Automática (casillas) + Manual.
- **Fidelidad:** mapa idéntico casilla por casilla a la Page (REQ-TEC-021).

### REQ-TUT-002 · Inicio del tutorial
- **EARS:** Cuando empieza el tutorial, el juego deberá poner el paso 1 con la cerbatana, colocar a la paloma pequeña 60 px a la derecha y 20 px arriba de Etsa y mostrar "Sigue a la paloma blanca" 2 s.
- **Fuente:** `loadLevel()` L1023 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que termina la cinemática 1
  Cuando empieza el tutorial
  Entonces leo "Sigue a la paloma blanca" y veo la paloma cerca de Etsa
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-003 · Panel del paso
- **EARS:** Mientras el tutorial tiene un paso activo, el juego deberá mostrar arriba un marco azul #2a74e8 (x 38, ancho 242) con el texto del paso en #fff6c8 cortado a 226 px (248 en táctil) o "¡Bien! Siguiente paso..." si está en espera, la línea "Paso {n}/7  ·  Tab: saltar tutorial" (táctil: "Paso {n}/7  ·  Botón: Saltar tutorial") en #9ad0ff y una barra #5ae8d0 de 1 px que se acorta según 1 − tiempo del paso / máximo del paso.
- **Fuente:** `hud()` L3140 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 2 con teclado
  Cuando miro arriba
  Entonces leo "Apunta con el ratón y dispara a la sombra: clic izquierdo o J." y "Paso 2/7  ·  Tab: saltar tutorial"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** dos espacios a cada lado del punto medio, como en la Page.

### REQ-TUT-004 · Avance de pasos
- **EARS:** Mientras el tutorial está en un paso, el juego deberá completarlo cuando el tiempo del paso es ≥ su mínimo y se cumple su condición, o cuando el tiempo supera su máximo aunque no se cumpla.
- **Fuente:** `updTut()` L1213–L1223, `TUT_MIN`/`TUT_MAX` L1184 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 1 y caminé 60 px a los 2 s
  Cuando llega a 6 s
  Entonces el paso se completa
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-005 · Paso completado
- **EARS:** Cuando se completa un paso, el juego deberá mostrar sobre Etsa "¡Bien hecho!" #7cff7a si el tiempo del paso ≤ su máximo o "¡Sigamos!" #9ad0ff si no, sonar 660 y 990 Hz, lanzar 8 partículas #fff6c8 y esperar 1,8 s antes de preparar el paso siguiente.
- **Fuente:** `tutDone()` L1207, `updTut()` L1212 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que completo el paso 1 a los 7 s
  Cuando se completa
  Entonces leo "¡Bien hecho!" y 1,8 s después aparece la sombra del paso 2
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-006 · Paso 2: sombra de práctica
- **EARS:** Cuando empieza el paso 2, el juego deberá crear una sombra quieta de 4 de vida 70 px adelante de Etsa (o 70 px atrás si adelante pasa de la casilla 23).
- **Fuente:** `tutGo()` L1188–L1189, `tutAh()` L1208 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que empieza el paso 2
  Cuando disparo 1 dardo a la sombra
  Entonces muere
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-007 · Paso 3: cambiar al Nanki
- **EARS:** Cuando empieza el paso 3, el juego deberá crear una sombra quieta de 4 de vida 50 px adelante; y mientras dura el paso, si la sombra muere sin haber cambiado al Nanki y ya pasó el mínimo, crear otra igual y mostrar "Primero cambia al Nanki" 1,5 s.
- **Fuente:** `tutGo()` L1190, `updTut()` L1218–L1219 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 3 con la cerbatana
  Cuando mato la sombra con un dardo después de 6,5 s
  Entonces aparece otra sombra y leo "Primero cambia al Nanki"
  ```
- **Verificación:** Automática.
- **Fidelidad:** si ya tenía el Nanki al empezar el paso, cuenta como cambiado.

### REQ-TUT-008 · Paso 4: espinero de práctica
- **EARS:** Cuando empieza el paso 4, el juego deberá crear un espinero de 999 de vida 70 px adelante con enfriamiento inicial 0,5 s, y ganar el códice del Tantar.
- **Fuente:** `tutGo()` L1191 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que empieza el paso 4
  Cuando espero 1 s
  Entonces el espinero me dispara una espina
  ```
- **Verificación:** Automática.
- **Fidelidad:** el espinero dispara cada 1,4 s en el tutorial (REQ-ENE-006).

### REQ-TUT-009 · Paso 5: pluma del perico
- **EARS:** Cuando empieza el paso 5, el juego deberá colocar una pluma de perico 36 px adelante de Etsa; y si el paso llega a su máximo sin revivirla, revivirla sola.
- **Fuente:** `tutGo()` L1192, `updTut()` L1221 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que empieza el paso 5
  Cuando mantengo E sobre la pluma 1,2 s
  Entonces leo "¡Un perico vuelve a volar!"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-010 · Paso 6: chontaduro
- **EARS:** Cuando empieza el paso 6, el juego deberá bajar la vida a min(vida, 70 % de la máxima redondeado), poner un chontaduro en el suelo 70 px adelante y una palmera de chonta decorativa (no cosechable) en la primera casilla de pasto libre junto a él (derecha, misma, izquierda, arriba o 2 abajo).
- **Fuente:** `tutGo()` L1193–L1204 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 100/100 al empezar el paso 6
  Cuando miro el HUD
  Entonces tengo 70/100 y hay un chontaduro adelante junto a una palmera
  ```
- **Verificación:** Automática.
- **Fidelidad:** cómo se completa el paso 6 está en REQ-TUT-016 y REQ-TUT-017.

### REQ-TUT-011 · Paso 7: hablar con la paloma
- **EARS:** Cuando empieza el paso 7, el juego deberá poner a la paloma grande en x = 352 px (casilla 22) a la altura de Etsa; y cuando el jugador habla con ella con E a menos de 26 px, o el paso llega a su máximo, completar el tutorial.
- **Fuente:** `tutGo()` L1205, `talkNpc()` L1181, `updTut()` L1223 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 7
  Cuando llego a la paloma y pulso E
  Entonces empieza la cinemática La verdad
  ```
- **Verificación:** Automática.
- **Fidelidad:** no hay diálogo con la paloma en el tutorial.

### REQ-TUT-012 · Paloma guía
- **EARS:** Mientras el paso es del 1 al 6, el juego deberá dibujar la paloma pequeña siguiendo un punto 50 px a la derecha y 22 px arriba de Etsa con suavizado 3 por segundo, oscilando 2 px; en el paso 7 dejar de dibujar la paloma pequeña y mover el punto guía (objetivo de la flecha) hacia la paloma grande.
- **Fuente:** `updTut()` L1224–L1226, `drawTop()` L2988 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que camino a la derecha en el paso 1
  Cuando miro a la paloma
  Entonces me sigue volando por delante
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-TUT-013 · Saltar el tutorial
- **EARS:** Mientras la etapa es el tutorial, cuando el jugador pulsa Tab (o el botón táctil Saltar), el juego deberá llenar la vida, quitar chontaduros del suelo y enemigos, marcar revividas las plumas, ganar los códices del Nanki y del Tantar, mostrar "Tutorial saltado" 1,5 s y completar el tutorial.
- **Fuente:** `updTop()` L1324, `tutSkip()` L1209 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 2
  Cuando pulso Tab
  Entonces empieza La verdad y en la 4.1 veo los códices del Nanki y del Tantar
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-014 · Fin del tutorial
- **EARS:** Cuando se completa el tutorial, el juego deberá marcar el códice del chontaduro como visto sin mostrarlo y pasar a la cinemática La verdad.
- **Fuente:** `completeStage()` L634, L643 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que recogí el chontaduro en el paso 6
  Cuando empieza la 4.1
  Entonces no aparece el códice "Chonta y chontaduro"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-015 · Sin chontaduros de enemigos en el tutorial
- **EARS:** Mientras la etapa es el tutorial, cuando muere un enemigo, el juego deberá no soltar chontaduro.
- **Fuente:** `killE()` L1065 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que mato las sombras de práctica
  Cuando miro el suelo
  Entonces no hay chontaduros
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-TUT-016 · Paso 6: comer el chontaduro
- **EARS:** Mientras el paso 6 está activo, cuando el jugador come un chontaduro con R (táctil: botón Chontaduro), el juego deberá completar el paso 6 y quitar del suelo los chontaduros que no se recogieron, sin que recoger el chontaduro del suelo complete el paso.
- **Fuente:** decisión de Luis 2026-12-06 (OBS-07); `updTut()` L1222, `eat()` L1114, `updTop()` L1320 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 6 con 70/100 y un chontaduro en el suelo
  Cuando solo lo recojo y no como
  Entonces el paso 6 sigue activo y mi vida sigue en 70/100
  Cuando, pasados los 6 s mínimos del paso, como un chontaduro con R
  Entonces recupero 30 de vida y quedo en 100/100, aparece "¡Bien hecho!" y 1,8 s después empieza el paso 7
  ```
- **Verificación:** Automática.
- **Fidelidad:** la Page completa el paso al recoger (`tutPicked`) y llena la vida sola. Con 70/100 al empezar, comer cura 30 (REQ-OBJ-006) y deja la vida llena, así que ya no hace falta llenarla aparte cuando se come. Texto del paso: PEND-10.

### REQ-TUT-017 · Paso 6: tiempo máximo sin comer
- **EARS:** Mientras el paso 6 está activo y el jugador no comió, cuando el tiempo del paso supera su máximo (13 s), el juego deberá completar el paso 6 y dejar la vida de Etsa en un valor Pendiente (ver PEND-10).
- **Fuente:** decisión de Luis 2026-12-06 (OBS-07); `updTut()` L1222–L1223 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 6 con 70/100 y no como
  Cuando pasan 13 s
  Entonces el paso 6 se completa y la vida queda en el valor que defina Luis (Pendiente)
  ```
- **Verificación:** Automática (una vez definido el valor).
- **Fidelidad:** la Page llena la vida al completar el paso, también cuando el tiempo se acaba. Pendiente PEND-10: si al acabarse el tiempo la vida se llena sola o se queda en 70, y si el paso 7 y la 4.1 empiezan con esa vida.

## Propiedades e invariantes

- **P-TUT-01 (acotación):** cada paso dura entre su mínimo y su máximo más un cuadro, más 1,8 s de espera; el tutorial completo dura como máximo 99 s + 6 × 1,8 s.
- **P-TUT-02 (seguridad):** en el tutorial la vida de Etsa nunca baja por golpes (regla REQ-JUG-012).
- **P-TUT-03 (causalidad):** el paso n+1 solo empieza después de completar el paso n.
- **P-TUT-04 (causalidad):** el paso 6 solo se completa al comer un chontaduro con R o al llegar a su tiempo máximo; recoger el chontaduro no lo completa.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Mapa | 26 × 11 casillas, semilla 3 | — | L86 | Vigente |
| Inicio Etsa | casilla (3, 6) | — | L716 | Vigente |
| Mínimos por paso | 6; 6; 6,5; 6,5; 6; 6; 7 | s | L1184 | Vigente |
| Máximos por paso | 13; 14; 15; 14; 14; 13; 16 | s | L1184 | Vigente |
| Espera entre pasos | 1,8 | s | L1207 | Vigente |
| Distancia para paso 1 | > 50 | px | L1216 | Vigente |
| Sombra de práctica | vida 4, velocidad 0, a 70 px (paso 2) y 50 px (paso 3) | — | L1189–L1190 | Vigente |
| Espinero de práctica | vida 999, enfriamiento inicial 0,5 s, a 70 px | — | L1191 | Vigente |
| Pluma del perico | a 36 px | px | L1192 | Vigente |
| Vida al empezar paso 6 | min(vida, round(70 % máx.)) | — | L1194 | Vigente |
| Curación al comer en el paso 6 | 30 (REQ-OBJ-006); deja la vida llena si empezó en 70/100 | puntos | L1114 | Vigente |
| Vida al acabarse el tiempo del paso 6 sin comer | Pendiente (PEND-10) | puntos | decisión OBS-07 | Pendiente de reflejar en el prototipo |
| Texto del paso 6 (teclado y táctil) | Pendiente (PEND-10) | texto | decisión OBS-07 | Pendiente de reflejar en el prototipo |
| Chontaduro paso 6 | a 70 px | px | L1195 | Vigente |
| Paloma grande paso 7 | x = 352 px | px | L1205 | Vigente |
| Paloma guía | objetivo (+50, −22) px; suavizado 3/s | — | L1225–L1226 | Vigente |
| Aviso inicial | "Sigue a la paloma blanca" 2 s | — | L1023 | Vigente |
| Panel | x 38, ancho 242, acento #2a74e8; ancho de texto 226 (táctil 248) | px | L3140 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Ritmo | Duración total del tutorial | Cerca de 1,5 min si juego normal | Mucho más largo o se siente apurado |
| Legibilidad | Texto de cada paso | Lo leo completo antes de que avance | Avanza antes de poder leer |
| Feel | "¡Bien hecho!" entre pasos | Se siente como logro | Pasa desapercibido |
| Dificultad | Todo el tutorial | Nadie se queda trabado | Algún paso confunde |

## Checklist de fidelidad al prototipo

- [ ] Mismos 7 pasos, textos y botones resaltados.
- [ ] Mismos mínimos, máximos y espera.
- [ ] Mismas posiciones de sombras, espinero, pluma, chontaduro y paloma.
- [ ] Mismo panel y barra de tiempo.
- [ ] Mismo comportamiento de Tab.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-TUT-001 | `genMap()` L705–L735, `LCF.tut` L86 | Gherkin REQ-TUT-001 | — | Ambas |
| REQ-TUT-002 | `loadLevel()` L1023 | Gherkin REQ-TUT-002 | — | Automática |
| REQ-TUT-003 | `hud()` L3140 | Gherkin REQ-TUT-003 | — | Ambas |
| REQ-TUT-004 | `updTut()` L1213–L1223, `TUT_MIN`/`TUT_MAX` L1184 | Gherkin REQ-TUT-004 | P-TUT-01 | Automática |
| REQ-TUT-005 | `tutDone()` L1207, `updTut()` L1212 | Gherkin REQ-TUT-005 | — | Automática |
| REQ-TUT-006 | `tutGo()` L1188–L1189, `tutAh()` L1208 | Gherkin REQ-TUT-006 | — | Automática |
| REQ-TUT-007 | `tutGo()` L1190, `updTut()` L1218–L1219 | Gherkin REQ-TUT-007 | — | Automática |
| REQ-TUT-008 | `tutGo()` L1191 | Gherkin REQ-TUT-008 | — | Automática |
| REQ-TUT-009 | `tutGo()` L1192, `updTut()` L1221 | Gherkin REQ-TUT-009 | — | Automática |
| REQ-TUT-010 | `tutGo()` L1193–L1204 | Gherkin REQ-TUT-010 | — | Automática |
| REQ-TUT-011 | `tutGo()` L1205, `talkNpc()` L1181, `updTut()` L1223 | Gherkin REQ-TUT-011 | — | Automática |
| REQ-TUT-012 | `updTut()` L1224–L1226, `drawTop()` L2988 | Gherkin REQ-TUT-012 | — | Manual |
| REQ-TUT-013 | `updTop()` L1324, `tutSkip()` L1209 | Gherkin REQ-TUT-013 | — | Automática |
| REQ-TUT-014 | `completeStage()` L634, L643 | Gherkin REQ-TUT-014 | — | Automática |
| REQ-TUT-015 | `killE()` L1065 | Gherkin REQ-TUT-015 | — | Automática |
| REQ-TUT-016 | decisión de Luis 2026-12-06 (OBS-07); `updTut()` L1222, `eat()` L1114, `updTop()` L1320 | Gherkin REQ-TUT-016 | P-TUT-04 | Automática |
| REQ-TUT-017 | decisión de Luis 2026-12-06 (OBS-07); `updTut()` L1222–L1223 | Gherkin REQ-TUT-017 | P-TUT-04 | Automática |

## Certificación del desarrollador

Definición de terminado de la parte TUT: los 17 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 4 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 17 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
