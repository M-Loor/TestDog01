## Qué se especifica

- **Parte:** JUG · Jugador (Etsa)
- **Alcance:** estado inicial, movimiento, colisión, orientación, animación, daño, invulnerabilidad, derrota, reintento, resistencia, curación y reloj de partida, en las etapas 1 a 4.1.
- **Fuera de alcance:** dash, salto y física lateral (pelea con Iwia); dones de aves que solo actúan desde 4.2.
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `newRun()` L513, `updTop()` L1229–L1275, `hurtP()` L1074, `drawPlayerTop()` L2647–L2661.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

## Requisitos

### REQ-JUG-001 · Valores iniciales de una partida nueva
- **EARS:** Cuando el jugador elige "Jugar", el juego deberá iniciar la partida con nivel 1, 0 EXP, vida 100/100, 0 chontaduros, 8 dardos máximos, 8 % de golpe crítico, multiplicador de daño 1, sin aves, sin amuleto y 0 llamadas a Yápankam.
- **Fuente:** `newRun()` L513, `update()` L3579 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el título
  Cuando elijo "Jugar" y llego al tutorial
  Entonces el HUD muestra 100/100, 8 dardos y "Nv 1"
  ```
- **Verificación:** Automática.
- **Fidelidad:** HUD inicial idéntico.

### REQ-JUG-002 · Velocidad base
- **EARS:** Mientras Etsa camina sin modificadores, el juego deberá moverla a 72 px/s.
- **Fuente:** `updTop()` L1266 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa está en terreno libre sin aves
  Cuando camino 2 s en línea recta
  Entonces recorre 144 px ± 2 px
  ```
- **Verificación:** Automática.
- **Fidelidad:** misma velocidad que la Page.

### REQ-JUG-003 · Velocidad con el Tantar
- **EARS:** Mientras el Tantar está levantado, el juego deberá multiplicar la velocidad de Etsa por 0,5.
- **Fuente:** `updTop()` L1266 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que mantengo F
  Cuando camino 2 s
  Entonces Etsa recorre 72 px ± 2 px
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-JUG-004 · Sin moverse al soplar
- **EARS:** Mientras Etsa sopla una pluma, el juego deberá mantener su velocidad en 0 aunque el jugador pulse dirección.
- **Fuente:** `updTop()` L1267 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que mantengo E sobre una pluma
  Cuando además pulso D
  Entonces Etsa no se mueve
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-JUG-005 · Colisión con el mapa
- **EARS:** El juego deberá impedir que el cuadrado de 4 px de radio alrededor de los pies de Etsa entre en casillas sólidas (árbol, roca, palmera, espinas, ojo de piedra) o fuera del mapa, resolviendo cada eje por separado para que Etsa se deslice por las paredes.
- **Fuente:** `solidT` L700, `boxHit()` L703, `moveC()` L704, `updTop()` L1271 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa camina en diagonal contra un muro horizontal
  Cuando mantengo la diagonal
  Entonces Etsa se desliza a lo largo del muro sin atravesarlo
  ```
- **Verificación:** Automática.
- **Fidelidad:** mismas casillas sólidas: tipos 3, 4, 6, 14, 15 y 17.

### REQ-JUG-006 · Orientación
- **EARS:** Mientras no se usa el mouse, cuando el jugador se mueve, el juego deberá orientar a Etsa en la dirección del movimiento y mantener la última orientación al detenerse.
- **Fuente:** `updTop()` L1235–L1236 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que camino hacia la izquierda y suelto la tecla
  Cuando miro a Etsa
  Entonces sigue mirando a la izquierda
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-JUG-007 · Animación de Etsa
- **EARS:** Mientras está la vista desde arriba, el juego deberá usar el cuadro de perfil (volteado si mira a la izquierda) cuando |dir x| ≥ 0,8·|dir y| y el de frente en otro caso; caminando, los cuadros 1–4 (perfil) o 5–8 (frente) a 8 cuadros por segundo; quieta, el cuadro 0 (perfil) o 5 (frente) con un vaivén de 1 px a 2 Hz.
- **Fuente:** `etsaFrame()` L2642–L2646, `drawPlayerTop()` L2651–L2653 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa camina hacia abajo
  Cuando grabo 1 s
  Entonces se ven los cuadros 5, 6, 7, 8 repetidos 2 veces
  ```
- **Verificación:** Ambas.
- **Fidelidad:** misma animación que la Page.

### REQ-JUG-008 · Dibujo del arma en mano
- **EARS:** Mientras Etsa lleva la cerbatana y usa un cuadro de frente, el juego deberá dibujar la cerbatana como una línea #563822 de 14 px desde 18 px sobre los pies en la dirección de puntería; mientras lleva el Nanki, dibujar la lanza (asta #7a4a24 de 18 px, punta #d8d0c0, plumas #e8262b y #2a74e8) girada hacia la puntería y adelantada 8 px durante el golpe.
- **Fuente:** `drawPlayerTop()` L2654–L2656 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que cambio al Nanki
  Cuando miro a Etsa
  Entonces la lanza con plumas roja y azul apunta hacia donde ataco
  ```
- **Verificación:** Manual.
- **Fidelidad:** idéntico a la Page.

### REQ-JUG-009 · Collar del amuleto
- **EARS:** Mientras Etsa tiene el amuleto, el juego deberá dibujar sobre ella el collar con el colgante dorado según su orientación (perfil, frente o espalda).
- **Fuente:** `drawWornCollar()` L381–L387, `drawEtsaCollar()` L359–L380, `etsaAmuLocal()` L323–L329 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 con el amuleto
  Cuando Etsa mira de frente
  Entonces se ve el cordón en V y el colgante dorado en el pecho
  ```
- **Verificación:** Manual.
- **Fidelidad:** collar publicado en la última versión de la Page.

### REQ-JUG-010 · Recibir daño
- **EARS:** Cuando Etsa recibe daño d sin protección, el juego deberá restar d a la vida, darle 0,7 s de invulnerabilidad, fijar temblor 4, un destello rojo de pantalla de 0,25 s, mostrar "-d" en #ff5a4a, sonar un tono de sierra de 150 Hz de 0,18 s y cortar el soplido.
- **Fuente:** `hurtP()` L1074–L1083, `drawTop()` L3018 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 100 de vida en la 4.1
  Cuando una sombra me toca
  Entonces la vida baja a 90 y veo "-10" rojo sobre Etsa
  Y durante 0,7 s otro toque no me quita vida
  ```
- **Verificación:** Automática (vida, invulnerabilidad) + Manual (efectos).
- **Fidelidad:** —

### REQ-JUG-011 · Invulnerabilidad
- **EARS:** Mientras Etsa es invulnerable o está en dash, el juego deberá ignorar todo daño.
- **Fuente:** `hurtP()` L1075 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que acabo de recibir daño
  Cuando otro enemigo me toca 0,3 s después
  Entonces mi vida no cambia
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-JUG-012 · Sin daño en el tutorial
- **EARS:** Mientras la etapa es el tutorial, cuando algo daña a Etsa, el juego deberá no restar vida, darle 0,7 s de invulnerabilidad, mostrar "¡Cuidado!" en #ffd21a y sonar un tono cuadrado de 220 Hz de 0,08 s.
- **Fuente:** `hurtP()` L1076 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el paso 4 del tutorial
  Cuando una espina me alcanza
  Entonces veo "¡Cuidado!" y mi vida no baja
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-JUG-013 · Derrota
- **EARS:** Cuando la vida de Etsa llega a 0 o menos, el juego deberá fijarla en 0, abrir la pantalla "ETSA CAYÓ" y sonar un tono de sierra de 110 Hz de 1 s que baja 60 Hz.
- **Fuente:** `hurtP()` L1081, `drawOverlays()` L3525–L3526 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 5 de vida
  Cuando una sombra me quita 10
  Entonces el HUD muestra 0/100 y aparece "ETSA CAYÓ"
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 09 para la pantalla.

### REQ-JUG-014 · Reintento desde el inicio de la etapa
- **EARS:** Cuando el jugador reintenta tras caer o elige "Reiniciar" en la pausa, el juego deberá restaurar el estado de la partida guardado al empezar la etapa actual y volver a empezar esa etapa.
- **Fuente:** `goStage()` L624, `restartStage()` L631, `updOverlay()` L3540, L3555 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entré a la 4.1 con 0 chontaduros y recogí 2
  Cuando caigo y pulso Enter
  Entonces la 4.1 empieza de nuevo y tengo 0 chontaduros
  ```
- **Verificación:** Automática.
- **Fidelidad:** "reintentar desde el inicio de esta etapa".

### REQ-JUG-015 · Resistencia del Tantar
- **EARS:** Mientras el Tantar está levantado, el juego deberá restar 10/s de resistencia (dividido por el valor de escudo); con el Tantar bajado, sumar 28/s hasta 100; y bajar el Tantar si la resistencia es ≤ 4.
- **Fuente:** `updTop()` L1239–L1241 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo resistencia 100
  Cuando mantengo F 5 s
  Entonces la resistencia es 50
  Cuando suelto F 2 s
  Entonces la resistencia es 100
  ```
- **Verificación:** Automática.
- **Fidelidad:** ranura "F" del HUD se oscurece en proporción.

### REQ-JUG-016 · Curación
- **EARS:** Cuando Etsa se cura n puntos, el juego deberá sumar min(n, vida máxima − vida), mostrar "+n" en #7cff7a si sumó algo y lanzar 10 partículas verdes.
- **Fuente:** `heal()` L1113 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 95/100
  Cuando me curo 30
  Entonces quedo en 100/100 y veo "+5"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-JUG-017 · Sombra bajo Etsa
- **EARS:** El juego deberá dibujar bajo los pies de Etsa una elipse negra al 35 % de 6 × 2 px.
- **Fuente:** `drawPlayerTop()` L2649 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Etsa está en el mapa
  Cuando miro sus pies
  Entonces hay una sombra ovalada
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-JUG-018 · Tiempo de partida
- **EARS:** Mientras está la vista desde arriba sin capa abierta, una cinemática o el campamento, el juego deberá sumar el tiempo real al reloj de la partida; en el título, menús, pausa, códice, subida de nivel, diálogo o derrota no sumarlo.
- **Fuente:** `updTop()` L1230, `updCine()` L3415, `updCamp()` L3472, `update()` L3597 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que el reloj marca 1:00 en la 4.1
  Cuando abro la pausa 30 s y la cierro
  Entonces el reloj sigue en 1:00
  ```
- **Verificación:** Automática.
- **Fidelidad:** reloj arriba a la derecha con formato m:ss.

## Propiedades e invariantes

- **P-JUG-01 (acotación):** 0 ≤ vida ≤ vida máxima en todo momento.
- **P-JUG-02 (seguridad):** los pies de Etsa nunca están dentro de una casilla sólida.
- **P-JUG-03 (seguridad):** entre dos pérdidas de vida por daño pasan al menos 0,7 s (salvo la caída al río, que fuerza el daño).
- **P-JUG-04 (seguridad):** en el tutorial la vida nunca baja por daño.
- **P-JUG-05 (causalidad):** tras reintentar, el estado de la partida es igual al guardado al entrar a la etapa.
- **P-JUG-06 (acotación):** 0 ≤ resistencia ≤ 100.
- **P-JUG-07 (acotación):** el reloj de partida nunca disminuye.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Vida inicial / máxima | 100 / 100 | puntos | L513 | Vigente |
| Nivel inicial / EXP | 1 / 0 | — | L513 | Vigente |
| Dardos máximos iniciales | 8 | dardos | L513 | Vigente |
| Crítico base | 0,08 | prob. | L513 | Vigente |
| Velocidad base | 72 | px/s | L1266 | Vigente |
| Multiplicador con Tantar | 0,5 | × | L1266 | Vigente |
| Radio de colisión | 4 | px | L1271 | Vigente |
| Casillas sólidas | 3 árbol, 4 roca, 6 palmera, 14 espinas, 15 ojo de piedra, 17 cortina | tipo | L700 | Vigente |
| Invulnerabilidad tras daño | 0,7 | s | L1079 | Vigente |
| Temblor por daño | 4 | px | L1079 | Vigente |
| Destello rojo de pantalla | 0,25 s; opacidad = 0,5·restante | s | L1079, L3018 | Vigente |
| Resistencia máx. / gasto / recarga | 100 / 10 por s ÷ escudo / 28 por s | puntos | L1241 | Vigente |
| Umbral para levantar el Tantar | > 4 | puntos | L1239 | Vigente |
| Animación caminar | 8 | cuadros/s | L2644 | Vigente |
| Vaivén quieta | 1 px a 2 Hz | — | L2652 | Vigente |
| Umbral de perfil | |x| ≥ 0,8·|y| | — | L2643 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Caminar y girar | Etsa se siente ágil y precisa | Se siente resbalosa o rígida |
| Ritmo | Recuperar resistencia | Tras bloquear se puede volver a bloquear pronto | El Tantar queda inútil mucho rato |
| Dificultad | Daño recibido en la 4.1 | Un principiante pierde menos de la mitad de la vida por intento | Pierde toda la vida antes de la primera pluma |
| Legibilidad | Saber cuándo se recibe daño | El jugador nota cada golpe por el destello y el número | No nota que le pegan |

## Checklist de fidelidad al prototipo

- [ ] Velocidad, colisión y deslizamiento idénticos.
- [ ] Cuadros y ritmo de animación idénticos.
- [ ] Arma en mano y collar idénticos.
- [ ] Destello, parpadeo y "-d" idénticos.
- [ ] "¡Cuidado!" en el tutorial.
- [ ] "ETSA CAYÓ" y reintento desde el inicio de la etapa.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-JUG-001 | `newRun()` L513, `update()` L3579 | Gherkin REQ-JUG-001 | P-JUG-01 | Automática |
| REQ-JUG-002 | `updTop()` L1266 | Gherkin REQ-JUG-002 | — | Automática |
| REQ-JUG-003 | `updTop()` L1266 | Gherkin REQ-JUG-003 | — | Automática |
| REQ-JUG-004 | `updTop()` L1267 | Gherkin REQ-JUG-004 | — | Automática |
| REQ-JUG-005 | `solidT` L700, `boxHit()` L703, `moveC()` L704, `updTop()` L1271 | Gherkin REQ-JUG-005 | P-JUG-02 | Automática |
| REQ-JUG-006 | `updTop()` L1235–L1236 | Gherkin REQ-JUG-006 | — | Automática |
| REQ-JUG-007 | `etsaFrame()` L2642–L2646, `drawPlayerTop()` L2651–L2653 | Gherkin REQ-JUG-007 | — | Ambas |
| REQ-JUG-008 | `drawPlayerTop()` L2654–L2656 | Gherkin REQ-JUG-008 | — | Manual |
| REQ-JUG-009 | `drawWornCollar()` L381–L387, `drawEtsaCollar()` L359–L380, `etsaAmuLocal()` L323–L329 | Gherkin REQ-JUG-009 | — | Manual |
| REQ-JUG-010 | `hurtP()` L1074–L1083, `drawTop()` L3018 | Gherkin REQ-JUG-010 | P-JUG-03 | Ambas |
| REQ-JUG-011 | `hurtP()` L1075 | Gherkin REQ-JUG-011 | P-JUG-03 | Automática |
| REQ-JUG-012 | `hurtP()` L1076 | Gherkin REQ-JUG-012 | P-JUG-04 | Automática |
| REQ-JUG-013 | `hurtP()` L1081, `drawOverlays()` L3525–L3526 | Gherkin REQ-JUG-013 | — | Automática |
| REQ-JUG-014 | `goStage()` L624, `restartStage()` L631, `updOverlay()` L3540, L3555 | Gherkin REQ-JUG-014 | P-JUG-05 | Automática |
| REQ-JUG-015 | `updTop()` L1239–L1241 | Gherkin REQ-JUG-015 | P-JUG-06 | Automática |
| REQ-JUG-016 | `heal()` L1113 | Gherkin REQ-JUG-016 | P-JUG-01 | Automática |
| REQ-JUG-017 | `drawPlayerTop()` L2649 | Gherkin REQ-JUG-017 | — | Manual |
| REQ-JUG-018 | `updTop()` L1230, `updCine()` L3415, `updCamp()` L3472, `update()` L3597 | Gherkin REQ-JUG-018 | P-JUG-07 | Automática |

## Certificación del desarrollador

Definición de terminado de la parte JUG: los 18 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 7 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 18 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
