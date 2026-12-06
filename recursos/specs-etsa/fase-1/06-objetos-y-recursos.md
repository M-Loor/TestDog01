## Qué se especifica

- **Parte:** OBJ · Objetos y recursos (chontaduro, palmeras, cofre, ojo de piedra, palanca)
- **Alcance:** chontaduros (caída, recogida, cosecha, comida y contador), pistas de interacción, cofre secreto, espinas de Iwia, paso secreto, ojo de piedra y palanca, tal como existen en el tutorial y la 4.1.
- **Fuera de alcance:** jaulas con perico, altar del espíritu ancestral, garza, losas y jaulas trampa (4.2–4.6).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `killE()` L1058–L1067, `eat()` L1114, `talkNpc()` L1162–L1182, `updTop()` L1252–L1257, L1320–L1325, `genLevel()` L821–L837, `hitSw()` L2911, `drawTop()` L2979–L3027.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

## Requisitos

### REQ-OBJ-001 · Chontaduro que cae de enemigos
- **EARS:** Mientras la etapa no es el tutorial, cuando muere un enemigo, el juego deberá dejar un chontaduro en su lugar con probabilidad 0,2.
- **Fuente:** `killE()` L1065 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1
  Cuando mato 100 sombras en una prueba automática
  Entonces caen entre 12 y 28 chontaduros
  ```
- **Verificación:** Automática (estadística).
- **Fidelidad:** —

### REQ-OBJ-002 · Recoger chontaduro
- **EARS:** Cuando Etsa pasa a menos de 12 px de un chontaduro en el suelo, el juego deberá sumarlo al contador (+1), mostrar el contador 3 s, sonar un seno de 880 Hz de 0,08 s y abrir el códice "Chonta y chontaduro" si es la primera vez.
- **Fuente:** `updTop()` L1320, `codex()` L593 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 0 chontaduros
  Cuando camino sobre un chontaduro
  Entonces el recuadro "x1 (R)" aparece abajo a la derecha
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-OBJ-003 · Chontaduro que se pierde
- **EARS:** Cuando un chontaduro lleva 20 s en el suelo sin recogerse, el juego deberá eliminarlo.
- **Fuente:** `updTop()` L1321 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que cae un chontaduro
  Cuando espero 20 s sin tocarlo
  Entonces desaparece
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-OBJ-004 · Aspecto del chontaduro
- **EARS:** El juego deberá dibujar el chontaduro del suelo como un cuadrado #d8401c de 4 × 4 px con una hoja #3a7a30 de 2 × 1 px encima, oscilando 1 px.
- **Fuente:** `drawTop()` L2980 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado un chontaduro en el suelo
  Cuando lo miro
  Entonces es un cuadradito rojo con una hojita verde
  ```
- **Verificación:** Manual.
- **Fidelidad:** idéntico a la Page.

### REQ-OBJ-005 · Cosechar palmera de chonta
- **EARS:** Mientras Etsa está a menos de 22 px de la base de una palmera de chonta no cosechada (que no sea la del tutorial), cuando pulsa E, el juego deberá sumar 2 chontaduros, marcar la palmera como cosechada (sin frutos), mostrar "+2 chontaduro" en #ff8a4a, sonar un seno de 700 Hz y abrir el códice "Chonta y chontaduro" si es la primera vez.
- **Fuente:** `updTop()` L1256, `drawPalm()` L974–L979 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy junto a la palmera de la orilla de la 4.1
  Cuando pulso E
  Entonces gano 2 chontaduros y la palmera ya no tiene frutos
  Cuando pulso E otra vez
  Entonces no gano nada
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal "+2 chontaduro".

### REQ-OBJ-006 · Comer chontaduro
- **EARS:** Cuando el jugador pide comer, el juego deberá: si la espera de comer no llegó a 0, no hacer nada; si no hay chontaduros, mostrar "No tienes chontaduros. Cosecha en las palmeras de chonta (E)" (táctil: "… (toca Hablar)") 2,4 s; si la vida está llena, mostrar "Ya tienes la vida llena" 1,4 s; en otro caso, restar 1 chontaduro, curar 30, fijar espera de 1 s, mostrar el contador 3 s y sonar un seno de 660 Hz.
- **Fuente:** `eat()` L1114 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 2 chontaduros y vida 40/100
  Cuando pulso R dos veces en 0,5 s
  Entonces solo como uno: quedo con 1 chontaduro y 70/100
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-OBJ-007 · Contador de chontaduros en el HUD
- **EARS:** Mientras el contador está visible (3 o 4 s tras un cambio), el juego deberá mostrar sobre el minimapa un recuadro con un chontaduro y "x{n} (R)" (táctil: "x{n}") en #ffb08a.
- **Fuente:** `hud()` L3137 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que cosecho una palmera
  Cuando miro abajo a la derecha
  Entonces leo "x2 (R)" durante 4 s
  ```
- **Verificación:** Manual.
- **Fidelidad:** recuadro de 52 × 13 px en x = 266, y = 132.

### REQ-OBJ-008 · Pista de interacción
- **EARS:** Mientras no hay capa abierta, el juego deberá mostrar 44 px sobre Etsa, en #fff6c8, la pista del objeto más cercano en este orden: personaje/objeto a < 26 px ("E: abrir cofre", "E: mover la palanca", "E: hablar"), pluma a < 14 px ("Mantén E: soplar" o "Soplando..." mientras sopla), palmera cosechable a < 22 px ("E: cosechar chontaduro") y ojo de piedra a < 80 px ("Dispara al ojo de piedra (clic o J)"); en táctil, las variantes "Toca Hablar: …", "Mantén Soplar" y "Toca Atacar mirando al ojo de piedra".
- **Fuente:** `drawTop()` L3021–L3027 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy junto a la palanca de la 4.1
  Cuando miro sobre Etsa
  Entonces leo "E: mover la palanca"
  ```
- **Verificación:** Automática (texto elegido) + Manual.
- **Fidelidad:** textos literales (ver 09).

### REQ-OBJ-009 · Cofre secreto oculto
- **EARS:** Mientras Etsa no estuvo a menos de 48 px del cofre ni llamó a Yápankam en la etapa, el juego deberá no dibujar el cofre ni su punto en el minimapa.
- **Fuente:** `updTop()` L1325, `callDove()` L1142, `drawTop()` L2984, `hud()` L3135 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1 sin llamar a Yápankam
  Cuando no me he acercado al cofre
  Entonces no lo veo en el mapa ni en el minimapa
  Cuando me acerco a menos de 48 px
  Entonces aparece con un brillo dorado
  ```
- **Verificación:** Automática.
- **Fidelidad:** cofre de 14 × 9 px #7a4a1e con tapa #a8702a y cerradura #ffd21a.

### REQ-OBJ-010 · Cofre sellado
- **EARS:** Mientras el ojo de piedra del nivel no se activó, cuando el jugador intenta abrir el cofre estando a menos de la distancia del mensaje de sellado (valor Pendiente, ver PEND-08), incluso desde fuera del anillo de espinas, el juego deberá no abrirlo y mostrar "Sellado por espinas de Iwia: dispara al ojo de piedra con la cerbatana" (táctil: "… toca Atacar mirando al ojo de piedra") 3 s, salvo durante una emboscada, en que no hará nada.
- **Fuente:** `talkNpc()` L1164; decisión de Luis 2026-12-06 (OBS-10) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que el ojo de piedra no está activado y estoy fuera del anillo de espinas, más cerca del cofre que la distancia del mensaje (valor Pendiente)
  Cuando intento abrir el cofre
  Entonces leo "Sellado por espinas de Iwia: dispara al ojo de piedra con la cerbatana" y el cofre sigue cerrado
  ```
- **Verificación:** Automática (una vez definida la distancia).
- **Fidelidad:** texto literal. En la Page el mensaje solo sale a menos de 26 px y el anillo de espinas no deja llegar. Pendiente PEND-08: la distancia, si el mensaje sale al pulsar E (como ahora) o solo por acercarse, y si la pista "E: abrir cofre" y la revelación del cofre (hoy a 48 px) cambian con esa distancia.

### REQ-OBJ-011 · Abrir el cofre
- **EARS:** Cuando el jugador abre el cofre desbloqueado, el juego deberá sumar 3 chontaduros y 25 EXP, mostrar el contador 4 s, lanzar 16 partículas doradas, sonar dos tonos triangulares (523 y 784 Hz), mostrar "¡Cofre secreto! +3 chontaduros y 25 EXP" 2,6 s y dejar el cofre abierto (#4a3018) sin brillo.
- **Fuente:** `talkNpc()` L1178 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que activé el ojo de piedra y estoy junto al cofre
  Cuando pulso E
  Entonces gano 3 chontaduros y 25 EXP y leo "¡Cofre secreto! +3 chontaduros y 25 EXP"
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-OBJ-012 · Espinas de Iwia alrededor del objetivo secreto
- **EARS:** Cuando se genera un nivel con objetivo secreto, el juego deberá colocar espinas sólidas (casilla 14) en las casillas transitables a una distancia de entre radio + 0,3 y radio + 1,3 casillas del centro de la sala secreta.
- **Fuente:** `genLevel()` L822–L825 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado el mapa de la 4.1
  Cuando reviso la sala del cofre
  Entonces está rodeada por un anillo de espinas que no se puede cruzar
  ```
- **Verificación:** Automática.
- **Fidelidad:** espinas de madera #3a2a18 con púas rojas #8a2a3a, puntos #e05a6a.

### REQ-OBJ-013 · Paso secreto disfrazado
- **EARS:** Cuando se genera un nivel con objetivo secreto (salvo ceibo y pantano), el juego deberá convertir los senderos a entre radio + 1,3 y radio + 2,3 casillas de la sala secreta en casillas transitables (16) que se dibujan como árboles con copa.
- **Fuente:** `genLevel()` L826, `paintT()` L948 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado el mapa de la 4.1
  Cuando camino por el sendero hacia el cofre
  Entonces atravieso una casilla que se ve como árbol
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-OBJ-014 · Ojo de piedra
- **EARS:** Cuando se genera un nivel con objetivo secreto, el juego deberá colocar el ojo de piedra (casilla 15, sólida) en una casilla de árbol o roca a entre 2,5 y 7 casillas del centro del anillo de espinas, a más de radio + 2 de la sala, con al menos un vecino transitable, eligiendo la más cercana a 4 casillas; si no existe ninguna, dejar las espinas abiertas desde el inicio.
- **Fuente:** `genLevel()` L827–L836 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado el mapa de la 4.1
  Cuando busco el ojo de piedra
  Entonces está a entre 2,5 y 7 casillas del anillo y se puede llegar a su lado
  ```
- **Verificación:** Automática.
- **Fidelidad:** bloque de piedra #4a4844 con hueco oscuro.

### REQ-OBJ-015 · Aspecto del ojo de piedra
- **EARS:** El juego deberá dibujar el ojo de piedra como un óvalo de 3 × 2,5 px que late en rojo antes de activarse y es #7cff7a después; y mientras Etsa está a menos de 90 px y no está activado, un aro dorado pulsante de radio 7 ± 1,5 px.
- **Fuente:** `drawMech2()` L2958–L2960 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que me acerco a 80 px del ojo de piedra
  Cuando lo miro
  Entonces tiene un aro dorado que late
  ```
- **Verificación:** Manual.
- **Fidelidad:** —

### REQ-OBJ-016 · Activar el ojo de piedra
- **EARS:** Cuando un dardo del jugador entra en la casilla del ojo de piedra (medida 8 px por debajo del dardo), el juego deberá activarlo, convertir las espinas del anillo en sendero, lanzar 16 partículas verdes, sonar dos tonos triangulares (660 y 990 Hz), fijar temblor 3 y mostrar "¡Le diste al ojo de piedra! Las espinas del paso secreto se abrieron" 3 s.
- **Fuente:** `updTop()` L1282, `hitSw()` L2911–L2916 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que disparo un dardo al ojo de piedra
  Cuando lo alcanza
  Entonces las espinas desaparecen y leo el mensaje
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-OBJ-017 · Palanca del atajo
- **EARS:** Mientras Etsa está a menos de 26 px de la palanca sin usar, cuando pulsa E, el juego deberá abrir el atajo del nivel y dibujar la palanca girada (0,9 rad en vez de −0,9 rad).
- **Fuente:** `talkNpc()` L1179, `openShortcut()` L2917–L2922, `drawTop()` L2984 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy junto a la palanca de la 4.1
  Cuando pulso E
  Entonces la palanca cambia de posición y se abre el atajo
  ```
- **Verificación:** Automática.
- **Fidelidad:** palanca: base #4a4844, palo #7a5228, mango #b5201c.

### REQ-OBJ-018 · Signo de exclamación
- **EARS:** Mientras la palanca o la paloma del tutorial no fueron usadas, el juego deberá dibujar un "!" #ffd21a 40 px sobre él, oscilando ±2 px.
- **Fuente:** `drawTop()` L2984 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que veo la palanca sin usar
  Cuando la miro
  Entonces tiene un "!" amarillo encima que sube y baja
  ```
- **Verificación:** Manual.
- **Fidelidad:** el cofre no lleva "!".

## Propiedades e invariantes

- **P-OBJ-01 (acotación):** el contador de chontaduros nunca es negativo.
- **P-OBJ-02 (seguridad):** en el tutorial ningún enemigo deja chontaduro.
- **P-OBJ-03 (seguridad):** cada palmera se cosecha como máximo una vez por intento de etapa.
- **P-OBJ-04 (causalidad):** el cofre solo se abre después de activar el ojo de piedra (o si el nivel no tiene ojo).

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Probabilidad de chontaduro por enemigo | 0,2 (0 en tutorial) | prob. | L1065 | Vigente |
| Radio para recoger | 12 | px | L1320 | Vigente |
| Vida del chontaduro en el suelo | 20 | s | L1321 | Vigente |
| Cosecha por palmera | +2 | chontaduros | L1256 | Vigente |
| Radio para cosechar | 22 desde la base (x, y + 12) | px | L1256 | Vigente |
| Curación por chontaduro | 30 | puntos | L1114 | Vigente |
| Espera entre comidas | 1 | s | L1114 | Vigente |
| Contador visible | 3 (comer/recoger), 4 (cosecha/cofre) | s | L1114, L1256, L1178 | Vigente |
| Radio de interacción con personajes y objetos | 26 | px | L1255 | Vigente |
| Radio para ver el cofre | 48 | px | L1325 | Vigente |
| Distancia del mensaje de sellado | Pendiente (PEND-08; la Page usa 26 px, igual que abrir el cofre) | px | L1164, L1255; decisión OBS-10 | Pendiente de reflejar en el prototipo |
| Recompensa del cofre | +3 chontaduros, +25 EXP | — | L1178 | Vigente |
| Anillo de espinas | radio + 0,3 a radio + 1,3 | casillas | L825 | Vigente |
| Paso secreto | radio + 1,3 a radio + 2,3 (sobre sendero) | casillas | L826 | Vigente |
| Distancia del ojo de piedra | 2,5–7 del anillo, preferida 4; > radio + 2 de la sala | casillas | L831–L833 | Vigente |
| Pista del ojo de piedra | 80 | px | L3026 | Vigente |
| Aro del ojo de piedra | 90 | px | L2959 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Cosechar y comer | Se entiende que la palmera da 2 y comer cura 30 | El jugador no sabe para qué sirve el chontaduro |
| Ritmo | Buscar el cofre secreto | Es opcional y no frena el avance | El jugador se atasca buscándolo |
| Dificultad | Acertar al ojo de piedra | Se acierta en ≤ 3 disparos | Hacen falta más de 3 disparos |
| Legibilidad | Pistas sobre Etsa | Se leen y dicen qué tecla usar | Se tapan con otros textos |

## Checklist de fidelidad al prototipo

- [ ] Chontaduro, palmera, cofre, palanca y ojo de piedra con el mismo dibujo.
- [ ] Textos de pista, sellado y cofre literales.
- [ ] Cofre oculto hasta acercarse o llamar a Yápankam.
- [ ] Anillo de espinas y paso secreto en las mismas casillas.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-OBJ-001 | `killE()` L1065 | Gherkin REQ-OBJ-001 | P-OBJ-02 | Automática |
| REQ-OBJ-002 | `updTop()` L1320, `codex()` L593 | Gherkin REQ-OBJ-002 | P-OBJ-01 | Automática |
| REQ-OBJ-003 | `updTop()` L1321 | Gherkin REQ-OBJ-003 | — | Automática |
| REQ-OBJ-004 | `drawTop()` L2980 | Gherkin REQ-OBJ-004 | — | Manual |
| REQ-OBJ-005 | `updTop()` L1256, `drawPalm()` L974–L979 | Gherkin REQ-OBJ-005 | P-OBJ-03 | Automática |
| REQ-OBJ-006 | `eat()` L1114 | Gherkin REQ-OBJ-006 | P-OBJ-01 | Automática |
| REQ-OBJ-007 | `hud()` L3137 | Gherkin REQ-OBJ-007 | — | Manual |
| REQ-OBJ-008 | `drawTop()` L3021–L3027 | Gherkin REQ-OBJ-008 | — | Ambas |
| REQ-OBJ-009 | `updTop()` L1325, `callDove()` L1142, `drawTop()` L2984, `hud()` L3135 | Gherkin REQ-OBJ-009 | — | Automática |
| REQ-OBJ-010 | `talkNpc()` L1164; decisión de Luis 2026-12-06 (OBS-10) | Gherkin REQ-OBJ-010 | P-OBJ-04 | Automática |
| REQ-OBJ-011 | `talkNpc()` L1178 | Gherkin REQ-OBJ-011 | P-OBJ-04 | Automática |
| REQ-OBJ-012 | `genLevel()` L822–L825 | Gherkin REQ-OBJ-012 | P-OBJ-04 | Automática |
| REQ-OBJ-013 | `genLevel()` L826, `paintT()` L948 | Gherkin REQ-OBJ-013 | — | Automática |
| REQ-OBJ-014 | `genLevel()` L827–L836 | Gherkin REQ-OBJ-014 | — | Automática |
| REQ-OBJ-015 | `drawMech2()` L2958–L2960 | Gherkin REQ-OBJ-015 | — | Manual |
| REQ-OBJ-016 | `updTop()` L1282, `hitSw()` L2911–L2916 | Gherkin REQ-OBJ-016 | P-OBJ-04 | Automática |
| REQ-OBJ-017 | `talkNpc()` L1179, `openShortcut()` L2917–L2922, `drawTop()` L2984 | Gherkin REQ-OBJ-017 | — | Automática |
| REQ-OBJ-018 | `drawTop()` L2984 | Gherkin REQ-OBJ-018 | — | Manual |

## Certificación del desarrollador

Definición de terminado de la parte OBJ: los 18 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 4 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 18 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
