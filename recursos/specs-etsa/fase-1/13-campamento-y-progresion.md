## Qué se especifica

- **Parte:** CAM · Campamento y progresión
- **Alcance:** EXP y niveles, elección de mejora, efectos de las mejoras, campamento al terminar la 4.1 (aves que agradecen, ofertas, compra, continuar).
- **Fuera de alcance:** campamentos de etapas posteriores, efectos de dash y aves feroces, contenido de la 4.2.
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `PERKS` L158–L170, `SHOP` L171, `nextExp` L517, `thanks()` L507, `grant()` L590, `gainExp()` L595, `applyPerk()` L596–L601, `openLvlUp()` L603–L607, `completeStage()` L632–L642, `drawCamp()`/`updCamp()` L3452–L3482, `drawOverlays()` L3498–L3500, `updOverlay()` L3532–L3535.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Mejoras (copiadas literalmente de `PERKS` L158–L170)
| id | Nombre | Descripción | Máx. | Efecto (`applyPerk()` L596–L601) | Disponible en 1 a 4.1 |
|---|---|---|---|---|---|
| hp | Vida +20 | Más vida máxima | 9 | vida máxima +20 y vida +20 | Sí |
| dmg | Fuerza +12% | Todo tu daño sube | 9 | multiplicador de daño +0,12 | Sí |
| crit | Ojo de cazador | +6% de golpe crítico | 5 | crítico +0,06 | Sí |
| pierce | Dardo perforante | Atraviesa un enemigo más | 3 | perforación +1 | Sí |
| poison | Veneno | Dardos envenenan (o más fuerte) | 3 | veneno +1 y códice "flechas" | Sí |
| bleed | Nanki afilado | El Nanki causa sangrado | 1 | sangrado = 1 | Sí |
| burn | Dardo de brasa | Los dardos queman | 1 | quemadura = 1 | Sí |
| ammo | Carcaj grande | +3 dardos | 3 | dardos máximos +3 y dardos actuales +3 | Sí |
| dash | Pies ligeros | El dash recarga 20% antes | 3 | multiplicador de dash ×0,8 | No (requiere ermitaño) |
| bird | Aves feroces | +50% daño de tus aves | 3 | daño de aves +0,5 | No (requiere halcón) |
| shield | Tantar firme | El escudo aguanta más | 2 | Tantar +0,6 | Sí |

### Tienda del campamento (`SHOP` L171)
Orden: Veneno 4 · Carcaj grande 3 · Tantar firme 3 · Vida +20 4 · Nanki afilado 3 · Dardo de brasa 4 · Fuerza +12% 5 (chontaduros). En el campamento de la 4.1 salen siempre "Vida +20 — 4 chontaduros" y "Veneno — 4 chontaduros" (k = 3, paso 3).

### Fuentes de EXP en 1 a 4.1
Sombra 6 · murciélago 5 · espinero 9 · monstruito 3 · pluma 20 · bono última pluma 4.1 20 · emboscada 20 · cofre 25 (L1061, L1149–L1150, L2944, L1178).

Origen: mejoras, campamento, chontaduros como moneda y dones son invento del juego (L156, L3267).

## Requisitos

### REQ-CAM-001 · EXP para subir de nivel
- **EARS:** El juego deberá pedir 30 + nivel·22 EXP para pasar del nivel actual al siguiente.
- **Fuente:** `nextExp` L517 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en nivel 1
  Cuando gano 52 EXP
  Entonces paso a nivel 2 con 0 EXP
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-002 · Subir de nivel
- **EARS:** Cuando la EXP alcanza la necesaria, el juego deberá restarla, subir 1 nivel, sumar 4 a la vida máxima, curar 15 sin pasar del máximo y dejar pendiente una elección de mejora, repitiendo mientras alcance.
- **Fuente:** `gainExp()` L595 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en nivel 1 con 100/100 y 50 EXP
  Cuando gano 20 EXP
  Entonces paso a nivel 2 con 104/104 de vida y 18 EXP
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-003 · Opciones de mejora
- **EARS:** Cuando se abre una elección de mejora, el juego deberá elegir al azar 3 mejoras distintas entre las que no llegaron a su máximo (excluyendo Pies ligeros sin ermitaño y Aves feroces sin halcón) y sonar 523 y 784 Hz.
- **Fuente:** `openLvlUp()` L603–L607 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que subo de nivel en la 4.1
  Cuando aparece la elección
  Entonces veo 3 mejoras distintas y ninguna es "Pies ligeros" ni "Aves feroces"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-004 · Pantalla de mejora
- **EARS:** Mientras hay una elección de mejora, el juego deberá oscurecer rgba(0,0,0,0.6), mostrar "¡Nivel {n}! Elige una mejora (1, 2, 3 o clic)" (táctil: "(toca una)") #ffd27a tamaño 10 en y 34 y 3 tarjetas de 92 × 70 px en x 14, 114 y 214, y 54, con acento #5ae8f0, "[n]", el nombre #f4ead8 tamaño 9 y la descripción #a8c8b0 tamaño 8.
- **Fuente:** `drawOverlays()` L3498–L3500 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que subo a nivel 2
  Cuando aparece la elección
  Entonces leo "¡Nivel 2! Elige una mejora (1, 2, 3 o clic)"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** textos literales.

### REQ-CAM-005 · Elegir mejora
- **EARS:** Mientras hay una elección de mejora, cuando el jugador pulsa 1, 2 o 3 o hace clic en una tarjeta, el juego deberá aplicar esa mejora, cerrar la elección, sonar 784 Hz y mostrar "{nombre} ✓" 1,6 s.
- **Fuente:** `updOverlay()` L3532–L3535 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que la primera tarjeta es "Carcaj grande"
  Cuando pulso 1
  Entonces leo "Carcaj grande ✓" y tengo 11 dardos máximos
  ```
- **Verificación:** Automática.
- **Fidelidad:** Enter no elige mejora, como en la Page.

### REQ-CAM-006 · Efecto de cada mejora
- **EARS:** Cuando se aplica una mejora, el juego deberá sumar 1 a su contador y aplicar el efecto de la tabla de mejoras.
- **Fuente:** `applyPerk()` L596–L601 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 100/100
  Cuando aplico "Vida +20"
  Entonces tengo 120/120
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-007 · Llegar al campamento
- **EARS:** Cuando se completa la 4.1, el juego deberá dar a Etsa las especies de la etapa que no tenía (guacamayo y mirlo), sonar la melodía de agradecimiento, curar el 40 % de la vida máxima sin pasar del máximo y mostrar el campamento con siguiente etapa 4.2.
- **Fuente:** `completeStage()` L635, `grant()` L590, `thanks()` L507 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego a la salida con 50/104
  Cuando aparece el campamento
  Entonces la vida es 91,6/104 (el campamento muestra "Vida 92/104") y "Aves 3/10"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-008 · Melodía de agradecimiento
- **EARS:** Cuando se dan aves nuevas en el campamento, el juego deberá sonar 4 tonos triangulares PEN[0, 2, 4, 7]·2 Hz de 0,3 s a 0,1 + i·0,14 s y 2 cantos de cada ave nueva a 0,75 + i·0,5 s y 1,0 + i·0,5 s.
- **Fuente:** `thanks()` L507, `PEN` L509 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al campamento de la 4.1
  Cuando aparece
  Entonces suena una melodía corta y cantan el guacamayo y el mirlo
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-CAM-009 · Ofertas del campamento
- **EARS:** Cuando se abre el campamento, el juego deberá armar 2 ofertas tomando de la tienda (sin mejoras al máximo) la posición k % tamaño, quitándola y sumando 3 a k, empezando con k = índice de la etapa completada (3).
- **Fuente:** `completeStage()` L635, `SHOP` L171 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al campamento de la 4.1 sin mejoras al máximo
  Cuando miro las ofertas
  Entonces leo "Vida +20 — 4 chontaduros" y "Veneno — 4 chontaduros"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-010 · Pantalla del campamento
- **EARS:** Mientras está el campamento, el juego deberá dibujar la escena SC(0.8, 0.25, 0, 1, false, 0, false) con una fogata en (60, 150), Etsa en (36, 160), las aves rescatadas en filas de 5 desde (14, 100) y la paloma en (84, 74) si hay amuleto; y un marco (104, 8, 212 × 168) con "Campamento", "Nv {n} · Vida {v}/{máx} · Aves {a}/10 · Tiempo {m:ss}", "Chontaduros: {n}" y, si la siguiente es la 4.2, "Gasta chontaduros en mejoras" #7cff7a.
- **Fuente:** `drawCamp()` L3452–L3459, `scenery()` L1561–L1576 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al campamento de la 4.1
  Cuando lo miro
  Entonces veo la fogata, a Etsa con sus aves y "Gasta chontaduros en mejoras"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** textos literales.

### REQ-CAM-011 · Aves que agradecen
- **EARS:** Mientras está el campamento con aves nuevas, el juego deberá mostrar "Las aves que salvaste te agradecen:" y, por cada ave nueva cada 20 px, su dibujo, su nombre #ffd27a y el texto de su don #a8e8b0; si no hay aves nuevas, "Tus aves y sus dones siguen contigo.".
- **Fuente:** `drawCamp()` L3461–L3462 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al campamento de la 4.1
  Cuando lo miro
  Entonces leo "Guacamayo azul y amarillo", "Escudo de plumas: aguanta 3 golpes", "Mirlo piconegro" y "Defensa: recibes 25% menos daño"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-012 · Filas del campamento
- **EARS:** Mientras está el campamento, el juego deberá listar cada oferta como "{nombre} — {costo} chontaduros" (con "✓ " delante si ya se compró) y al final "Continuar ▸ 4.2 Baja: La cueva", cada 14 px, con la elegida sobre rgba(181,32,28,0.45) en #ffd27a; debajo, la descripción de la mejora elegida o "Se guarda tu progreso al empezar la siguiente etapa"; y "Enter confirmar · 1/2 comprar · ↑/↓ elegir" (táctil: "Toca una opción").
- **Fuente:** `drawCamp()` L3463–L3469 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el campamento con "Vida +20" elegida
  Cuando miro abajo
  Entonces leo "Más vida máxima"
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-CAM-013 · Selección inicial
- **EARS:** Cuando se abre el campamento con aves nuevas, el juego deberá seleccionar la primera oferta que se puede pagar o "Continuar" si ninguna; y sin aves nuevas, seleccionar "Continuar" y salir solo a los 4 s (o pasar directo a la siguiente etapa si además no se puede pagar nada).
- **Fuente:** `completeStage()` L638–L641 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al campamento de la 4.1 con 3 chontaduros
  Cuando aparece
  Entonces está seleccionado "Continuar ▸ 4.2 Baja: La cueva"
  ```
- **Verificación:** Automática.
- **Fidelidad:** en 1 a 4.1 siempre hay aves nuevas jugando desde el título.

### REQ-CAM-014 · Comprar
- **EARS:** Mientras está el campamento y pasaron 0,45 s, cuando el jugador confirma (Enter, Espacio, E, 1, 2 o clic) una oferta no comprada que puede pagar, el juego deberá restar el costo, marcarla "✓", aplicar la mejora, sonar 660 Hz y seleccionar la siguiente oferta pagable; si no queda ninguna, ir a la siguiente etapa a los 0,7 s.
- **Fuente:** `updCamp()` L3474–L3480 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 8 chontaduros en el campamento
  Cuando compro "Vida +20" y luego "Veneno"
  Entonces me quedan 0 chontaduros y 0,7 s después empieza la 4.2
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-015 · Sin chontaduros suficientes
- **EARS:** Mientras está el campamento, cuando el jugador confirma una oferta que no puede pagar, el juego deberá sonar un tono cuadrado de 140 Hz y no cambiar nada.
- **Fuente:** `updCamp()` L3480 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 2 chontaduros
  Cuando elijo "Veneno — 4 chontaduros"
  Entonces suena un tono grave y sigo con 2
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-CAM-016 · Navegar y continuar
- **EARS:** Mientras está el campamento, el juego deberá mover la selección en ciclo con ↑/W y ↓/S, y cuando el jugador confirma "Continuar", pasar a la siguiente etapa guardando el progreso.
- **Fuente:** `updCamp()` L3473, L3481 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el campamento
  Cuando elijo "Continuar ▸ 4.2 Baja: La cueva"
  Entonces empieza la 4.2 con mis compras guardadas
  ```
- **Verificación:** Automática.
- **Fidelidad:** la 4.2 está fuera de alcance; basta verificar que se pasa a la etapa con índice 4.

## Propiedades e invariantes

- **P-CAM-01 (acotación):** 0 ≤ EXP < EXP necesaria del nivel actual después de cada ganancia.
- **P-CAM-02 (acotación):** ninguna mejora se aplica más veces que su máximo.
- **P-CAM-03 (seguridad):** los chontaduros nunca quedan negativos y cada oferta se compra como máximo una vez por campamento.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| EXP necesaria | 30 + nivel·22 | EXP | L517 | Vigente |
| Al subir de nivel | vida máx. +4, cura 15 | — | L595 | Vigente |
| Opciones por subida | 3 | — | L605 | Vigente |
| Tarjetas de mejora | 92 × 70 px en x 14 + i·100, y 54 | px | L3500 | Vigente |
| Curación al llegar al campamento | 40 % de la vida máxima | — | L635 | Vigente |
| Ofertas 4.1 | Vida +20 (4), Veneno (4) | chontaduros | L171, L635 | Vigente |
| Bloqueo inicial | 0,45 | s | L638 | Vigente |
| Salida automática sin aves nuevas | 4 | s | L640 | Vigente |
| Salida tras no poder comprar más | 0,7 | s | L3480 | Vigente |
| Tono compra / insuficiente | 660 Hz seno / 140 Hz cuadrada | — | L3480 | Vigente |
| Marco del campamento | (104, 8, 212 × 168) | px | L3457 | Vigente |
| Filas | cada 14 px; con aves nuevas empiezan en y 64 + n·20 | px | L3460–L3466 | Vigente |
| PEN | 220; 261,6; 293,7; 329,6; 392; 440; 523,3; 587,3 | Hz | L509 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Subir de nivel | La elección se siente como premio | Interrumpe en mal momento sin aviso |
| Ritmo | Campamento | Se compra y se sigue en pocos segundos | Se queda trabado o confunde |
| Dificultad | Chontaduros al llegar | Alcanza para al menos una mejora si coseché | Nunca alcanza |
| Legibilidad | Qué hace cada mejora | La descripción se entiende | Hay que adivinar |

## Checklist de fidelidad al prototipo

- [ ] Misma fórmula de EXP y efectos al subir.
- [ ] Mismas mejoras, nombres, descripciones y máximos.
- [ ] Mismas ofertas del campamento de la 4.1 y costos.
- [ ] Misma pantalla del campamento y textos.
- [ ] Mismas reglas de compra y salida.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-CAM-001 | `nextExp` L517 | Gherkin REQ-CAM-001 | P-CAM-01 | Automática |
| REQ-CAM-002 | `gainExp()` L595 | Gherkin REQ-CAM-002 | P-CAM-01 | Automática |
| REQ-CAM-003 | `openLvlUp()` L603–L607 | Gherkin REQ-CAM-003 | — | Automática |
| REQ-CAM-004 | `drawOverlays()` L3498–L3500 | Gherkin REQ-CAM-004 | — | Ambas |
| REQ-CAM-005 | `updOverlay()` L3532–L3535 | Gherkin REQ-CAM-005 | — | Automática |
| REQ-CAM-006 | `applyPerk()` L596–L601 | Gherkin REQ-CAM-006 | P-CAM-02 | Automática |
| REQ-CAM-007 | `completeStage()` L635, `grant()` L590, `thanks()` L507 | Gherkin REQ-CAM-007 | — | Automática |
| REQ-CAM-008 | `thanks()` L507, `PEN` L509 | Gherkin REQ-CAM-008 | — | Manual |
| REQ-CAM-009 | `completeStage()` L635, `SHOP` L171 | Gherkin REQ-CAM-009 | — | Automática |
| REQ-CAM-010 | `drawCamp()` L3452–L3459, `scenery()` L1561–L1576 | Gherkin REQ-CAM-010 | — | Ambas |
| REQ-CAM-011 | `drawCamp()` L3461–L3462 | Gherkin REQ-CAM-011 | — | Automática |
| REQ-CAM-012 | `drawCamp()` L3463–L3469 | Gherkin REQ-CAM-012 | — | Automática |
| REQ-CAM-013 | `completeStage()` L638–L641 | Gherkin REQ-CAM-013 | — | Automática |
| REQ-CAM-014 | `updCamp()` L3474–L3480 | Gherkin REQ-CAM-014 | P-CAM-03 | Automática |
| REQ-CAM-015 | `updCamp()` L3480 | Gherkin REQ-CAM-015 | — | Automática |
| REQ-CAM-016 | `updCamp()` L3473, L3481 | Gherkin REQ-CAM-016 | — | Automática |

## Certificación del desarrollador

Definición de terminado de la parte CAM: los 16 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 3 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 16 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
