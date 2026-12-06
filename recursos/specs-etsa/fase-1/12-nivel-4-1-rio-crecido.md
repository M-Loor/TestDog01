## Qué se especifica

- **Parte:** RIO · Nivel 4.1 Baja: Río crecido
- **Alcance:** mapa, río, troncos y canoas, caída al agua, atajo con puente, nombres de zona, emboscada, entrada, ambiente y salida de la 4.1.
- **Fuera de alcance:** plumas y Yápankam (ver 07), enemigos y refuerzos (ver 08), cofre, espinas, ojo de piedra, palmeras y chontaduros (ver 06), recarga manual (ver 05), campamento (ver 13), niveles 4.2 en adelante.
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `LV.b1` L104–L110, `LCF.b1` L87, `genLevel()` L739–L838, `loadLevel()` L1007–L1033, `updMech()` L2681–L2704, `fallP()` L2669–L2675, `drawTop()` L2844–L2849, L2971, `drawZone()` L2901, `openShortcut()` L2917–L2922, `updArena()` L2924–L2947, `drawAmb()` L2948–L2950.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Datos del mapa (copiados de `LV.b1`, L104–L110, en casillas de 16 px)
| Dato | Valor |
|---|---|
| Tamaño | 60 × 15 casillas (ver OBS-03: `LCF.b1` dice 64, manda `LV.b1`) |
| Semilla | 11 (`LCF.b1` L87) |
| Salas r [x, y, radio] | 0 [5, 7, 3] · 1 [12, 10, 2] · 2 [16, 7, 2] · 3 [25, 6, 2] · 4 [29, 10, 3] · 5 [29, 3, 1,5] · 6 [33, 8, 3] · 7 [44, 8, 2] · 8 [50, 4, 3] · 9 [53, 11, 3] |
| Caminos k [sala a, sala b, ancho] | [0,1,3] [1,2,3] [2,3,3] [3,4,3] [4,5,1] [4,6,3] [6,7,3] [7,8,3] [8,9,3] |
| Plumas f | salas 4 (guacamayo) y 8 (mirlo) |
| Salida ex | sala 9 |
| Inicio | sala 0 |
| Objetivo secreto sec | cofre en sala 5 |
| Arena ar | sala 6 |
| Río rv | columnas 19–22 y 37–41 |
| Atajo sc | zona x 34–49, y 11–12; puerta x 37–41, y 11–12; palanca en (47, 12) |
| Nombres de zona zn | 0 "Claro de la orilla" · 2 "Río crecido" · 4 "Pozas del claro" · 7 "Segundo brazo del río" · 8 "Escondite de las plumas" · 9 "Salida" |
| Consejo tk / tt | "Río crecido: cruza saltando de tronco en tronco. Si caes, vuelves a la orilla." / "Río crecido: pasa de tronco en tronco con el joystick. Si caes, vuelves a la orilla." |

Origen: el nivel, el río crecido, los troncos, la emboscada y el atajo son invento del juego (L3267: "Inventado: … regiones"). Revivir aves soplando plumas es de la leyenda.

### Casillas usadas en la 4.1 (`solidT` L700, `paintT()` L935–L962, colores de pasto `GRASS` L840)
| Código | Qué es | Sólida | Color en minimapa |
|---|---|---|---|
| 0 | pasto (con matas 5 y flores 7 al azar) | No | #2a5a30 |
| 1 | sendero | No | #8a6a3a |
| 3 | árbol (con copa encima) | Sí | #0e2a14 |
| 6 | palmera de chonta | Sí | #a04020 |
| 8 | agua del río (se cae) | No | #3a8aaa |
| 12 | puente de madera | No | #9a6a3a |
| 14 | espinas de Iwia | Sí | #c04a2a |
| 15 | ojo de piedra | Sí | #ffb21a |
| 16 | paso secreto (se ve como árbol) | No | #0e2a14 |

## Requisitos

### REQ-RIO-001 · Trazado del mapa
- **EARS:** Cuando empieza la 4.1, el juego deberá crear un mapa de 60 × 15 casillas lleno de árboles, abrir los caminos de la tabla como sendero del ancho indicado (avanzando al azar en x con probabilidad 0,6 o en y), abrir cada sala como disco de pasto de su radio, y poner a Etsa en el centro de la sala 0.
- **Fuente:** `genLevel()` L739–L764, L838, `LV.b1` L104–L106 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando reviso el mapa
  Entonces mide 60 × 15, las 10 salas son claros de pasto unidos por senderos, Etsa está en (88, 120) px y cada casilla es igual a la de la Page
  ```
- **Verificación:** Automática.
- **Fidelidad:** mapa idéntico casilla por casilla a la Page (REQ-TEC-021).

### REQ-RIO-002 · Decoración del mapa
- **EARS:** Cuando empieza la 4.1, el juego deberá sembrar en el pasto matas (7 %) y flores (4 %) y aplicar la regla de palmeras por sala (esquina superior derecha de cada sala de radio ≥ 2,5 que no es inicio, pluma ni salida), que en la 4.1 elige la casilla (35, 6) antes de que el río la despeje (REQ-RIO-003).
- **Fuente:** `genLevel()` L765–L770 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando cuento las palmeras de chonta del mapa
  Entonces hay 1, la de la orilla del inicio (REQ-RIO-004), y en la casilla (35, 6) hay pasto
  ```
- **Verificación:** Automática.
- **Fidelidad:** decisión de Luis 2026-12-06 (OBS-17): la palmera de la sala de la emboscada se genera y el despeje del río la borra; se queda así, sin palmera en la emboscada.

### REQ-RIO-003 · Río
- **EARS:** Cuando empieza la 4.1, el juego deberá convertir en agua las columnas 19–22 y 37–41 de la fila 2 a la 12, y despejar a pasto los árboles y palmeras de las 3 columnas a cada lado del río de la fila 3 a la 11.
- **Fuente:** `genLevel()` L769–L770 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al primer río
  Cuando lo miro
  Entonces cruza todo el mapa de arriba abajo y las orillas no tienen árboles
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-004 · Palmera de la orilla
- **EARS:** Cuando empieza la 4.1, el juego deberá poner una palmera de chonta en la primera casilla válida (dentro del mapa, sin agua, no sólida y distinta de (5, 7)) de la lista (3, 5), (3, 6), (3, 8), (4, 5), (2, 6).
- **Fuente:** `genLevel()` L771 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que empiezo la 4.1
  Cuando miro arriba a la izquierda de Etsa
  Entonces hay una palmera de chonta para cosechar
  ```
- **Verificación:** Automática.
- **Fidelidad:** decisión de Luis: palmera en la orilla del inicio.

### REQ-RIO-005 · Troncos y canoas
- **EARS:** Cuando empieza la 4.1, el juego deberá crear 4 objetos flotantes por columna de río, de 38 px de alto, en x = columna·16 + 8, con y inicial 32 + i·44 + ((columna·37) % 50) y velocidad 10 + ((columna·7) % 5)·3 px/s hacia abajo; el objeto i es canoa si (columna + i) % 3 = 0 y tronco si no.
- **Fuente:** `loadLevel()` L1012 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando cuento los objetos de la columna 20
  Entonces hay 4 y bajan a 10 px/s
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-006 · Corriente
- **EARS:** Mientras se juega la 4.1, el juego deberá mover cada tronco y canoa hacia abajo a su velocidad y, cuando su y pasa de 208 px, volverlo a 32 − 38 = −6 px.
- **Fuente:** `updMech()` L2689 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que un tronco llega abajo del río
  Cuando pasa la fila 13
  Entonces reaparece arriba
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-007 · Viajar en un tronco
- **EARS:** Mientras Etsa no está en dash y está a ≤ 12 px en x de un tronco o canoa y su y está entre la parte superior del tronco − 6 px y la inferior + 6 px, el juego deberá considerarla a salvo sobre él y moverla hacia abajo con su velocidad si no choca.
- **Fuente:** `updMech()` L2690 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que me paro en un tronco
  Cuando no me muevo
  Entonces bajo con el tronco y no caigo al agua
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-008 · Caer al río
- **EARS:** Mientras Etsa no está en dash ni sobre un tronco y su punto y los puntos a ±5 px en x están en agua, cuando esto dura más de 0,3 s, el juego deberá lanzar 14 partículas #a8d0e0, sonar un ruido de 800 Hz, quitarle max(5, round(vida máxima·0,06)) de vida (sin invulnerabilidad previa), devolverla a la última posición segura con ≥ 1 s de invulnerabilidad y mostrar "¡El río te arrastró!" #8ac8ff sobre ella.
- **Fuente:** `updMech()` L2703, `fallP()` L2669–L2675 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 104 de vida máxima
  Cuando camino al agua y me quedo 0,4 s
  Entonces pierdo 6 de vida, vuelvo a la orilla y leo "¡El río te arrastró!"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-009 · Última posición segura
- **EARS:** Mientras Etsa no está en dash ni sobre un tronco y ni su punto ni los puntos a 5 px en las 4 direcciones están en agua, el juego deberá guardar su posición como la última posición segura.
- **Fuente:** `updMech()` L2704 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que camino por la orilla
  Cuando caigo al río
  Entonces vuelvo al último punto de la orilla donde estuve
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-010 · Dibujo de troncos y canoas
- **EARS:** Mientras un tronco o canoa está cerca de la pantalla, el juego deberá dibujar su sombra rgba(0,20,30,0.35), el tronco como rectángulo #6a4424 de 12 × 38 px con borde #8a5a30, vetas #4a2c14 y tapa #a8804a, y la canoa como casco #5a3418 en punta con interior #2e1a0c y banca #7a4a22.
- **Fuente:** `drawTop()` L2844–L2849 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que miro el río
  Cuando pasan troncos y canoas
  Entonces se distinguen las canoas en punta de los troncos
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-RIO-011 · Puente cerrado y palanca
- **EARS:** Cuando empieza la 4.1, el juego deberá abrir como sendero la zona x 34–49, y 11–12 salvo el agua, dejar como agua la puerta x 37–41, y 11–12 y colocar la palanca en la casilla (47, 12).
- **Fuente:** `genLevel()` L813–L820, `loadLevel()` L1019 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego al segundo río por abajo desde el lado izquierdo
  Cuando miro la fila 11–12
  Entonces el paso está cortado por agua
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-012 · Bajar el puente
- **EARS:** Cuando el jugador usa la palanca, el juego deberá convertir la puerta en puente de madera, lanzar 3 partículas #c9a060 por casilla, sonar 220 Hz y un golpe, fijar temblor 5 y mostrar "¡Bajaste el puente! Ahora hay un atajo de vuelta" 3 s.
- **Fuente:** `openShortcut()` L2917–L2921 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy junto a la palanca
  Cuando pulso E
  Entonces aparece un puente sobre el segundo río y leo "¡Bajaste el puente! Ahora hay un atajo de vuelta"
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-RIO-013 · Nombres de zona
- **EARS:** Cuando Etsa entra por primera vez a menos de (radio + 0,5)·16 px del centro de una sala con nombre, el juego deberá mostrar "· {nombre} ·" en #d8f0c0 2,6 s desvaneciéndose en el último medio segundo, en y 17 (40 si hay aviso, 50 si además hay cartel grande).
- **Fuente:** `loadLevel()` L1011, `updMech()` L2686, `drawZone()` L2901 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la sala 4
  Cuando cruzo su borde
  Entonces leo "· Pozas del claro ·"
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-RIO-014 · Emboscada: cierre
- **EARS:** Mientras la emboscada no se activó, cuando Etsa entra a menos de 2,2 casillas del centro de la sala 6, el juego deberá cerrar con espinas las casillas transitables (sin agua) a entre 3,3 y 4,6 casillas del centro, programar 2 enemigos (mezcla sin espinero) a 28,8 px del centro en los ángulos 0,4 y 0,4 + π (y × 0,8) que aparecen a los 0,9 s y 1,25 s con aviso rojo de radio 16, fijar temblor 6 y mostrar "¡Emboscada! Las espinas cerraron la zona: vence a todos para salir" 3 s.
- **Fuente:** `updArena()` L2924–L2940, `loadLevel()` L1020 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro al centro de la sala 6
  Cuando pasa 1,3 s
  Entonces la sala está rodeada de espinas y hay 2 enemigos nuevos
  ```
- **Verificación:** Automática.
- **Fidelidad:** reducida a 2 enemigos por decisión de Luis; un solo aviso.

### REQ-RIO-015 · Emboscada: apertura
- **EARS:** Mientras la emboscada está activa, cuando ya aparecieron todos sus enemigos y todos murieron, el juego deberá devolver las casillas originales, dar 20 EXP, dejar un chontaduro en el centro, lanzar 20 partículas #ffd21a, sonar 523 y 784 Hz y mostrar "¡Zona despejada! Las espinas se retiran" 2,6 s.
- **Fuente:** `updArena()` L2942–L2946 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que la emboscada está activa
  Cuando mato a los 2 enemigos
  Entonces las espinas desaparecen, gano 20 EXP y hay un chontaduro en el centro
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-RIO-016 · Entrada a la 4.1
- **EARS:** Cuando empieza la 4.1, el juego deberá mostrar el cartel grande "AMAZONÍA BAJA" 2,6 s y el aviso "Baja: Río crecido — sopla 2 plumas · C: recargar" (táctil: "… · Recargar") 3,2 s; y 3,3 s después, si se sigue en la 4.1 sin capa abierta, el consejo tk (táctil: tt) durante 3,2 s.
- **Fuente:** `loadLevel()` L1029–L1033; decisión de Luis 2026-12-06 (OBS-01, OBS-06) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1 con teclado
  Cuando pasan 3,3 s sin capas abiertas
  Entonces leo "Río crecido: cruza saltando de tronco en tronco. Si caes, vuelves a la orilla."
  Y el consejo desaparece 3,2 s después de aparecer
  ```
- **Verificación:** Automática.
- **Fidelidad:** este es el único cartel "AMAZONÍA BAJA" del juego hasta la 4.1 (OBS-01: se quitó el del final de La verdad). La Page pide el consejo por 5 s y el tope de avisos lo corta a 3,2 s; el juego final lo pide por 3,2 s y no lleva el valor 5 s (OBS-06).

### REQ-RIO-017 · Ambiente del río
- **EARS:** Mientras se juega la 4.1, el juego deberá cubrir la pantalla con rgba(60,120,170,0.07) y 10 brillos ovalados rgba(220,240,255,0.06) de 24 × 5 px que se desplazan 8 px/s.
- **Fuente:** `drawAmb()` L2948–L2950 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando la comparo con el tutorial
  Entonces se ve con un tinte azulado y reflejos que se mueven
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-RIO-018 · Salida
- **EARS:** Mientras la salida está abierta, el juego deberá dibujar en el centro de la sala 9 un óvalo rgba(255,220,120, 0,25 ± 0,1) de 14 × 7 px, un aro #ffd21a pulsante y "Salida" #ffd27a 20 px arriba; y cuando Etsa llega a menos de 14 px, sonar 523 y 784 Hz y completar la 4.1.
- **Fuente:** `drawTop()` L2971, `updTop()` L1326 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que reviví las 2 plumas
  Cuando llego a la salida
  Entonces termina la 4.1 y aparece el campamento
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-RIO-019 · Agua en movimiento
- **EARS:** Mientras una casilla de agua está en pantalla, el juego deberá dibujar sobre ella 2 trazos rgba(210,235,245,0.35) de 2 × 3 px que bajan a 34 px/s y se repiten cada 16 px.
- **Fuente:** `drawMechG()` L2831–L2838 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que miro el río
  Cuando pasa 1 s
  Entonces veo trazos claros que bajan con la corriente
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

## Propiedades e invariantes

- **P-RIO-01 (acotación):** Etsa nunca sale de las casillas 2 a 57 en x ni 2 a 12 en y (borde sólido).
- **P-RIO-02 (acotación):** siempre hay 4 objetos flotantes por columna de río y su y está en [−6, 208] px.
- **P-RIO-03 (seguridad):** caer al río nunca deja a Etsa en el agua: siempre vuelve a una posición segura.
- **P-RIO-04 (seguridad):** la palanca solo se puede usar una vez; el puente no se vuelve a cerrar.
- **P-RIO-05 (causalidad):** la emboscada se activa una sola vez y sus espinas solo se retiran cuando mueren sus 2 enemigos.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Tamaño del mapa | 60 × 15 | casillas | L105 | Vigente |
| Semilla | 11 | — | L87 | Vigente |
| Columnas de río | 19–22 y 37–41; filas 2–12 | casillas | L106, L769 | Vigente |
| Orilla despejada | 3 columnas a cada lado, filas 3–11 | casillas | L770 | Vigente |
| Objetos por columna | 4; alto 38 px | — | L1012 | Vigente |
| Velocidad por columna | 19: 19 · 20: 10 · 21: 16 · 22: 22 · 37: 22 · 38: 13 · 39: 19 · 40: 10 · 41: 16 | px/s | L1012 | Vigente |
| Zona del río (y) | 32 a 208 | px | L1012 | Vigente |
| Margen sobre tronco | ±12 px en x; −6/+6 px en y | px | L2690 | Vigente |
| Tiempo en el agua para caer | > 0,3 | s | L2703 | Vigente |
| Daño por caída | max(5, round(máx.·0,06)) | puntos | L2672 | Vigente |
| Invulnerabilidad tras caída | ≥ 1 | s | L2673 | Vigente |
| Palanca | casilla (47, 12) | — | L105 | Vigente |
| Activación emboscada | < 2,2 casillas del centro de la sala 6 | — | L2926 | Vigente |
| Anillo de la emboscada | radio + 0,3 a radio + 1,6 (3,3–4,6 casillas) | casillas | L2931 | Vigente |
| Enemigos de la emboscada | 2; a 0,9 s y 1,25 s; a 28,8 px | — | L2934 | Vigente |
| Recompensa emboscada | 20 EXP + 1 chontaduro | — | L2944 | Vigente |
| Nombre de zona | 2,6 s | s | L2686 | Vigente |
| Cartel grande / aviso / consejo | 2,6 s / 3,2 s / a los 3,3 s | s | L1030–L1033 | Vigente |
| Duración del consejo de la 4.1 | 3,2 (la Page pide 5, cortado a 3,2) | s | L1033; decisión OBS-06 | Pendiente de reflejar en el prototipo |
| Llegada a la salida | < 14 | px | L1326 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Saltar de tronco en tronco | Se siente justo y legible | Caídas que parecen injustas |
| Ritmo | Recorrer toda la 4.1 (anotar el tiempo) | Avanza sin tiempos muertos; el tiempo anotado es coherente con la meta de Luis de juego completo ≤ 15 min | Tramos vacíos o repetitivos |
| Dificultad | Emboscada | Se gana con algo de esfuerzo | Imposible o trivial |
| Legibilidad | Saber a dónde ir | La flecha, los nombres de zona y el minimapa orientan | Me pierdo |

## Checklist de fidelidad al prototipo

- [ ] Mismo trazado de salas, caminos, río y palmeras.
- [ ] Mismas velocidades y posiciones de troncos y canoas.
- [ ] Misma regla de caída y daño.
- [ ] Mismo puente, emboscada y textos.
- [ ] Mismos nombres de zona y entrada.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-RIO-001 | `genLevel()` L739–L764, L838, `LV.b1` L104–L106 | Gherkin REQ-RIO-001 | P-RIO-01 | Automática |
| REQ-RIO-002 | `genLevel()` L765–L770 | Gherkin REQ-RIO-002 | — | Automática |
| REQ-RIO-003 | `genLevel()` L769–L770 | Gherkin REQ-RIO-003 | — | Automática |
| REQ-RIO-004 | `genLevel()` L771 | Gherkin REQ-RIO-004 | — | Automática |
| REQ-RIO-005 | `loadLevel()` L1012 | Gherkin REQ-RIO-005 | P-RIO-02 | Automática |
| REQ-RIO-006 | `updMech()` L2689 | Gherkin REQ-RIO-006 | — | Automática |
| REQ-RIO-007 | `updMech()` L2690 | Gherkin REQ-RIO-007 | — | Automática |
| REQ-RIO-008 | `updMech()` L2703, `fallP()` L2669–L2675 | Gherkin REQ-RIO-008 | P-RIO-03 | Automática |
| REQ-RIO-009 | `updMech()` L2704 | Gherkin REQ-RIO-009 | — | Automática |
| REQ-RIO-010 | `drawTop()` L2844–L2849 | Gherkin REQ-RIO-010 | — | Manual |
| REQ-RIO-011 | `genLevel()` L813–L820, `loadLevel()` L1019 | Gherkin REQ-RIO-011 | — | Automática |
| REQ-RIO-012 | `openShortcut()` L2917–L2921 | Gherkin REQ-RIO-012 | P-RIO-04 | Automática |
| REQ-RIO-013 | `loadLevel()` L1011, `updMech()` L2686, `drawZone()` L2901 | Gherkin REQ-RIO-013 | — | Automática |
| REQ-RIO-014 | `updArena()` L2924–L2940, `loadLevel()` L1020 | Gherkin REQ-RIO-014 | P-RIO-05 | Automática |
| REQ-RIO-015 | `updArena()` L2942–L2946 | Gherkin REQ-RIO-015 | P-RIO-05 | Automática |
| REQ-RIO-016 | `loadLevel()` L1029–L1033; decisión de Luis 2026-12-06 (OBS-01, OBS-06) | Gherkin REQ-RIO-016 | — | Automática |
| REQ-RIO-017 | `drawAmb()` L2948–L2950 | Gherkin REQ-RIO-017 | — | Manual |
| REQ-RIO-018 | `drawTop()` L2971, `updTop()` L1326 | Gherkin REQ-RIO-018 | P-AVE-04 | Automática |
| REQ-RIO-019 | `drawMechG()` L2831–L2838 | Gherkin REQ-RIO-019 | — | Manual |

## Certificación del desarrollador

Definición de terminado de la parte RIO: los 19 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 5 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 19 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
