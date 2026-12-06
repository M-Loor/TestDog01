## Qué se especifica

- **Parte:** CTL · Controles (teclado, mouse y táctil)
- **Alcance:** entradas de teclado, mouse y táctil en la vista desde arriba, en diálogos y en cinemáticas, de las etapas 1 a 4.1.
- **Fuera de alcance:** dash (llega con el ermitaño en 4.2), Salto y Soplo del Sol (pelea final), controles de la escena lateral.
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `updTop()` L1229–L1275, `updDlg()` L3226–L3245, `onKD()`…`onBlur()` L3821–L3833, `touchUI()`/`drawTouch()` L3615–L3771.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

## Requisitos

### REQ-CTL-001 · Moverse con WASD o flechas
- **EARS:** Mientras está la vista desde arriba sin capa abierta, cuando el jugador mantiene W/A/S/D o las flechas, el juego deberá mover a Etsa en esa dirección con el vector normalizado (la diagonal no es más rápida).
- **Fuente:** `updTop()` L1231–L1234 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa está quieta en terreno libre de la 4.1
  Cuando mantengo D y W a la vez durante 1 s
  Entonces Etsa recorre 72 px en diagonal (no 102 px)
  ```
- **Verificación:** Automática.
- **Fidelidad:** misma velocidad en diagonal que en recta.

### REQ-CTL-002 · Apuntar con el mouse
- **EARS:** Mientras el mouse se movió y el indicador de uso de mouse es > 0, el juego deberá orientar a Etsa y sus ataques hacia el cursor y dibujar en el cursor una cruz de 4 trazos #fff6c8.
- **Fuente:** `onPM()` L3826 (`mUsed = 3`), `updTop()` L1234–L1235, `hud()` L3154 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 con teclado y mouse
  Cuando muevo el mouse a la derecha de Etsa y disparo
  Entonces el dardo sale hacia el cursor
  Y veo una cruz pequeña clara en el cursor
  ```
- **Verificación:** Ambas.
- **Fidelidad:** misma cruz de puntería que en la Page.

### REQ-CTL-003 · Vuelta de la puntería a la dirección de Etsa
- **EARS:** Mientras el jugador no mueve el mouse durante el tiempo de reposo del mouse (valor Pendiente, ver PEND-09), esté Etsa quieta o en movimiento, el juego deberá volver a apuntar en la dirección en la que mira Etsa.
- **Fuente:** `updTop()` L1234, `onPM()` L3826; decisión de Luis 2026-12-06 (OBS-05) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que moví el mouse una vez, ya no lo toco y no hay enemigos cerca
  Cuando pasa el tiempo de reposo del mouse (valor Pendiente) con Etsa quieta mirando a la derecha
  Entonces el siguiente disparo sale hacia la derecha
  Y al volver a mover el mouse, los disparos vuelven a ir hacia el cursor
  ```
- **Verificación:** Automática (una vez definido el tiempo).
- **Fidelidad:** Pendiente PEND-09: el tiempo de reposo y si, al volver, el juego usa solo la dirección de Etsa o la puntería automática de REQ-CTL-004 (enemigo cercano y, si no hay, la dirección de Etsa). La Page hoy baja el indicador solo mientras Etsa se mueve.

### REQ-CTL-004 · Puntería automática
- **EARS:** Mientras no se usa el mouse, cuando Etsa ataca, el juego deberá apuntar al enemigo vivo más cercano a menos de 150 px; si no hay, al ojo de piedra sin activar a menos de 140 px; y si no hay, en la dirección a la que mira Etsa.
- **Fuente:** `aimDir()` L1084–L1091 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que juego en táctil y hay una sombra a 100 px a la izquierda
  Cuando toco Atacar
  Entonces el dardo sale hacia la sombra
  ```
- **Verificación:** Automática.
- **Fidelidad:** en táctil "apunta solo", como dice el tutorial táctil; ver PEND-09 sobre cómo se combina con el reposo del mouse (REQ-CTL-003).

### REQ-CTL-005 · Atacar
- **EARS:** Mientras está la vista desde arriba, cuando el jugador mantiene clic izquierdo o J, el juego deberá atacar con el arma activa cada vez que la espera del arma llegue a 0, salvo si Etsa está soplando o con el Tantar levantado.
- **Fuente:** `updTop()` L1275, `attack()` L1092 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo la cerbatana con 8 dardos
  Cuando mantengo J durante 1 s
  Entonces Etsa dispara 4 dardos (uno cada 0,26 s)
  ```
- **Verificación:** Automática.
- **Fidelidad:** cadencia de disparo idéntica.

### REQ-CTL-006 · Cambiar de arma
- **EARS:** Cuando el jugador pulsa Q o gira la rueda del mouse en una escena jugable, el juego deberá alternar entre cerbatana y Nanki y sonar un tono cuadrado de 0,06 s (400 Hz al pasar al Nanki, 800 Hz al volver a la cerbatana).
- **Fuente:** `updTop()` L1245, `onWh()` L3828 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo la cerbatana
  Cuando pulso Q
  Entonces el icono del HUD cambia al Nanki y suena un tono grave corto
  ```
- **Verificación:** Automática.
- **Fidelidad:** mismo icono y tono.

### REQ-CTL-007 · Levantar el Tantar
- **EARS:** Mientras el jugador mantiene clic derecho, F o K, el juego deberá levantar el Tantar si la resistencia es > 4 y Etsa no está en dash.
- **Fuente:** `updTop()` L1239 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo resistencia 100
  Cuando mantengo F
  Entonces aparece el escudo delante de Etsa y camina a la mitad de velocidad
  ```
- **Verificación:** Automática.
- **Fidelidad:** escudo marrón con franjas roja y negra delante de Etsa.

### REQ-CTL-008 · Interactuar y soplar con E
- **EARS:** Mientras está la vista desde arriba, cuando el jugador pulsa E cerca de un personaje u objeto, el juego deberá interactuar con él; y mientras mantiene E sobre una pluma, soplarla.
- **Fuente:** `updTop()` L1252–L1263 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa está a menos de 14 px de una pluma
  Cuando mantengo E 1,2 s
  Entonces el ave revive
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 07 y 06 para el detalle.

### REQ-CTL-009 · Comer con R
- **EARS:** Cuando el jugador pulsa R en la vista desde arriba, el juego deberá intentar comer un chontaduro.
- **Fuente:** `updTop()` L1246, `eat()` L1114 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 1 chontaduro y vida 50/100
  Cuando pulso R
  Entonces la vida sube a 80/100
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 06.

### REQ-CTL-010 · Recargar con C solo en 4.1
- **EARS:** Mientras la etapa es la 4.1, cuando el jugador pulsa C, el juego deberá recargar la cerbatana; e ignorar C en cualquier otra etapa.
- **Fuente:** `manRel()` L588, `updTop()` L1247, `update()` L3595 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el tutorial
  Cuando pulso C
  Entonces no pasa nada
  Dado que estoy en la 4.1 con 3 de 8 dardos
  Cuando pulso C
  Entonces tengo 8 de 8
  ```
- **Verificación:** Automática.
- **Fidelidad:** "C: recargar" solo existe en la 4.1.

### REQ-CTL-011 · Llamar a Yápankam con V
- **EARS:** Cuando el jugador pulsa V en la vista desde arriba, el juego deberá intentar llamar a Yápankam.
- **Fuente:** `updTop()` L1250, `callDove()` L1128 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 con el amuleto y 3 llamadas
  Cuando pulso V
  Entonces Yápankam aparece y me quedan 2 llamadas
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 07.

### REQ-CTL-012 · Dash bloqueado antes del ermitaño
- **EARS:** Mientras Etsa no tiene al ermitaño y la etapa no es el tutorial, cuando el jugador pulsa Espacio o Shift, el juego deberá mostrar "Aún no tienes dash: te lo dará el ermitaño (nivel 4.2)" durante 2,2 s, como máximo una vez cada 2,5 s.
- **Fuente:** `updTop()` L1243 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando pulso Espacio dos veces en 1 s
  Entonces el aviso aparece una sola vez
  Y Etsa no hace dash
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal de la Page.

### REQ-CTL-013 · Pausa
- **EARS:** Mientras está la vista desde arriba sin capa abierta, cuando el jugador pulsa P o Esc o hace clic en el botón "Menú" del HUD, el juego deberá abrir la pausa con la primera opción seleccionada.
- **Fuente:** `update()` L3598–L3599, `hud()` L3108 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy jugando
  Cuando hago clic en "Menú"
  Entonces se abre "PAUSA" con "Seguir" resaltado
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 09 para el contenido de la pausa.

### REQ-CTL-014 · Teclas de diálogo y cinemática
- **EARS:** Mientras hay un diálogo o una cinemática, el juego deberá: completar la línea o avanzar con Enter, Espacio, E o clic; volver a la línea anterior con Retroceso; saltar con Tab; y leer 3 veces más rápido mientras se mantiene Shift.
- **Fuente:** `updDlg()` L3226–L3245, `updCine()` L3414–L3451, `confirmP()` L532 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una línea de diálogo se está escribiendo
  Cuando pulso Enter
  Entonces la línea se completa
  Cuando pulso Enter otra vez
  Entonces pasa a la siguiente línea
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 10 para el detalle de Tab y Retroceso.

### REQ-CTL-015 · Guarda tras cerrar un diálogo
- **EARS:** Cuando se cierra un diálogo o termina una cinemática, el juego deberá ignorar durante 0,25 s las pulsaciones de Espacio, Shift, Enter, E, W, flecha arriba y los clics, y no permitir atacar en ese lapso.
- **Fuente:** `close()` L3244, `endCine()` L693, `update()` L3603 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que cierro el último diálogo con Enter
  Cuando sigo pulsando Enter y clic durante 0,2 s
  Entonces Etsa no ataca ni interactúa
  ```
- **Verificación:** Automática.
- **Fidelidad:** evita disparos accidentales como en la Page.

### REQ-CTL-016 · Pulsaciones sin autorrepetición
- **EARS:** El juego deberá contar como "pulsación" solo el primer evento de una tecla, ignorando la autorrepetición del teclado.
- **Fuente:** `onKD()` L3822 (`if (!e.repeat) hit[e.code] = true`) · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que mantengo Q pulsada 2 s
  Cuando reviso el arma
  Entonces cambió una sola vez
  ```
- **Verificación:** Automática.
- **Fidelidad:** sin cambios repetidos.

### REQ-CTL-017 · Activar el modo táctil
- **EARS:** El juego deberá activar los controles táctiles si el puntero principal es grueso, si hay puntos táctiles sin puntero fino, o con el primer toque en pantalla; y no mostrarlos en escritorio con mouse.
- **Fuente:** `touchOn` L527, `tPress()` L3702 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado un computador con mouse
  Cuando abro el juego
  Entonces no hay botones táctiles
  Dado un celular
  Cuando toco la pantalla
  Entonces aparecen el joystick y los botones
  ```
- **Verificación:** Manual.
- **Fidelidad:** controles táctiles solo en celular o tableta.

### REQ-CTL-018 · Joystick flotante
- **EARS:** Mientras se juega en táctil, cuando el jugador toca la zona izquierda (x < max(45 % del ancho, borde derecho del joystick + 8 px)), el juego deberá crear ahí la base del joystick; la perilla se desplaza como máximo el radio del joystick, la base se arrastra si el dedo se aleja más y el movimiento solo cuenta si la inclinación supera 0,22 del radio.
- **Fuente:** `tPress()` L3707, `tMove()` L3710–L3715, `updTop()` L1233 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que juego en táctil
  Cuando toco la mitad izquierda y arrastro el dedo 10 % del radio
  Entonces Etsa no se mueve
  Cuando lo arrastro 100 % del radio
  Entonces Etsa camina a velocidad completa en esa dirección
  ```
- **Verificación:** Manual.
- **Fidelidad:** joystick con aro y perilla roja #b5201c borde #ffd21a; en reposo dice "Mover".

### REQ-CTL-019 · Botones táctiles de la vista desde arriba
- **EARS:** Mientras se juega en táctil la vista desde arriba, el juego deberá mostrar estos botones: "Pausa" (arriba a la izquierda), "Atacar" (12 % más grande), "Tantar", "Soplar / Hablar", "Arma", "Paloma" solo con el amuleto, "Chonta / duro", "Recargar" solo en la 4.1 y "Saltar / tutorial" solo en el tutorial, en una o dos columnas a la derecha desde abajo hacia arriba en ese orden.
- **Fuente:** `touchUI()` L3658–L3697 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que juego la 4.1 en táctil con el amuleto
  Cuando miro los botones
  Entonces veo Pausa, Atacar, Tantar, Soplar Hablar, Arma, Paloma, Chontaduro y Recargar
  Y no veo Dash ni Saltar tutorial
  ```
- **Verificación:** Manual + Automática (lista de ids).
- **Fidelidad:** misma lista, orden y etiquetas en dos líneas que la Page.

### REQ-CTL-020 · Tamaño mínimo de botón táctil
- **EARS:** El juego deberá dibujar cada botón táctil con radio ≥ 22 px CSS (diámetro mínimo 44 px) y aceptar el toque hasta 1,2 veces su radio.
- **Fuente:** `TMIN = 44` L3631, `touchUI()` L3684, `tPress()` L3706 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado un celular pequeño de 640 × 320 px CSS
  Cuando mido los botones
  Entonces ninguno tiene diámetro menor a 44 px CSS
  ```
- **Verificación:** Automática.
- **Fidelidad:** área táctil cómoda como en la Page.

### REQ-CTL-021 · Aspecto de los botones táctiles
- **EARS:** El juego deberá dibujar cada botón como un círculo #100a08 al 50 % (o #b5201c al 85 % mientras se presiona), con borde #8a5a2a de 2 px (o #ffd21a de 3 px si está resaltado), una corona de rombos alternos #b5201c/#ffd21a y la etiqueta en #f4ead8 ajustada al círculo.
- **Fuente:** `drawTouch()` L3735–L3741, L3766–L3770 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que presiono "Atacar"
  Cuando miro el botón
  Entonces se pone rojo mientras lo mantengo
  ```
- **Verificación:** Manual.
- **Fidelidad:** idéntico a la Page.

### REQ-CTL-022 · Botón Saltar en diálogos y cinemáticas
- **EARS:** Mientras hay una cinemática o un diálogo abierto en táctil, el juego deberá mostrar un botón "Saltar" que equivale a Tab.
- **Fuente:** `touchUI()` L3651–L3654 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que veo la cinemática Pesadilla en un celular
  Cuando toco "Saltar"
  Entonces la cinemática termina y empieza el tutorial
  ```
- **Verificación:** Manual.
- **Fidelidad:** botón arriba a la derecha del área de juego.

### REQ-CTL-023 · Toque normal como clic
- **EARS:** Mientras no se toca un botón ni el joystick, el juego deberá tratar el toque como un clic en la posición tocada (menús, diálogos, campamento).
- **Fuente:** `tPress()` L3708 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título en un celular
  Cuando toco "Jugar"
  Entonces empieza la cinemática Pesadilla
  ```
- **Verificación:** Manual.
- **Fidelidad:** mismo comportamiento.

### REQ-CTL-024 · Resaltado del botón del que se habla
- **EARS:** Mientras se juega en táctil, el juego deberá resaltar con un aro pulsante amarillo y una flecha el botón del paso actual del tutorial; fuera del tutorial, el botón indicado por el último aviso durante su duración, "Soplar / Hablar" cuando hay algo con qué interactuar cerca, y "Recargar" mientras el aviso de recarga está fijo.
- **Fuente:** `drawTouch()` L3756–L3765, `hl()` L581, `sayB()` L582, `drawTop()` L3027, `updTop()` L1249 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 3 del tutorial en táctil
  Cuando miro los botones
  Entonces "Arma" tiene un aro amarillo pulsante y una flecha que lo señala
  ```
- **Verificación:** Manual.
- **Fidelidad:** aro rgba(255,230,90) de 3 px y flecha #ffd21a con borde #100a08.

### REQ-CTL-025 · Textos según el modo de control
- **EARS:** Mientras el modo táctil está activo, el juego deberá mostrar la variante táctil de cada texto que tiene dos variantes (por ejemplo "Toca ▸" en vez de "Enter ▸"); en otro caso, la variante de teclado.
- **Fuente:** `T()` L579 y todos sus usos · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado un texto con variante de teclado "E: hablar" y táctil "Toca Hablar"
  Cuando juego en celular
  Entonces leo "Toca Hablar"
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver tabla de textos en 09.

## Propiedades e invariantes

- **P-CTL-01 (acotación):** la magnitud del vector de movimiento de entrada es siempre ≤ 1.
- **P-CTL-02 (seguridad):** fuera de la 4.1 la tecla C y el botón Recargar no existen ni tienen efecto.
- **P-CTL-03 (seguridad):** durante los 0,25 s posteriores a cerrar un diálogo no se produce ningún ataque.
- **P-CTL-04 (causalidad):** el botón "Paloma" solo aparece después de recibir el amuleto.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Moverse | W A S D o flechas | tecla | L1232 | Vigente |
| Apuntar | mouse | — | L1235 | Vigente |
| Atacar | clic izquierdo o J (mantener) | tecla | L1275 | Vigente |
| Cambiar arma | Q o rueda | tecla | L1245 | Vigente |
| Tantar | clic derecho, F o K (mantener) | tecla | L1239 | Vigente |
| Interactuar / soplar | E (pulsar / mantener) | tecla | L1254–L1258 | Vigente |
| Comer chontaduro | R | tecla | L1246 | Vigente |
| Recargar (solo 4.1) | C | tecla | L1247 | Vigente |
| Llamar a Yápankam | V | tecla | L1250 | Vigente |
| Dash (bloqueado hasta 4.2) | Espacio, Shift izq., Shift der. | tecla | L1243 | Vigente |
| Pausa | P o Esc; clic en "Menú" | tecla | L3598 | Vigente |
| Silencio | M | tecla | L3575 | Vigente |
| Diálogo: avanzar | Enter, Espacio, E, clic | tecla | `confirmP()` L532 | Vigente |
| Diálogo: anterior / saltar / rápido | Retroceso / Tab / Shift (×3) | tecla | L3226–L3231 | Vigente |
| Tiempo de reposo del mouse | Pendiente (PEND-09; la Page usa 3 → 0 a 0,5/s, solo mientras Etsa se mueve) | s | L1234, L3826; decisión OBS-05 | Pendiente de reflejar en el prototipo |
| Alcance puntería automática | 150 (enemigo), 140 (ojo de piedra) | px | L1086–L1089 | Vigente |
| Guarda tras diálogo | 0,25 | s | L3244, L3603 | Vigente |
| Zona muerta del joystick | 0,22 | fracción del radio | L1233 | Vigente |
| Radio del joystick | max(22, min(52, ancho izq.·0,46, alto·0,46)) | px CSS | L3695 | Vigente |
| Perilla | max(8, radio·0,42) | px CSS | L3752 | Vigente |
| Radio mínimo de botón | 22 (TMIN/2) | px CSS | L3631 | Vigente |
| Radio máximo de botón | 36 (Atacar ×1,12) | px CSS | L3684, L3690 | Vigente |
| Área de toque | 1,2 × radio | — | L3706 | Vigente |
| Mapeo táctil | Atacar=J, Tantar=F, Soplar/Hablar=E, Arma=Q, Paloma=V, Chontaduro=R, Recargar=C, Pausa=P, Saltar=Tab | — | L3660–L3676 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Respuesta del movimiento y del disparo | Etsa responde sin retraso perceptible | Se siente pesada o con retraso |
| Ritmo | Cambiar de arma en combate | Se cambia y ataca en < 0,5 s | Torpe o se cambia dos veces |
| Dificultad | Puntería automática en táctil | Acierta al enemigo más cercano en 9 de 10 disparos | Dispara a la nada a menudo |
| Legibilidad | Etiquetas de botones táctiles | Se leen en un celular de 6" | Etiquetas cortadas o ilegibles |

## Checklist de fidelidad al prototipo

- [ ] Mapa de teclas idéntico a la tabla.
- [ ] Cruz de puntería idéntica.
- [ ] Mensaje de dash bloqueado literal.
- [ ] Joystick y botones con los mismos colores y orden.
- [ ] Botón Recargar solo en 4.1 y Saltar tutorial solo en el tutorial.
- [ ] Resaltado de botón idéntico.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-CTL-001 | `updTop()` L1231–L1234 | Gherkin REQ-CTL-001 | P-CTL-01 | Automática |
| REQ-CTL-002 | `onPM()` L3826 (`mUsed = 3`), `updTop()` L1234–L1235, `hud()` L3154 | Gherkin REQ-CTL-002 | — | Ambas |
| REQ-CTL-003 | `updTop()` L1234, `onPM()` L3826; decisión de Luis 2026-12-06 (OBS-05) | Gherkin REQ-CTL-003 | — | Automática |
| REQ-CTL-004 | `aimDir()` L1084–L1091 | Gherkin REQ-CTL-004 | — | Automática |
| REQ-CTL-005 | `updTop()` L1275, `attack()` L1092 | Gherkin REQ-CTL-005 | — | Automática |
| REQ-CTL-006 | `updTop()` L1245, `onWh()` L3828 | Gherkin REQ-CTL-006 | — | Automática |
| REQ-CTL-007 | `updTop()` L1239 | Gherkin REQ-CTL-007 | — | Automática |
| REQ-CTL-008 | `updTop()` L1252–L1263 | Gherkin REQ-CTL-008 | — | Automática |
| REQ-CTL-009 | `updTop()` L1246, `eat()` L1114 | Gherkin REQ-CTL-009 | — | Automática |
| REQ-CTL-010 | `manRel()` L588, `updTop()` L1247, `update()` L3595 | Gherkin REQ-CTL-010 | P-CTL-02 | Automática |
| REQ-CTL-011 | `updTop()` L1250, `callDove()` L1128 | Gherkin REQ-CTL-011 | — | Automática |
| REQ-CTL-012 | `updTop()` L1243 | Gherkin REQ-CTL-012 | — | Automática |
| REQ-CTL-013 | `update()` L3598–L3599, `hud()` L3108 | Gherkin REQ-CTL-013 | — | Automática |
| REQ-CTL-014 | `updDlg()` L3226–L3245, `updCine()` L3414–L3451, `confirmP()` L532 | Gherkin REQ-CTL-014 | — | Automática |
| REQ-CTL-015 | `close()` L3244, `endCine()` L693, `update()` L3603 | Gherkin REQ-CTL-015 | P-CTL-03 | Automática |
| REQ-CTL-016 | `onKD()` L3822 (`if (!e.repeat) hit[e.code] = true`) | Gherkin REQ-CTL-016 | — | Automática |
| REQ-CTL-017 | `touchOn` L527, `tPress()` L3702 | Gherkin REQ-CTL-017 | — | Manual |
| REQ-CTL-018 | `tPress()` L3707, `tMove()` L3710–L3715, `updTop()` L1233 | Gherkin REQ-CTL-018 | — | Manual |
| REQ-CTL-019 | `touchUI()` L3658–L3697 | Gherkin REQ-CTL-019 | P-CTL-04 | Ambas |
| REQ-CTL-020 | `TMIN = 44` L3631, `touchUI()` L3684, `tPress()` L3706 | Gherkin REQ-CTL-020 | — | Automática |
| REQ-CTL-021 | `drawTouch()` L3735–L3741, L3766–L3770 | Gherkin REQ-CTL-021 | — | Manual |
| REQ-CTL-022 | `touchUI()` L3651–L3654 | Gherkin REQ-CTL-022 | — | Manual |
| REQ-CTL-023 | `tPress()` L3708 | Gherkin REQ-CTL-023 | — | Manual |
| REQ-CTL-024 | `drawTouch()` L3756–L3765, `hl()` L581, `sayB()` L582, `drawTop()` L3027, `updTop()` L1249 | Gherkin REQ-CTL-024 | — | Manual |
| REQ-CTL-025 | `T()` L579 y todos sus usos | Gherkin REQ-CTL-025 | — | Automática |

## Certificación del desarrollador

Definición de terminado de la parte CTL: los 25 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 4 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. Los requisitos táctiles se certifican en esta entrega en un celular táctil real, y el resto en escritorio y web (decisión de Luis 2026-12-06, PEND-04).

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 25 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
