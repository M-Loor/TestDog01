## Qué se especifica

- **Parte:** ENE · Enemigos
- **Alcance:** tipos de enemigo de las etapas 1 a 4.1 (sombra, murciélago, espinero y monstruito), estadísticas, comportamiento, daño por contacto, aparición en la 4.1, muerte y dibujo.
- **Fuera de alcance:** guardián, Jaguar de Sombra, élites, región alta, mecánicas de 4.2 en adelante; la emboscada de la 4.1 (ver 12); el daño recibido por los enemigos (ver 05).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `mkEnt()` L981–L989, `freeSpot()` L990–L993, `loadLevel()` L1003–L1005, `killE()` L1058–L1067, `updTop()` L1323, `updEnt()` L1335–L1388, `drawEnt()` L2627–L2640, `LCF` L85–L94, `LZ` L96.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Enemigos de las etapas 1 a 4.1
Todos los enemigos son invento del juego (L3267: "Inventado: … enemigos, monstruitos"). En el tutorial y la 4.1 no hay región alta (`reg = 0`), así que no aplica el multiplicador ×1,45 de vida, ×1,15 de velocidad ni ×1,3 de daño; los enemigos élite solo existen en etapas 8 y 9 (fuera de alcance).

## Requisitos

### REQ-ENE-001 · Estadísticas base
- **EARS:** Cuando el juego crea un enemigo en las etapas 1 a 4.1, deberá darle la vida, la velocidad, el radio y la EXP de la tabla de valores según su tipo (sombra, murciélago, espinero o monstruito).
- **Fuente:** `mkEnt()` L981–L988, `killE()` L1061 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que aparece una sombra en la 4.1
  Cuando consulto su estado
  Entonces tiene 26 de vida, velocidad 30 px/s y radio 6
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-002 · Enemigos debilitados en el tutorial
- **EARS:** Mientras la etapa es el tutorial, cuando el juego crea un enemigo, deberá multiplicar su vida por 0,45 y su velocidad por 0,5.
- **Fuente:** `mkEnt()` L986–L988 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que el tutorial crea una sombra normal
  Cuando consulto su estado
  Entonces tiene 11,7 de vida y velocidad 15 px/s
  ```
- **Verificación:** Automática.
- **Fidelidad:** las sombras de práctica del tutorial fijan además vida 4 y velocidad 0 (ver 11).

### REQ-ENE-003 · Sombra
- **EARS:** Mientras una sombra no está aturdida y Etsa está a menos de 220 px, el juego deberá moverla en línea recta hacia Etsa a su velocidad.
- **Fuente:** `updEnt()` L1342 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una sombra está a 200 px de Etsa
  Cuando pasa 1 s
  Entonces se acercó 30 px hacia Etsa
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-004 · Murciélago: acercarse ondulando
- **EARS:** Mientras un murciélago está en reposo, no aturdido y Etsa está a menos de 200 px, el juego deberá moverlo hacia Etsa a su velocidad más una oscilación lateral de sin(t·4)·40 px/s.
- **Fuente:** `updEnt()` L1347 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que un murciélago está a 150 px
  Cuando lo observo
  Entonces se acerca en zigzag
  ```
- **Verificación:** Automática + Manual.
- **Fidelidad:** —

### REQ-ENE-005 · Murciélago: picada
- **EARS:** Mientras un murciélago en reposo está a menos de 90 px de Etsa y su enfriamiento llegó a 0, el juego deberá detenerlo 0,45 s con el cuerpo en #5a1a2a, luego lanzarlo 0,35 s a 150 px/s en la dirección fijada al empezar, y después darle un enfriamiento aleatorio entre 1,6 y 2,6 s.
- **Fuente:** `updEnt()` L1345–L1347, `drawEnt()` L2632 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que un murciélago está a 80 px y listo
  Cuando pasan 0,45 s
  Entonces se pone rojizo y se lanza en línea recta hacia donde estaba Etsa
  ```
- **Verificación:** Automática.
- **Fidelidad:** aviso rojizo antes de la picada.

### REQ-ENE-006 · Espinero: disparo
- **EARS:** Mientras un espinero no está aturdido, está a menos de 150 px de Etsa y su enfriamiento llegó a 0, el juego deberá cargar 0,6 s (ojos parpadeando #ffd21a/#ff4a2a), disparar 1 espina hacia Etsa a 90 px/s con daño 10 y vida 2,2 s, sonar un tono cuadrado de 500 Hz y darle un enfriamiento aleatorio entre 2 y 2,8 s (1,4 s en el tutorial).
- **Fuente:** `updEnt()` L1348–L1350, `drawEnt()` L2633 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy a 120 px de un espinero en la 4.1
  Cuando sus ojos parpadean
  Entonces 0,6 s después sale 1 espina hacia mí
  ```
- **Verificación:** Automática.
- **Fidelidad:** el espinero no se mueve ni retrocede al ser golpeado.

### REQ-ENE-007 · Monstruito: patrulla
- **EARS:** Mientras un monstruito no persigue, el juego deberá moverlo hacia un punto que recorre un infinito alrededor de su ancla (x = ancla + sin(tA)·26, y = ancla + sin(2·tA)·12, tA = t·(1,1 + fase·0,25)) con velocidad 3 × la distancia al punto.
- **Fuente:** `updEnt()` L1357–L1363 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy lejos de una pluma
  Cuando miro sus monstruitos
  Entonces dan vueltas en forma de 8 alrededor de la pluma
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-ENE-008 · Monstruito: persecución
- **EARS:** Mientras un monstruito no persigue y su enfriamiento llegó a 0, cuando Etsa está a menos de 56 px o sopla a menos de 130 px, el juego deberá perseguir a Etsa a 1,7 × su velocidad; y cuando Etsa se aleja a más de 120 px o el monstruito se aleja más de 150 px de su ancla, volver a patrullar con enfriamiento 1,5 s.
- **Fuente:** `updEnt()` L1361–L1362 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que soplo una pluma con un monstruito a 100 px
  Cuando empiezo a soplar
  Entonces el monstruito viene hacia mí
  ```
- **Verificación:** Automática.
- **Fidelidad:** soplar llama a los monstruitos.

### REQ-ENE-009 · Monstruitos de cada pluma
- **EARS:** Cuando empieza la 4.1, el juego deberá crear 2 monstruitos por pluma, cerca de ella (±20 px en x, ±14 px en y), con ancla k en (pluma.x + cos(k·2,4)·22, pluma.y + sin(k·2,4)·16), fase (k + índice de pluma) % 3 y tiempo inicial k·1,3.
- **Fuente:** `loadLevel()` L1004–L1005, `LZ` L96 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando cuento los monstruitos
  Entonces hay 4, 2 junto a cada pluma
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-010 · Movimiento por el mapa
- **EARS:** Mientras un enemigo se mueve, el juego deberá dejar volar a murciélagos y monstruitos sobre cualquier casilla (limitados a 20 px del borde del mapa) y hacer que sombras y espineros choquen con casillas sólidas y no entren al agua del río, con radio min(6, radio·0,7).
- **Fuente:** `updEnt()` L1384–L1385, `moveE()` L738 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una sombra me persigue y yo cruzo el río en un tronco
  Cuando llega a la orilla
  Entonces se queda en la orilla y un murciélago sí cruza
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-011 · Daño por contacto
- **EARS:** Mientras un enemigo que no es espinero está a menos de radio + 6 px de Etsa, no está aturdido y su espera de golpe llegó a 0, el juego deberá intentar dañar a Etsa con 10 (8 si es murciélago o monstruito), y fijar la espera de golpe en 0,9 s si el daño entró o en 0,4 s si no.
- **Fuente:** `updEnt()` L1387 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que una sombra me toca
  Cuando no bloqueo
  Entonces pierdo 10 de vida y la sombra no vuelve a dañarme antes de 0,9 s
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-012 · Aparición inicial en la 4.1
- **EARS:** Cuando empieza la 4.1, el juego deberá crear 3 enemigos elegidos al azar de [sombra, sombra, murciélago] en puntos libres a entre 140 y 600 px de Etsa (dentro del mapa a más de 40 px del borde, fuera de casillas sólidas, agua o caída).
- **Fuente:** `loadLevel()` L1003, `freeSpot()` L990–L992, `LCF.b1` L87 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando cuento los enemigos que no son monstruitos
  Entonces son 3, ninguno a menos de 140 px de mí
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-013 · Refuerzos en la 4.1
- **EARS:** Mientras la salida está cerrada y no hay una emboscada activa, el juego deberá intentar cada 6 s (la primera vez a los 2 s) crear un enemigo de [sombra, sombra, murciélago] en un punto libre a entre 170 y 260 px de Etsa, con una nube #2a1040, solo si hay menos de 4 enemigos que no son monstruitos.
- **Fuente:** `updTop()` L1323, `LCF.b1` L87 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que maté a los 3 enemigos iniciales de la 4.1
  Cuando espero 6 s
  Entonces aparece un enemigo nuevo lejos de mí
  ```
- **Verificación:** Automática.
- **Fidelidad:** valores reducidos por decisión de Luis ("Como propones").

### REQ-ENE-014 · Muerte de un enemigo
- **EARS:** Cuando la vida de un enemigo llega a 0, el juego deberá marcarlo muerto, sumar 1 a las bajas, dar su EXP, lanzar 14 partículas #1a1024 y 6 #8a5ad0 y sonar un ruido de 400 Hz de 0,2 s.
- **Fuente:** `killE()` L1058–L1064 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que golpeo a un murciélago con 16 de vida con un daño de 22
  Cuando muere
  Entonces desaparece en humo morado y gano 5 EXP
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-ENE-015 · Dibujo de la sombra y del monstruito
- **EARS:** El juego deberá dibujar la sombra y el monstruito con la misma figura: cuerpo #1a1024 de 10 × 9 y 12 × 6 px, 3 flecos #2a1a3a que se mueven y 2 ojos #ff3a2a de 2 × 2 px.
- **Fuente:** `drawEnt()` L2631 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que veo una sombra y un monstruito
  Cuando los comparo
  Entonces son iguales
  ```
- **Verificación:** Manual.
- **Fidelidad:** ver OBS-12: el comentario de L95 dice "azules, en forma de infinito" pero se dibujan negros.

### REQ-ENE-016 · Dibujo del murciélago y del espinero
- **EARS:** El juego deberá dibujar el murciélago como cuerpo #221428 de 5 × 4 px con alas que aletean, ojos #ff4a2a y vuelo 14 px sobre el suelo; y el espinero como arbusto #2a3a1e de 12 × 9 px con púas #9a7aa0 y ojos #5a1a3a.
- **Fuente:** `drawEnt()` L2632–L2633 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que veo un murciélago
  Cuando lo observo
  Entonces aletea a la altura de la cabeza de Etsa
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-ENE-017 · Sombra, destello y aturdido
- **EARS:** El juego deberá dibujar bajo cada enemigo una sombra rgba(0,0,0,0.3), dibujarlo en blanco durante 0,08 s tras recibir un golpe y, mientras está aturdido, dibujar 3 puntos #ffd21a girando sobre él.
- **Fuente:** `drawEnt()` L2629–L2639, `hitE()` L1046 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que Yápankam aturde a un espinero
  Cuando lo miro
  Entonces tiene 3 puntos amarillos girando encima
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

## Propiedades e invariantes

- **P-ENE-01 (acotación):** la vida de un enemigo nunca supera su vida máxima.
- **P-ENE-02 (acotación):** en la 4.1 hay como máximo 4 enemigos que no son monstruitos por aparición periódica (la emboscada puede sumar 2 más).
- **P-ENE-03 (seguridad):** un enemigo aturdido no hace daño por contacto.
- **P-ENE-04 (causalidad):** con la salida abierta no aparecen refuerzos.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Vida sombra / murciélago / espinero / monstruito | 26 / 16 / 34 / 14 | puntos | L982 | Vigente |
| Velocidad sombra / murciélago / espinero / monstruito | 30 / 42 / 0 / 34 | px/s | L983 | Vigente |
| Radio sombra / murciélago / espinero / monstruito | 6 / 5 / 6 / 5 | px | L984 | Vigente |
| EXP sombra / murciélago / espinero / monstruito | 6 / 5 / 9 / 3 | EXP | L1061 | Vigente |
| Enfriamiento inicial | aleatorio 0,5–2 | s | L988 | Vigente |
| Multiplicador tutorial | vida ×0,45; velocidad ×0,5 | — | L986–L988 | Vigente |
| Persecución sombra | < 220 | px | L1342 | Vigente |
| Murciélago: alcance de acercamiento / picada | 200 / 90 | px | L1347 | Vigente |
| Murciélago: carga / picada / velocidad / enfriamiento | 0,45 s / 0,35 s / 150 px/s / 1,6–2,6 s | — | L1345–L1346 | Vigente |
| Espinero: alcance / carga | 150 px / 0,6 s | — | L1349–L1350 | Vigente |
| Espina: velocidad / daño / vida | 90 px/s / 10 / 2,2 s | — | L1349 | Vigente |
| Espinero: enfriamiento | 2–2,8 s (tutorial 1,4 s) | s | L1349 | Vigente |
| Monstruito: infinito | ±26 px x, ±12 px y | — | L1360 | Vigente |
| Monstruito: inicio persecución | < 56 px, o < 130 px si Etsa sopla | — | L1361 | Vigente |
| Monstruito: fin persecución | > 120 px de Etsa o > 150 px del ancla; enfriamiento 1,5 s | — | L1362 | Vigente |
| Monstruitos por pluma 4.1 | 2 | — | L96 | Vigente |
| Daño por contacto | 10 (murciélago y monstruito 8) | puntos | L1339–L1359 | Vigente |
| Espera tras golpe | 0,9 s si dañó, 0,4 s si no | s | L1387 | Vigente |
| 4.1: enemigos iniciales / tope / ritmo / primera | 3 / 4 / 6 s / 2 s | — | L87, L999 | Vigente |
| 4.1: mezcla | [sombra, sombra, murciélago] | — | L87 | Vigente |
| Distancia de aparición | inicial 140–600 px; refuerzo 170–260 px | px | L1003, L1323 | Vigente |
| Retroceso: frenado | ×0,002 por segundo | — | L1386 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Pelear con 2–3 enemigos | Se puede leer cada ataque antes de que llegue | Daño que no se ve venir |
| Ritmo | Recorrer la 4.1 | Hay respiros entre grupos de enemigos | Enemigos sin parar |
| Dificultad | Soplar con monstruitos | Hay que limpiar antes de soplar | Imposible o trivial |
| Legibilidad | Picada del murciélago y disparo del espinero | El aviso (color, ojos) se nota | El aviso pasa desapercibido |

## Checklist de fidelidad al prototipo

- [ ] Mismas estadísticas por tipo.
- [ ] Mismos comportamientos y tiempos (picada, disparo, infinito).
- [ ] Misma cantidad y ritmo de aparición en la 4.1.
- [ ] Mismos dibujos y colores.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-ENE-001 | `mkEnt()` L981–L988, `killE()` L1061 | Gherkin REQ-ENE-001 | P-ENE-01 | Automática |
| REQ-ENE-002 | `mkEnt()` L986–L988 | Gherkin REQ-ENE-002 | — | Automática |
| REQ-ENE-003 | `updEnt()` L1342 | Gherkin REQ-ENE-003 | — | Automática |
| REQ-ENE-004 | `updEnt()` L1347 | Gherkin REQ-ENE-004 | — | Ambas |
| REQ-ENE-005 | `updEnt()` L1345–L1347, `drawEnt()` L2632 | Gherkin REQ-ENE-005 | — | Automática |
| REQ-ENE-006 | `updEnt()` L1348–L1350, `drawEnt()` L2633 | Gherkin REQ-ENE-006 | — | Automática |
| REQ-ENE-007 | `updEnt()` L1357–L1363 | Gherkin REQ-ENE-007 | — | Manual |
| REQ-ENE-008 | `updEnt()` L1361–L1362 | Gherkin REQ-ENE-008 | — | Automática |
| REQ-ENE-009 | `loadLevel()` L1004–L1005, `LZ` L96 | Gherkin REQ-ENE-009 | P-ENE-02 | Automática |
| REQ-ENE-010 | `updEnt()` L1384–L1385, `moveE()` L738 | Gherkin REQ-ENE-010 | — | Automática |
| REQ-ENE-011 | `updEnt()` L1387 | Gherkin REQ-ENE-011 | P-ENE-03 | Automática |
| REQ-ENE-012 | `loadLevel()` L1003, `freeSpot()` L990–L992, `LCF.b1` L87 | Gherkin REQ-ENE-012 | — | Automática |
| REQ-ENE-013 | `updTop()` L1323, `LCF.b1` L87 | Gherkin REQ-ENE-013 | P-ENE-04 | Automática |
| REQ-ENE-014 | `killE()` L1058–L1064 | Gherkin REQ-ENE-014 | — | Automática |
| REQ-ENE-015 | `drawEnt()` L2631 | Gherkin REQ-ENE-015 | — | Manual |
| REQ-ENE-016 | `drawEnt()` L2632–L2633 | Gherkin REQ-ENE-016 | — | Manual |
| REQ-ENE-017 | `drawEnt()` L2629–L2639, `hitE()` L1046 | Gherkin REQ-ENE-017 | — | Manual |

## Certificación del desarrollador

Definición de terminado de la parte ENE: los 17 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 4 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 17 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
