## Qué se especifica

- **Parte:** AVE · Aves, plumas y Yápankam
- **Alcance:** datos de las 10 aves, plumas, soplido, revivir, cantos, amuleto, llamadas a Yápankam en la vista desde arriba, contador de aves y pantalla "Mis aves", en las etapas 1 a 4.1.
- **Fuera de alcance:** efectos de los dones en juego (escudo del guacamayo, defensa del mirlo, etc., activos desde 4.2), aves acompañantes (halcón, eufonia, hoacín), garza, ayuda de Yápankam en la pelea lateral.
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): `AB` L59–L69, `BC` L426, `chirp()` L492–L505, `revive()` L1147–L1160, `callDove()` L1128–L1146, `shortcut()` L1117–L1127, `drawOverlays()` L3507–L3524.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.
- **Convención:** "L####" es el número de línea del código de la Page tal como lo devuelve ReadCanvas el 2026-12-06. Verificación "Automática" = prueba automatizada en Godot (unitaria o de integración); "Manual" = una persona jugando o mirando la pantalla.

### Datos de las aves (copiados literalmente de `AB`, L59–L69; colores `BC`, L426)
| Clave | Nombre común | Nombre científico | Don (a) | Texto del don (d) | Colores (cuerpo, ala, acento) | Origen (L57, L3267) |
|---|---|---|---|---|---|---|
| guacamayo | Guacamayo azul y amarillo | Ara ararauna | Escudo de plumas | Escudo de plumas: aguanta 3 golpes | #2a6ad8, #1d4fb0, #ffc21a | Especie real; don inventado |
| mirlo | Mirlo piconegro | Turdus ignobilis | Defensa | Defensa: recibes 25% menos daño | #7a5a3a, #5a4028, #a8865e | Especie real; don inventado |
| vencejo | Vencejo de morete | Tachornis squamata | Velocidad | Te mueves 20% más rápido | #4a423c, #2e2824, #8a8078 | Especie real; don inventado |
| ermitano | Ermitaño piquigrande | Phaethornis malaris | Dash | Dash desbloqueado: Espacio o Shift | #6a7a3a, #4a5a28, #e8d8b8 | Especie real; don inventado |
| carpintero | Carpintero crestirrojo | Campephilus melanoleucos | Velocidad de ataque | Atacas y recargas más rápido | #1a1a1a, #2a2a2a, #e02a1a | Especie real; don inventado |
| halcon | Halcón cazamurciélagos | Falco rufigularis | Ave cazadora | Vuela contigo y ataca sola | #2a2a36, #1a1a24, #c0502a | Especie real; don inventado |
| eufonia | Eufonia ventrinaranja | Euphonia xanthogaster | Frutos que curan | Te cura con frutos si te hieren | #1a2448, #141a38, #ffb21a | Especie real; don inventado |
| tucan | Tucán goliblanco | Ramphastos tucanus | Ataque | Ataque: tu daño sube 25% | #141418, #22222a, #f4f4ee | Especie real; don inventado |
| hoacin | Hoacín | Opisthocomus hoazin | Olor que frena | Su olor frena enemigos; vas ágil | #7a5230, #b0602a, #e8c070 | Especie real; don inventado |
| paloma | Yápankam, la paloma (códice L155: Paloma Ventriblanca, Columba cayennensis) | — | — | — | #e8e8ee, #b8bcc8, #e07a8a | De la leyenda (Yápankam cuenta la verdad); el amuleto y su ayuda son inventados (L3267) |
| perico | (ave de práctica del tutorial, sin nombre propio) | — | — | — | #4ac04a, #2a4ad8, #ffd21a | Del juego (no está en `AB`) |

En las etapas 1 a 4.1 solo se pueden revivir el perico (tutorial), el guacamayo y el mirlo (4.1). Los dones se otorgan al llegar al campamento de la 4.1 y empiezan a actuar desde la 4.2 (fuera de alcance); aquí se especifican sus datos y textos, no sus efectos.

## Requisitos

### REQ-AVE-001 · Plumas de la 4.1
- **EARS:** Cuando empieza la 4.1, el juego deberá colocar la pluma del guacamayo azul y amarillo en el centro de la sala 4 y la del mirlo piconegro en el centro de la sala 8 del mapa.
- **Fuente:** `loadLevel()` L1001, `LV.b1.f = [4, 8]` L106, `STAGES[3].sp` L74 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que entro a la 4.1
  Cuando reviso las plumas
  Entonces hay 2: guacamayo en la casilla (29, 10) y mirlo en la casilla (50, 4)
  ```
- **Verificación:** Automática.
- **Fidelidad:** plumas con los colores del guacamayo y del mirlo.

### REQ-AVE-002 · Aspecto de la pluma
- **EARS:** Mientras una pluma no fue revivida, el juego deberá dibujar bajo ella un brillo ovalado de 9 × 7 px rgba(255,240,180, 0,25 ± 0,1) y la pluma con los 3 colores de su especie, inclinada −0,6 ± 0,15 rad, oscilando 1,5 px, que se eleva hasta 4 px y tiembla mientras se sopla.
- **Fuente:** `drawTop()` L2979, `featherIco()` L451–L455 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy cerca de la pluma del guacamayo
  Cuando la miro
  Entonces es azul y amarilla, brilla y se mece
  ```
- **Verificación:** Manual.
- **Fidelidad:** idéntica a la Page.

### REQ-AVE-003 · Soplar la pluma
- **EARS:** Mientras Etsa está a menos de 14 px de una pluma no revivida y no está en dash, cuando el jugador mantiene E (o Soplar), el juego deberá aumentar el progreso de soplido en dt / 1,2, lanzar partículas de aliento #e8f4ff hacia la pluma y sonar un ruido que sube de tono cada sexto del progreso.
- **Fuente:** `updTop()` L1253–L1262 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy sobre la pluma del mirlo
  Cuando mantengo E 1,2 s
  Entonces el progreso llega a 1 y el ave revive
  ```
- **Verificación:** Automática.
- **Fidelidad:** tiempo de soplido 1,2 s.

### REQ-AVE-004 · Progreso visible y pérdida al soltar
- **EARS:** Mientras el progreso de una pluma es > 0, el juego deberá dibujar un arco #fff6c8 de radio 5 px, 26 px sobre la pluma, proporcional al progreso; y cuando el jugador deja de soplar, bajar el progreso de cada pluma a razón de 1 por segundo hasta 0.
- **Fuente:** `drawTop()` L2979, `updTop()` L1263 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que soplé la pluma hasta la mitad
  Cuando suelto E 0,3 s
  Entonces el arco baja al 25 %
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-AVE-005 · Revivir un ave
- **EARS:** Cuando el progreso de una pluma llega a 1, el juego deberá marcarla revivida, sumar 1 a las aves revividas, dar 20 EXP, lanzar 26 partículas con los colores del ave, un anillo claro de radio 40 px de 0,3 s, hacer volar al ave hacia arriba durante 1,6 s, fijar temblor 3, sonar su canto y un seno de PEN[revividas % 8] × 2 Hz de 0,6 s.
- **Fuente:** `revive()` L1147–L1154 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que termino de soplar la pluma del guacamayo
  Cuando revive
  Entonces un guacamayo sale volando, suena su canto y gano 20 EXP
  ```
- **Verificación:** Automática (estado) + Manual (efectos).
- **Fidelidad:** —

### REQ-AVE-006 · Mensaje al revivir
- **EARS:** Cuando revive un ave, el juego deberá mostrar: si es una especie nueva de la etapa que Etsa aún no tiene, "¡{nombre} revivió! Al final del nivel te dará: {don}" 3,4 s; si es perico, "¡Un perico vuelve a volar!" 2 s; en otro caso, "¡Un {nombre en minúsculas} vuelve a volar!" 2 s.
- **Fuente:** `revive()` L1155–L1158 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que revivo el guacamayo en la 4.1
  Cuando aparece el mensaje
  Entonces leo "¡Guacamayo azul y amarillo revivió! Al final del nivel te dará: Escudo de plumas"
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-AVE-007 · Bono de la ronda de recortes
- **EARS:** Mientras la etapa es la 4.1, cuando se revive la última pluma obligatoria, el juego deberá sumar además 1 ave revivida y 20 EXP.
- **Fuente:** `CUTF` L97–L98, `revive()` L1150 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que revivo las 2 plumas de la 4.1
  Cuando reviso los contadores
  Entonces las aves revividas subieron 3 y gané 60 EXP por plumas
  ```
- **Verificación:** Automática.
- **Fidelidad:** compensa la pluma quitada en la ronda de recortes (comentario de la Page).

### REQ-AVE-008 · Se abre la salida
- **EARS:** Mientras la etapa es un nivel (4.1), cuando todas las plumas obligatorias están revividas, el juego deberá abrir la salida y, 1,2 s después, mostrar "¡El sendero de luz se abrió! Sigue la flecha hasta la salida" 3,2 s.
- **Fuente:** `revive()` L1159 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que revivo la segunda pluma de la 4.1
  Cuando pasan 1,2 s
  Entonces leo el mensaje y el cartel superior dice "¡A la salida!"
  ```
- **Verificación:** Automática.
- **Fidelidad:** texto literal.

### REQ-AVE-009 · Canto de cada especie
- **EARS:** Cuando el juego hace cantar a un ave, deberá reproducir el patrón de tonos de su especie según la tabla de cantos.
- **Fuente:** `chirp()` L492–L505 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que revivo un mirlo
  Cuando suena su canto
  Entonces son 3 senos rápidos de 1600, 1900 y 1500 Hz
  ```
- **Verificación:** Manual.
- **Fidelidad:** cantos reconocibles iguales a la Page.

### REQ-AVE-010 · Amuleto de Yápankam
- **EARS:** Cuando termina la animación del amuleto en la cinemática La verdad, o se salta esa cinemática sin tenerlo, el juego deberá dar el amuleto a Etsa y fijar en 3 las llamadas a Yápankam.
- **Fuente:** `amuFinish()` L659–L671, `endCine()` L695 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que salto con Tab la cinemática La verdad
  Cuando empieza la 4.1
  Entonces tengo el amuleto y 3 llamadas
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-AVE-011 · Llamar a Yápankam sin amuleto o sin llamadas
- **EARS:** Cuando el jugador llama a Yápankam, el juego deberá mostrar "Aún no tienes el amuleto de Yápankam" 1,8 s si no tiene el amuleto, o "Ya llamaste a Yápankam tres veces" 2 s si le quedan 0 llamadas, sin otro efecto.
- **Fuente:** `callDove()` L1129–L1130 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en el tutorial sin amuleto
  Cuando pulso V
  Entonces leo "Aún no tienes el amuleto de Yápankam"
  ```
- **Verificación:** Automática.
- **Fidelidad:** textos literales.

### REQ-AVE-012 · Ayuda de Yápankam en la vista desde arriba
- **EARS:** Cuando el jugador llama a Yápankam con amuleto y llamadas, el juego deberá restar 1 llamada, curar 40, borrar los proyectiles enemigos, eliminar los monstruitos a menos de 240 px, aturdir 4 s y dañar con base 60 a los demás enemigos a menos de 160 px, dibujar un anillo claro de radio 160 px de 0,6 s, fijar temblor 6 y sonar el canto de la paloma y tres tonos triangulares (523, 659 y 784 Hz).
- **Fuente:** `callDove()` L1131–L1141 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 3 llamadas, 50/100 de vida y una sombra a 100 px
  Cuando pulso V
  Entonces tengo 2 llamadas, 90/100 de vida y la sombra queda aturdida y dañada
  ```
- **Verificación:** Automática.
- **Fidelidad:** "Intervención Divina" de la Page.

### REQ-AVE-013 · Mensaje tras la ayuda
- **EARS:** Cuando Yápankam ayuda, el juego deberá mostrar 3 s "Yápankam te ayudó. Te quedan {n} llamadas." si quedan 2, "Yápankam te ayudó. Te queda 1 llamada." si queda 1 y "Yápankam te ayudó. Ya no te quedan llamadas." si quedan 0.
- **Fuente:** `callDove()` L1145 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo 2 llamadas
  Cuando llamo a Yápankam
  Entonces leo "Yápankam te ayudó. Te queda 1 llamada."
  ```
- **Verificación:** Automática.
- **Fidelidad:** decisión de diseño: Luis pidió que se entienda qué "queda".

### REQ-AVE-014 · Revelación de 12 s
- **EARS:** Mientras dura la ayuda de Yápankam (12 s), el juego deberá dibujar a Yápankam grande (escala 2) junto a Etsa entrando y saliendo en 0,8 s, flechas #ffd21a hacia cada pluma pendiente, #5ae8d0 hacia el cofre sin abrir y #ff8a4a hacia el ojo de piedra sin activar (un triángulo que oscila 2 px, 28–34 px sobre el objetivo si está en pantalla; un triángulo en el borde apuntando hacia él si no), y los puntos del camino abierto pulsando en rgba(255,246,200).
- **Fuente:** `callDove()` L1132, `drawTop()` L3033–L3041 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llamé a Yápankam en la 4.1
  Cuando miro la pantalla los siguientes 12 s
  Entonces veo flechas amarillas a las plumas, una flecha cian al cofre y una naranja al ojo de piedra
  ```
- **Verificación:** Manual.
- **Fidelidad:** idéntico a la Page.

### REQ-AVE-015 · Camino abierto por Yápankam
- **EARS:** Mientras la etapa es un nivel, cuando Yápankam ayuda, el juego deberá trazar una línea recta en casillas desde Etsa hasta la pluma pendiente más cercana (o la salida si no quedan) y convertir en sendero cada casilla sólida de los bloques de 2 × 2 casillas de esa línea dentro del mapa, salvo las espinas de Iwia (casilla 14) y el ojo de piedra (casilla 15), quitando sus copas, y revelar el cofre.
- **Fuente:** `shortcut()` L1117–L1127, `callDove()` L1142–L1143; decisión de Luis 2026-12-06 (OBS-13, OBS-18) · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que entre Etsa y la pluma del mirlo hay árboles
  Cuando llamo a Yápankam
  Entonces se abre un sendero recto entre los árboles hacia la pluma
  Dado que la línea hacia la salida cruza el anillo de espinas del cofre y el ojo de piedra no está activado
  Cuando llamo a Yápankam
  Entonces las casillas de espinas siguen siendo sólidas, el anillo sigue cerrado y la casilla del ojo de piedra (15) no se convierte en sendero
  ```
- **Verificación:** Automática.
- **Fidelidad:** la Page convierte en sendero todas las casillas sólidas (3, 4, 6, 14, 15, 17). El juego final deja intactas las espinas (14) y el ojo de piedra (15). Palmeras (6): como la Page (se abren). Decisión de Luis 2026-12-06, OBS-13 y OBS-18.

### REQ-AVE-016 · Ranura V del HUD
- **EARS:** El juego deberá dibujar la ranura "V" del HUD con el icono de la paloma a opacidad completa si Etsa tiene el amuleto y le quedan llamadas, y al 35 % en otro caso.
- **Fuente:** `hud()` L3123–L3124 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que usé las 3 llamadas
  Cuando miro el HUD
  Entonces el icono de la paloma está apagado
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-AVE-017 · Contador de aves
- **EARS:** El juego deberá contar las aves como el número de especies rescatadas más 1 si Etsa tiene el amuleto, sobre 10.
- **Fuente:** `birdCount()` L586 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que tengo el amuleto y rescaté guacamayo y mirlo
  Cuando abro la pausa
  Entonces leo "Mis aves 3/10"
  ```
- **Verificación:** Automática.
- **Fidelidad:** —

### REQ-AVE-018 · Pantalla "Mis aves"
- **EARS:** Cuando el jugador elige "Mis aves" en la pausa, el juego deberá mostrar "MIS AVES", "Aves {n}/10" y "Pág. {p}/2", con la paloma y las 9 especies en orden, 5 por página; cada ave rescatada con su dibujo, su nombre en #ffd27a y su don en #a8e8b0 (el texto del don si empieza con el nombre del don, o "{don}: {texto}" si no); cada ave no rescatada como silueta con "?", "???" y "Sopla su pluma para rescatarla" (paloma: "Sigue la historia para conocerla"); y la paloma rescatada como "Yápankam, la paloma" y "Llamadas a Yápankam: {n} de 3".
- **Fuente:** `drawOverlays()` L3507–L3524 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la 4.1 con el amuleto, 2 llamadas y sin especies
  Cuando abro "Mis aves"
  Entonces la primera fila dice "Yápankam, la paloma" y "Llamadas a Yápankam: 2 de 3"
  Y las otras 4 filas de la página 1 dicen "???"
  ```
- **Verificación:** Automática (textos) + Manual.
- **Fidelidad:** en táctil el ermitaño dice "Dash desbloqueado: botón Dash".

### REQ-AVE-019 · Navegar "Mis aves"
- **EARS:** Mientras está abierta "Mis aves", el juego deberá ir a la página 1 con ←/A o "◂ Ant.", a la página 2 con →/D o "Sig. ▸", y volver a la pausa con "Mis aves" seleccionado con Enter, Esc, P, Retroceso o "Volver"; y mostrar "←/→ página · Enter o Esc: volver" si no es táctil.
- **Fuente:** `updOverlay()` L3551–L3554, `drawOverlays()` L3520–L3524 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la página 1 de "Mis aves"
  Cuando pulso →
  Entonces veo "Pág. 2/2" con carpintero, halcón, eufonia, tucán y hoacín
  ```
- **Verificación:** Automática.
- **Fidelidad:** botón de página apagado (#4a4038) en el extremo.

### REQ-AVE-020 · Códices de la paloma y las aves al entrar a la 4.1
- **EARS:** Cuando empieza la 4.1, el juego deberá encolar el códice "Yápankam, la paloma" si Etsa tiene el amuleto y el códice "Las aves y sus dones" si ya rescató alguna especie, cada uno solo la primera vez en la partida.
- **Fuente:** `loadLevel()` L1034, `codex()` L593 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que llego a la 4.1 jugando desde el título
  Cuando termina el cartel de entrada
  Entonces se abren los códices pendientes del tutorial y luego "Yápankam, la paloma"
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver 09 para el texto de cada códice.

## Propiedades e invariantes

- **P-AVE-01 (acotación):** en la 4.1 hay exactamente 2 plumas obligatorias.
- **P-AVE-02 (acotación):** 0 ≤ progreso de soplido ≤ 1.
- **P-AVE-03 (seguridad):** una pluma revivida no se puede volver a soplar ni da EXP otra vez.
- **P-AVE-04 (causalidad):** la salida de la 4.1 solo se abre después de revivir todas las plumas obligatorias.
- **P-AVE-05 (acotación):** 0 ≤ llamadas a Yápankam ≤ 3 en toda la partida; sin amuleto, 0 efecto.
- **P-AVE-06 (causalidad):** cada ayuda de Yápankam resta exactamente 1 llamada.
- **P-AVE-07 (seguridad):** la ayuda de Yápankam nunca convierte en sendero una casilla de espinas de Iwia (14) ni el ojo de piedra (15); el anillo del cofre solo se abre al activar el ojo de piedra.

## Tabla de valores de ajuste

| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Radio para soplar | 14 | px | L1253 | Vigente |
| Tiempo de soplido | 1,2 | s | L1259 | Vigente |
| Pérdida al soltar | 1 por s | progreso | L1263 | Vigente |
| EXP por pluma | 20 | EXP | L1149 | Vigente |
| Bono última pluma 4.1 (CUTF) | +1 revivida, +20 EXP | — | L98, L1150 | Vigente |
| Retraso mensaje salida | 1,2 s; dura 3,2 s | s | L1159 | Vigente |
| Vuelo del ave revivida | 1,6 s; vy inicial −60 px/s, acelera −30 px/s²; vx ±30 | — | L1153, L1330 | Vigente |
| Llamadas a Yápankam | 3 por partida | — | L662, L695 | Vigente |
| Curación de Yápankam | 40 | puntos | L1139 | Vigente |
| Radio para eliminar monstruitos | 240 | px | L1140 | Vigente |
| Radio de aturdir y dañar | 160 px; 4 s; base 60 | — | L1140 | Vigente |
| Revelación | 12 | s | L1132 | Vigente |
| Entrada/salida de la paloma grande | 0,8 | s | L3035 | Vigente |
| Canto guacamayo | sierra 900 Hz 0,18 s −400 + sierra 800 Hz 0,16 s −350 a +0,2 s | — | L494 | Vigente |
| Canto mirlo | seno 1600 (+300) 0,1 s; 1900 (−400) 0,12 s a +0,12; 1500 (+200) 0,14 s a +0,26 | — | L495 | Vigente |
| Canto vencejo | 4 cuadradas 3200 + 120·i Hz, 0,04 s, cada 0,05 s | — | L496 | Vigente |
| Canto ermitaño | seno 4000 y 4200 Hz 0,05 s −800, separados 0,12 s | — | L497 | Vigente |
| Canto carpintero | 6 ruidos 1800 Hz 0,03 s cada 0,045 s | — | L498 | Vigente |
| Canto halcón | 4 sierras 2200 Hz 0,07 s −300 cada 0,09 s | — | L499 | Vigente |
| Canto eufonia | seno 2600 (−600) 0,08 s + 2400 (−500) 0,1 s a +0,11 | — | L500 | Vigente |
| Canto tucán | triángulo 700 y 650 Hz 0,12 s −200, separados 0,15 s | — | L501 | Vigente |
| Canto hoacín | ruido 500 Hz 0,35 s + sierra 200 Hz 0,3 s −60 | — | L502 | Vigente |
| Canto paloma | seno 520 Hz 0,2 s −80 + seno 480 Hz 0,3 s −60 a +0,25 | — | L503 | Vigente |
| Canto perico (y otros) | cuadrada 1300 Hz 0,1 s −300 + 1000 Hz 0,14 s −200 a +0,12 | — | L504 | Vigente |

## Prueba jugable manual

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | Revivir un ave | El momento se siente especial (canto, plumas, vuelo) | Pasa desapercibido |
| Ritmo | Soplar con monstruitos cerca | Se puede soplar si se limpian antes los monstruitos | Imposible soplar sin recibir daño |
| Dificultad | Uso de Yápankam | El jugador entiende que son 3 llamadas para toda la aventura y que el camino no abre el anillo de espinas ni el ojo de piedra | Las gasta sin saber que no vuelven, o abre el cofre sin disparar al ojo de piedra |
| Legibilidad | "Mis aves" | Se entiende qué ave falta y qué da cada una | Textos cortados o confusos |

## Checklist de fidelidad al prototipo

- [ ] Plumas en las mismas salas y con los mismos colores.
- [ ] Tiempo de soplido 1,2 s y arco de progreso idénticos.
- [ ] Mensajes de revivir y de salida literales.
- [ ] Cantos idénticos por especie.
- [ ] Ayuda de Yápankam con los mismos efectos, textos y flechas.
- [ ] El camino de Yápankam no abre espinas ni el ojo de piedra; las palmeras sí, como en la Page.
- [ ] "Mis aves" con los mismos textos, orden y páginas.

## Trazabilidad

| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-AVE-001 | `loadLevel()` L1001, `LV.b1.f = [4, 8]` L106, `STAGES[3].sp` L74 | Gherkin REQ-AVE-001 | P-AVE-01 | Automática |
| REQ-AVE-002 | `drawTop()` L2979, `featherIco()` L451–L455 | Gherkin REQ-AVE-002 | — | Manual |
| REQ-AVE-003 | `updTop()` L1253–L1262 | Gherkin REQ-AVE-003 | P-AVE-02 | Automática |
| REQ-AVE-004 | `drawTop()` L2979, `updTop()` L1263 | Gherkin REQ-AVE-004 | P-AVE-02 | Automática |
| REQ-AVE-005 | `revive()` L1147–L1154 | Gherkin REQ-AVE-005 | P-AVE-03 | Ambas |
| REQ-AVE-006 | `revive()` L1155–L1158 | Gherkin REQ-AVE-006 | — | Automática |
| REQ-AVE-007 | `CUTF` L97–L98, `revive()` L1150 | Gherkin REQ-AVE-007 | — | Automática |
| REQ-AVE-008 | `revive()` L1159 | Gherkin REQ-AVE-008 | P-AVE-04 | Automática |
| REQ-AVE-009 | `chirp()` L492–L505 | Gherkin REQ-AVE-009 | — | Manual |
| REQ-AVE-010 | `amuFinish()` L659–L671, `endCine()` L695 | Gherkin REQ-AVE-010 | P-AVE-05 | Automática |
| REQ-AVE-011 | `callDove()` L1129–L1130 | Gherkin REQ-AVE-011 | P-AVE-05 | Automática |
| REQ-AVE-012 | `callDove()` L1131–L1141 | Gherkin REQ-AVE-012 | P-AVE-06 | Automática |
| REQ-AVE-013 | `callDove()` L1145 | Gherkin REQ-AVE-013 | — | Automática |
| REQ-AVE-014 | `callDove()` L1132, `drawTop()` L3033–L3041 | Gherkin REQ-AVE-014 | — | Manual |
| REQ-AVE-015 | `shortcut()` L1117–L1127, `callDove()` L1142–L1143; decisión de Luis 2026-12-06 (OBS-13, OBS-18) | Gherkin REQ-AVE-015 | P-AVE-06, P-AVE-07 | Automática |
| REQ-AVE-016 | `hud()` L3123–L3124 | Gherkin REQ-AVE-016 | — | Automática |
| REQ-AVE-017 | `birdCount()` L586 | Gherkin REQ-AVE-017 | P-ALC-02 | Automática |
| REQ-AVE-018 | `drawOverlays()` L3507–L3524 | Gherkin REQ-AVE-018 | — | Ambas |
| REQ-AVE-019 | `updOverlay()` L3551–L3554, `drawOverlays()` L3520–L3524 | Gherkin REQ-AVE-019 | — | Automática |
| REQ-AVE-020 | `loadLevel()` L1034, `codex()` L593 | Gherkin REQ-AVE-020 | — | Automática |

## Certificación del desarrollador

Definición de terminado de la parte AVE: los 20 requisitos tienen su criterio ejecutado y en "pasa" (un caso no probado no cuenta como pasa), las 7 propiedades se cumplen en las pruebas automáticas, el checklist de fidelidad está completo comparando lado a lado con la Page, y la prueba jugable manual pasó. 

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 20 |
| Pendientes abiertos que afectan esta parte | |
| Firma | |
