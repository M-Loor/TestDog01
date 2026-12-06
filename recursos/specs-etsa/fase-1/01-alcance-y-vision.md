## Qué se especifica

- **Parte:** ALC · Alcance y visión del juego "Etsa y el demonio Iwia", secciones 1 a 4.1.
- **Alcance:** la secuencia jugable desde la pantalla de título hasta el campamento que sigue a la 4.1 (cinemática 1 "Pesadilla", 2 "Tutorial: tras la paloma", cinemática 3 "La verdad", 4.1 "Baja: Río crecido" y su campamento), la separación entre lo que viene de la leyenda shuar y lo inventado para el juego, y los textos de origen que el juego muestra.
- **Fuera de alcance:** 4.2 a 4.6, mini jefe Jaguar de Sombra, cinemática 5, pelea con Iwia, final y créditos, dash del ermitaño, Soplo del Sol (ver 00-indice.md).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714): constantes `STAGES`, `CREDITS`, `INFO`, `CODEX`, cabecera del archivo (L7–L12). Decisiones: conversación del bot Juegos · Leyendas.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.

### Visión en una línea
Juego de acción y aventura 2D en pixel art (vista desde arriba en 4.1), basado en la leyenda shuar "Etsa y el demonio Iwia": Etsa, criado por Iwia, descubre por la paloma Yápankam que Iwia mató a sus padres y se come a las aves, y empieza a revivirlas soplando sus plumas.

### Plataforma objetivo
El prototipo se declara "prototipo completo de referencia (para portar a Godot 4.3)" (L8). La conversación de diseño confirma: el juego final se construye en Godot 4.3 o superior con GDScript; el prototipo HTML es la referencia de cómo se ve y se comporta.

Decisión de Luis 2026-12-06 (PEND-04): esta entrega sale en escritorio, web y celular táctil, y los requisitos táctiles se certifican en esta entrega (no se dejan para después). Decisión de Luis 2026-12-06 (PEND-01, PEND-03): el juego tiene un build de depuración (con ganchos de prueba y "Elegir sección") y un build de release (sin ninguno de los dos).

## Requisitos

### REQ-ALC-001 · Secuencia de etapas en alcance
- **EARS:** Cuando el jugador elige "Jugar" en el título, el juego deberá ejecutar en este orden las etapas "1. Pesadilla (cinemática)", "2. Tutorial: tras la paloma", "3. La verdad (cinemática)", "4.1 Baja: Río crecido" y el campamento posterior a la 4.1.
- **Fuente:** `STAGES` L70–L74, `completeStage()` L632–L644 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que estoy en la pantalla de título
  Cuando elijo "Jugar" y completo cada etapa sin saltar nada
  Entonces veo en orden: cinemática Pesadilla, tutorial, cinemática La verdad, nivel 4.1 y la pantalla "Campamento"
  Y al elegir "Continuar" en el campamento el juego intenta cargar la etapa "4.2 Baja: La cueva"
  ```
- **Verificación:** Ambas (prueba automática de transición de estados + recorrido manual).
- **Fidelidad:** el orden y los nombres coinciden con la lista de "Elegir sección" de la Page.

### REQ-ALC-002 · Nombres de etapa literales
- **EARS:** El juego deberá usar para las etapas en alcance exactamente los nombres "1. Pesadilla (cinemática)", "2. Tutorial: tras la paloma", "3. La verdad (cinemática)" y "4.1 Baja: Río crecido".
- **Fuente:** `STAGES[0..3].n` L71–L74 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que abro "Elegir sección" (build de depuración) o la pausa dentro de una etapa en alcance
  Cuando leo el nombre de la etapa
  Entonces el texto coincide carácter por carácter con la tabla de valores de este archivo
  ```
- **Verificación:** Automática (comparación de cadenas).
- **Fidelidad:** el menú de pausa muestra "Etapa: 4.1 Baja: Río crecido" en la 4.1.

### REQ-ALC-003 · Lo que viene de la leyenda
- **EARS:** El juego deberá presentar como "DE LA LEYENDA" solo estos hechos: "Iwia mató a los padres de Etsa y lo crio como suyo.", "Iwia se comía a las aves; Etsa las cazaba para él.", "La paloma Yápankam le contó la verdad.", "Etsa revivió a las aves soplando sus plumas.", "Etsa venció a Iwia.".
- **Fuente:** `CREDITS` L260, `INFO[1]` L3267 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que abro "Leyenda e invención" desde el título
  Cuando leo el bloque de la tradición shuar
  Entonces solo aparecen como leyenda: la muerte de los padres, la crianza por Iwia, que Iwia comía las aves que Etsa cazaba, que Yápankam contó la verdad, que Etsa revivió las aves soplando sus plumas y que venció a Iwia
  ```
- **Verificación:** Manual (revisión de textos) + Automática (comparación de cadenas de INFO[1]).
- **Fidelidad:** texto literal de la página "LEYENDA E INVENCIÓN" (ver 10-flujo-menus-y-cinematicas.md).

### REQ-ALC-004 · Lo inventado para el juego
- **EARS:** El juego deberá tratar como invento del juego, y no atribuirlos a la leyenda: la pesadilla, los años que pasan, las regiones, el Jaguar de Sombra, los enemigos y monstruitos, la garza, el espíritu ancestral, el Soplo del Sol, el amuleto y la ayuda de la paloma, y los dones y la ayuda de cada ave.
- **Fuente:** `CREDITS` L260 ("INVENTADO PARA EL JUEGO"), `INFO[1]` L3267, `CODEX.aves.g` L156 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que reviso todos los textos visibles de las etapas 1 a 4.1
  Cuando un texto describe la pesadilla, el amuleto, la ayuda de Yápankam, los enemigos o los dones de las aves
  Entonces ese texto no afirma que provenga de la leyenda shuar
  ```
- **Verificación:** Manual.
- **Fidelidad:** en la Page la página "LEYENDA E INVENCIÓN" lista: "Inventado: pesadilla, regiones, Jaguar, enemigos, / monstruitos, garza, espíritu, Soplo del Sol, amuleto, / la ayuda de Yápankam y los dones de las aves.".

### REQ-ALC-005 · Aves reales
- **EARS:** El juego deberá usar como aves rescatables las 9 especies reales de `AB` más la paloma Yápankam, con sus nombres comunes y científicos literales.
- **Fuente:** `SPL`, `AB` L57–L69 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que abro "Mis aves" desde la pausa
  Cuando paso por las 2 páginas
  Entonces veo 10 filas: la paloma y las 9 especies en el orden guacamayo, mirlo, vencejo, ermitaño, carpintero, halcón, eufonia, tucán, hoacín
  ```
- **Verificación:** Automática.
- **Fidelidad:** ver tabla de aves en 07-aves-y-yapankam.md.

### REQ-ALC-006 · Sin recursos de terceros
- **EARS:** El juego deberá generar su arte de personajes, tiles, fuente y sonido a partir de los datos y reglas de la Page, sin usar recursos gráficos ni sonoros de terceros.
- **Fuente:** `CREDITS` L260 ("Arte, sonido y código hechos en código. Sin recursos de terceros."), sprites `EF`, `DOVE`, `IW16_DAT`, fuente `GLY`, audio `tone()/noise()` · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado el proyecto Godot entregado
  Cuando reviso la carpeta de recursos
  Entonces no hay imágenes, fuentes ni audios descargados de terceros; los sprites salen de las cadenas de píxeles de la Page y el sonido es sintetizado
  ```
- **Verificación:** Manual (auditoría del repositorio).
- **Fidelidad:** sprites y glifos idénticos píxel a píxel a los de la Page.

### REQ-ALC-007 · Textos sobre cultura shuar con respeto
- **EARS:** El juego deberá mostrar la tzantza solo como texto de códice y nunca como objeto, trofeo ni recompensa.
- **Fuente:** `CODEX.tzantza` L154 · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado que juego las etapas 1 a 4.1 completas
  Cuando reviso objetos, recompensas y pantallas
  Entonces no existe ningún objeto, trofeo ni recompensa llamado tzantza
  ```
- **Verificación:** Manual.
- **Fidelidad:** en la Page la tzantza solo aparece en el códice del altar (4.5, fuera de alcance).

### REQ-ALC-008 · Plataformas de la entrega
- **EARS:** El juego deberá ejecutarse con todas sus funciones del 1 al 4.1, incluidos los controles táctiles, en escritorio, en web y en celular táctil.
- **Fuente:** decisión de Luis 2026-12-06 (PEND-04); `isTight()` L3793–L3797 (modo táctil) · **Prioridad:** Alta · **Estado:** Vigente
- **Criterio de aceptación:**
  ```gherkin
  Dado el build de release en escritorio, en web y en un celular táctil
  Cuando juego de "Jugar" hasta el campamento de la 4.1 en cada plataforma
  Entonces completo el recorrido sin errores y en el celular uso los controles táctiles de 03-controles.md
  ```
- **Verificación:** Manual (un recorrido por plataforma) + Automática (pruebas de controles táctiles en depuración).
- **Fidelidad:** en la Page los controles táctiles se activan con pantalla táctil o `touchOn`.

### REQ-ALC-009 · Build de depuración y build de release
- **EARS:** El juego deberá entregarse en dos variantes: un build de depuración con los ganchos de prueba (REQ-TEC-028 a REQ-TEC-034) y "Elegir sección" (REQ-FLU-003), y un build de release sin ninguno de los dos.
- **Fuente:** decisión de Luis 2026-12-06 (PEND-01, PEND-03); `window.__etsa` L3849–L3850 · **Prioridad:** Alta · **Estado:** Pendiente de reflejar en el prototipo
- **Criterio de aceptación:**
  ```gherkin
  Dado que exporto el juego en las dos variantes
  Cuando abro cada una
  Entonces el build de depuración tiene los ganchos y "Elegir sección", y el build de release no tiene ninguno de los dos
  ```
- **Verificación:** Automática.
- **Fidelidad:** la Page tiene `window.__etsa` y "Elegir sección (para el equipo)" siempre activos.

## Propiedades e invariantes
- **P-ALC-01 (seguridad):** ningún texto de las etapas 1 a 4.1 atribuye a la leyenda un elemento de la lista "INVENTADO PARA EL JUEGO".
- **P-ALC-02 (acotación):** el número de aves del juego es siempre 10 (9 rescatables + Yápankam); el contador "Aves x/10" nunca supera 10.
- **P-ALC-03 (causalidad):** el campamento posterior a la 4.1 solo se alcanza después de completar la 4.1 (o al elegirlo vía "Elegir sección" del build de depuración + completar).
- **P-ALC-04 (seguridad):** el build de release nunca contiene herramientas de equipo (ganchos de prueba ni "Elegir sección").

## Tabla de valores de ajuste
| Parámetro | Valor exacto | Unidad | Fuente | Estado |
|---|---|---|---|---|
| Nombre etapa 0 | `1. Pesadilla (cinemática)` | texto | `STAGES[0].n` L71 | Vigente |
| Nombre etapa 1 | `2. Tutorial: tras la paloma` | texto | `STAGES[1].n` L72 | Vigente |
| Nombre etapa 2 | `3. La verdad (cinemática)` | texto | `STAGES[2].n` L73 | Vigente |
| Nombre etapa 3 | `4.1 Baja: Río crecido` | texto | `STAGES[3].n` L74 | Vigente |
| Aves rescatables en 4.1 | guacamayo, mirlo | especie | `STAGES[3].sp` L74 | Vigente |
| Región de 4.1 | 0 (Amazonía Baja) | índice | `STAGES[3].reg` | Vigente |
| Motor destino | Godot 4.3 o superior, GDScript | — | L8 + conversación | Vigente |
| Plataformas de la entrega | escritorio, web y celular táctil | — | decisión de Luis 2026-12-06 (PEND-04) | Vigente |
| Variantes del build | depuración (ganchos + "Elegir sección") y release (sin ellos) | — | decisión de Luis 2026-12-06 (PEND-01, PEND-03) | Pendiente de reflejar en el prototipo |

## Prueba jugable manual
| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Feel | El arco pesadilla → tutorial → verdad → río se entiende como una historia | Un jugador nuevo explica con sus palabras por qué Etsa revive aves | No entiende la relación entre Iwia, la paloma y las plumas |
| Ritmo | Duración de 1 a 4.1 comparada con la Page jugada lado a lado | No se nota una diferencia de ritmo con la Page | Se nota que el juego va más lento o más rápido que la Page |
| Dificultad | Un principiante juega la 4.1 | Termina la 4.1 sin ayuda externa | No logra terminarla sin ayuda |
| Legibilidad | Se distingue leyenda de invento | Identifica 3 elementos inventados tras leer "Leyenda e invención" | No los distingue |

## Checklist de fidelidad al prototipo
- [ ] Orden de etapas idéntico a `STAGES` 0–3.
- [ ] Nombres de etapa idénticos.
- [ ] Bloques "DE LA LEYENDA" e "INVENTADO PARA EL JUEGO" idénticos en texto.
- [ ] Las 10 aves con nombre común y científico idénticos.
- [ ] Sin recursos de terceros.
- [ ] Juego completo en escritorio, web y celular táctil.
- [ ] Build de release sin ganchos de prueba ni "Elegir sección".

## Trazabilidad
| REQ | Elemento del prototipo | Criterio | Propiedad | Verificación |
|---|---|---|---|---|
| REQ-ALC-001 | `STAGES`, `completeStage()` | Gherkin REQ-ALC-001 | P-ALC-03 | Ambas |
| REQ-ALC-002 | `STAGES[].n` | Gherkin REQ-ALC-002 | — | Automática |
| REQ-ALC-003 | `CREDITS`, `INFO[1]` | Gherkin REQ-ALC-003 | P-ALC-01 | Ambas |
| REQ-ALC-004 | `CREDITS`, `INFO[1]`, `CODEX.aves` | Gherkin REQ-ALC-004 | P-ALC-01 | Manual |
| REQ-ALC-005 | `SPL`, `AB` | Gherkin REQ-ALC-005 | P-ALC-02 | Automática |
| REQ-ALC-006 | `EF`, `DOVE`, `IW16_DAT`, `GLY`, `tone()` | Gherkin REQ-ALC-006 | — | Manual |
| REQ-ALC-007 | `CODEX.tzantza` | Gherkin REQ-ALC-007 | P-ALC-01 | Manual |
| REQ-ALC-008 | decisión de Luis 2026-12-06 (PEND-04); `isTight()` L3793–L3797 | Gherkin REQ-ALC-008 | — | Ambas |
| REQ-ALC-009 | decisión de Luis 2026-12-06 (PEND-01, PEND-03); `window.__etsa` L3849–L3850 | Gherkin REQ-ALC-009 | P-ALC-04 | Automática |

## Certificación del desarrollador
Definición de terminado de la parte ALC: los 9 requisitos tienen su criterio ejecutado y en "pasa", las 4 propiedades se cumplen, el checklist de fidelidad está completo y la prueba jugable manual pasó.

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Fecha | |
| Casos pasados / total | / 9 |
| Firma | |
