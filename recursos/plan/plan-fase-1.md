# Plan — Fase 1 (etapas 1 a 4.1) · "Etsa y el demonio Iwia" · Godot 4.7.2 + GDScript + TDD

Fecha: 2026-12-06 · Fuentes: `recursos/Bases_para_el_PyWeekend_19na.pdf`, `recursos/specs-etsa/fase-1/00..15`, prototipo jugado en Chrome (https://etsa-y-el-demonio-iwia-prototipo-tda7.pages.grok.bot/) y **código del prototipo revisado** en `recursos/prototipo/` (versión edits45; `fuente/etsa_iwia.tsx` de 3873 líneas, `build/`, `pruebas/`, `DURACIONES.md` y `referencia/referencia_mapas.json`; SHA256 verificados).

> "Puntos 1 a 4.1" = las etapas del juego "1. Pesadilla", "2. Tutorial", "3. La verdad", "4.1 Baja: Río crecido" y su campamento (alcance de `00-indice.md`): 262 requisitos y 63 propiedades en 13 partes.

---

## 1. Revisión de bases y compatibilidad con Godot 4.7.2

### 1.1 Requisitos de las bases que condicionan el proyecto
| # | Requisito (PDF) | Impacto en el plan |
|---|---|---|
| B1 | Godot ≥ 4.3, solo GDScript, sin edición .NET | 4.7.2 cumple. Usar el editor **estándar** (no .NET). |
| B2 | Exportación Web con **Thread Support desactivado**, a `docs/index.html` | Preset Web `threads=false`. El audio **no** puede depender de hilos (ver 3.6). |
| B3 | `docs/.gdignore` + `docs/.nojekyll`, `.gitignore` excluye `.godot/` | **Hallazgo:** el commit `c8bd0ec fix:depuracion` **borró** `.gitignore`, `README.md`, `docs/.gdignore` y `docs/.nojekyll`. Hay que restaurarlos. |
| B4 | Raíz del repo = carpeta con `project.godot` | `project.godot` va en la raíz. `recursos/` lleva `.gdignore` para que Godot no lo importe. |
| B5 | Ningún archivo > 100 MB; se recomienda .ogg | No hay riesgo: el arte y el sonido se generan por código (REQ-ALC-006). |
| B6 | README con nombre, leyenda, enlace, integrantes, controles, créditos y licencias | Tarea de cierre (fuera de alcance funcional, pero obligatoria). |
| B7 | Release `v1.0-pyweekend` + .zip de Windows; congelamiento 13-dic 23:55 | Preset Windows Desktop (release). |
| B8 | Audio solo tras la primera interacción; pantalla con botón «Jugar» | Coincide con REQ-TEC-015 (título → "Jugar"). |
| B9 | Créditos que mencionen a ESPOL, PyWeekend y la leyenda | Los créditos están **fuera de alcance** de la fase 1: queda anotado para fases siguientes. |
| B10 | Duración 10–15 min; se evalúa en computadora | Según `DURACIONES.md`, el juego completo del prototipo dura **14:51** (tope 15:00). Las etapas 1 a 4.1 suman unos 4 min (título 0:08, Pesadilla 0:30, tutorial 1:30, La verdad 0:28, 4.1 1:14 y campamento). La fase 1 no cumple sola la duración, pero el producto final sí. Hay que **no alargar ritmos** al portar, porque el margen es de solo 9 s. |
| B11 | Los jueces revisan las buenas prácticas de programación | Justifica el tipado estricto, linter, pruebas y CI. |
| B12 | Recursos 100 % originales o Creative Commons | Coincide con REQ-ALC-006 (todo en código, sin recursos de terceros). |

### 1.2 Compatibilidad con Godot 4.7.2 (verificar en el paso 0)
- **Godot confirmado:** `Godot_v4.7.2-stable_win64` estándar (no .NET); `--version` devuelve `4.7.2.stable.official.ed1daf0bf`. Está en `C:\Users\Lisnery Torres\Downloads\Godot_v4.7.2-stable_win64.exe\` (una carpeta), con el `_console.exe` para la ejecución por consola. Las plantillas de exportación 4.7.2.stable están instaladas, incluidas `web_nothreads_release/debug.zip` (Web sin hilos, la que exigen las bases) y `windows_release_x86_64.exe`. No está en el PATH: en los scripts y en la CI se usa la ruta completa o una variable `GODOT`. Se recomienda moverlo a una ruta estable, porque Descargas se limpia.
- Hay que confirmar que el framework de pruebas elegido (GdUnit4, o GUT como alternativa) publica una versión compatible con 4.7. Si no la hay, se fija el commit que sí funcione. Lo mismo con `gdtoolkit` para la sintaxis de GDScript de 4.7.
- Funciones del motor en las que se apoya el plan (todas existen desde 4.3): `display/window/stretch/scale_mode="integer"`, `SubViewport` con filtro `nearest`, `AudioStreamWAV` creado en tiempo de ejecución, `JavaScriptBridge` (solo en Web), etiquetas de función (feature tags) y `OS.is_debug_build()`, y filtros de exclusión por preset de exportación.

### 1.3 Contradicciones y ambigüedades detectadas (para Luis)
| ID | Hallazgo | Fuentes | Propuesta |
|---|---|---|---|
| C1 | Las specs citan como fuente de verdad una Page de **cursor.com/canvas**; el enlace dado es un espejo en **grok.bot**. No hay garantía de que sean la misma versión. | 00-indice vs. enlace | Confirmar con Luis que el espejo equivale a la Page del 2026-12-06. |
| C2 | ~~El código no es accesible desde el espejo~~ **Resuelto.** El código está en `recursos/prototipo/fuente/etsa_iwia.tsx` (edits45). Los mapas de referencia de `window.__etsa.map()` están en `recursos/prototipo/referencia/referencia_mapas.json`, con el mismo SHA del código, deterministas entre cargas y 8 niveles. Las líneas del .tsx están **desplazadas unas 4 respecto de las L#### de las specs** (por ejemplo `sr()` está en L268 y no en L272), así que se ubica por nombre de función, como dicen las specs. | REQ-TEC-011/021/025, P-TEC-05 | Usar `tut` y `b1` del JSON como referencia fija en `test/golden/`. El JSON se actualizó con `plumas` (casilla, px = casilla·16+8 y especie): en b1, guacamayo (29,10) → (472,168) y mirlo (50,4) → (808,72). Coinciden con la spec y caen en pasto (casilla 0). La especie es fija en b1 (`STAGES[3].sp`); en otros niveles sin lista sale de `pick(R.birds)` (fuera de alcance). La pluma de perico del paso 4 del tutorial es dinámica (REQ-TUT-009, a 36 px de Etsa) y se prueba por regla, no contra la referencia. El campo `state().time` varía entre cargas: las pruebas lo ignoran. |
| C3 | Specs: "Godot 4.3 o superior"; pedido: 4.7.2 exacto. | 01, 02, DOD-09 | No hay conflicto; se fija 4.7.2 en `project.godot` (`config/features`) y en CI. |
| C4 | El título dice "Elegir sección (para el equipo)", pero la pantalla dice "Elegir sección (prueba del equipo)". | Prototipo | Copiar ambas cadenas literalmente (DOD-06). |
| C5 | La página Controles dice "C recargar (solo en 4.1)"; la ayuda de la pausa dice "C recargar". El Tantar figura como "Clic der. o F", pero REQ-CTL-007 agrega K. | Prototipo vs. 03 | **Resuelto en el código:** `kd("KeyF","KeyK")` (L1235), así que K funciona aunque el texto no la mencione. Se implementa K y se copian los textos tal cual. |
| C6 | El mensaje al revivir una especie nueva dura 3,4 s, pero el tope de los avisos es 3,2 s. | REQ-AVE-006 vs. REQ-UI-010 / P-UI-01 | Preguntar a Luis; mientras tanto se aplica el tope de 3,2 s (es propiedad). |
| C7 | La entrega es táctil y en celular (PEND-04), pero el concurso evalúa solo en computadora. | Bases vs. 01 | No es conflicto: más alcance. Hay que planear un celular real para certificar. |
| C8 | Pendientes abiertos que bloquean certificar requisitos: PEND-05 (gris de Elegir sección), PEND-06 (marco del título en release), PEND-07 (pie de los códices inventados), PEND-08 (distancia del cofre sellado), PEND-09 (reposo del mouse), PEND-10 (paso 6 del tutorial), PEND-11 (cuándo se elige la subida pendiente). | 00-indice | Implementar detrás de constantes con `TODO(PEND-xx)` y pruebas marcadas como *pending*. **No inventar valores.** |
| C9 | La texto de REQ-JUG-005 omite la casilla 17 (cortina) entre las sólidas; la tabla sí la incluye. El `TUTB` del paso 6 resalta "joystick" aunque el paso ahora se completa comiendo. Tampoco se sabe si el dardo devuelto por la parada o el daño 60 de Yápankam pasan por `hitE` (multiplicador y crítico). | 04, 11, 05, 07 | Resolver leyendo el código fuente (C2); si sigue ambiguo, preguntar. |
| C10 | `LCF.b1` dice ancho 64 y `LV.b1` dice 60 (OBS-03). | 12 | Usar 60; prueba que lo fija. |
| C11 | Faltan las fechas: la prueba de despliegue era hasta **hoy, 6-dic 23:55**, y la entrega es el 13-dic. Las specs piden 262 requisitos con certificación manual en 3 plataformas. | Bases | Hacer hoy mismo una escena mínima en Pages. Priorizar lo jugable y dejar como pendiente lo cosmético que no alcance. |

### 1.4 Lo observado en el prototipo (Chrome)
- **Título:** "ETSA / y el demonio Iwia", con las opciones Jugar · Elegir sección (para el equipo) · Controles · Leyenda e invención. Pie: "Equipo Pluma viva · ESPOL PyWeekend" y "Flechas/W/S y Enter, o clic · M: sonido". Hay aves animadas de fondo.
- **Elegir sección:** muestra las 13 etapas y todas se pueden elegir. En la versión final, en depuración, las posteriores a la 4.1 salen en gris (PEND-03/05).
- **4.1:** al entrar se ve el códice "Yápankam, la paloma" con el pie "Basado en relatos de la tradición shuar." y "Enter para continuar".
- **HUD de la 4.1:** botón Menú, "Plumas 0/2", reloj m:ss, panel con 104/104, 8/8 dardos, Nv 2, ranuras de habilidad (Q, F, paloma) y minimapa. Al empezar aparece la zona "· Claro de la orilla ·". Los enemigos se ven y el río queda a la derecha con troncos.
- **Pausa:** muestra la ayuda de controles, luego las opciones Seguir, Reiniciar, Pantalla, Sonido: sí, Título y "Mis aves 1/10", y debajo "Etapa: 4.1 Baja: Río crecido · flechas y Enter".
- **Pesadilla:** caja "Narrador", "Tab: saltar" y "Enter ▸". El texto se escribe letra a letra. Tab salta al tutorial ("Paso 1/7 · Tab: saltar tutorial", 100/100, Nv 1).
- **Entrada:** algunas teclas pulsadas muy seguidas se pierden. Es coherente con REQ-CTL-016 (sin autorrepetición, solo cuenta el flanco) y con la guarda de 0,25 s (REQ-CTL-015). Las pruebas de entrada lo tienen que cubrir.

### 1.5 Revisión del código del prototipo (`recursos/prototipo/`) y su impacto en el port
**Azar y determinismo**
- `sr()` (L268) es mulberry32 sobre una **única variable global `seed`**. Se vuelve a sembrar en `genMap`/`genLevel` (`lc.seed`: tut 3, b1 11), `paintMap` (`lc.seed*7+1`, texturas), copas de árboles (`900+rg*10+v`) y fondos de cinemáticas en cada cuadro (9, 5, 13, 44). La generación del mapa depende **solo** de `sr`, `LV`, `LCF` y `CQ`: es determinista, y la referencia lo confirma.
- Para igualar el mapa casilla por casilla hay que respetar el **mismo orden y número de llamadas a `sr`**, incluido el cortocircuito `reg && sr()<0.3` (con `reg=0` no se consume), `Math.floor`, `Math.round` y `Math.hypot` en los umbrales del anillo de espinas y del ojo de piedra (validar contra la referencia por diferencias de 1 ulp), y `guard<999` en `carve`.
- **La jugabilidad usa `Math.random` sin semilla:** críticos, caída del 20 %, aparición (`freeSpot`, `pick(lc.mix)`), monstruitos, enfriamientos iniciales, ofertas de mejora, ave de cada pluma y ruido del audio. En Godot va un `GameRng` **inyectable**: semilla fija en las pruebas y aleatoria en el juego. El `MapRng` (port de `sr`) es otro, y se resiembra en los mismos puntos que la Page, para que también las texturas salgan iguales.

**Ciclo por cuadro**
- `dt = min(0.05, …)` sin paso fijo, y el tiempo que pasa del tope se pierde. Con `stop > 0` (hit-stop) se salta todo `update`, y **las pulsaciones de ese cuadro se pierden**: el port lo replica y una prueba lo fija. `music()` y `render()` corren siempre.
- Orden de `update`:
  1. temporizadores y temblor;
  2. partículas y textos flotantes;
  3. M para silenciar;
  4. escenas no jugables;
  5. recarga con C;
  6. capa abierta (prioridad dialog > codex > lvlup > pause > aves > dead);
  7. Esc o P abre la pausa;
  8. cola de códices;
  9. `pendLv`;
  10. guarda tras diálogo;
  11. `updTop`.

  Esto pasa tal cual a `GameFlow.step()`, con una prueba de orden.
- **Riesgos de port:**
  - `setTimeout` con reloj real dentro de la lógica (el consejo de la 4.1 a 3,3 s, L1029, L1031, L1155) sigue corriendo en pausa. En Godot se usan **temporizadores de juego**: es una desviación mínima para anotar en la lista de desvíos (DOD-07).
  - El freno de partículas `vx *= 0.92` **por cuadro** depende de los cps. Se reproduce a 60 cps con `pow(0.92, dt*60)` y se documenta.

**Dibujo** (tut y b1 tienen `dark: 0`, así que la máscara de oscuridad queda fuera de la fase 1)
- `source-in` para siluetas y blanco de golpe (`whiteOf`) se resuelve con sprites blancos generados al arrancar.
- `saturation` en las cinemáticas se resuelve con un shader de desaturación en el `SubViewport` de la cinemática.
- Gradientes lineales y radiales, `ellipse`, `arc`, `clip` en retratos, `rotate` en hojas y `globalAlpha` van a `_draw()` con `draw_*`, `Gradient` y `modulate`. `clip` pasa a `clip_children`.
- `mapC` (mapa prepintado) y `miniC` (minimapa) se pintan **una vez** a `ImageTexture` al cargar la etapa, como en la Page.
- **La interfaz táctil se dibuja a resolución nativa, fuera del lienzo de 320×180.** En Godot va en un `CanvasLayer` **fuera** del `SubViewport`, con medidas en píxeles de pantalla (REQ-TEC-006 y CTL-018…024). `devicePixelRatio`, `visualViewport` y `env(safe-area-inset-*)` se reemplazan por `DisplayServer.screen_get_scale()` y `DisplayServer.get_display_safe_area()`.

**Audio:** `tone` usa un oscilador con rampa de frecuencia exponencial, ataque en `min(0.02, 0.3·dur)` y caída a 0.0001. `noise` usa ruido de 1 s con filtro pasa-banda (f, Q). El master está a 0,7. Se confirma la decisión de **pre-renderizar** a `AudioStreamWAV` (3.4), y el filtro pasa-banda se implementa como biquad en GDScript al generar.

**Estado y guardado:** no hay `localStorage`. El punto de guardado es `ck = clone(R)` en memoria (L620), y se replica con `RunState.snapshot()`.

**Decisiones de Luis que el código todavía NO tiene** (las pruebas siguen la spec):

| Punto | Código actual | Spec (manda) |
|---|---|---|
| OBS-01 | El cartel "AMAZONÍA BAJA" sale al final de c3 (L189) **y** al entrar a b1 | Solo al entrar a b1 |
| OBS-04 | `22*(1+pk("nankiF")*0.25)` | Base 22 × multiplicador general |
| OBS-05 | `mUsed` solo baja al moverse | Vuelve a la dirección de Etsa tras un reposo (PEND-09) |
| OBS-06 | Se pide 5 s y se recorta a 3,2 s | 3,2 s |
| OBS-07 | El paso 6 se completa al **recoger** y llena la vida | Se completa al **comer** con R (PEND-10) |
| OBS-13/18 | `shortcut()` abre las casillas 3, 4, 6, 14, 15 y 17 | No abre 14 ni 15 |
| OBS-15 | `startStage` hace `pendLv = 0` | No se pierde ninguna (PEND-11) |
| OBS-17 | La palmera (35,6) se borra al limpiar la orilla | Igual (ya coincide) |
| PEND-03 | Las 13 etapas se pueden elegir | Solo hasta la 4.1; el resto en gris |

**Pruebas del prototipo (`pruebas/`):**
- `bot41.js` es un bot de la 4.1 con perfiles "mediocre" y "decent" que usa `__etsa`. `cine_test.js` mide la duración de c1 y c3. Necesitan Node, puppeteer y rutas de Linux.
- **Se portan a GDScript** como pruebas de punta a punta sobre `DebugHooks`. En el prototipo, 5 de 5 bots terminan la 4.1, con unos 21 s el mediocre y unos 34 s el decent (`DURACIONES.md`), y eso queda como métrica de regresión de dificultad.
- Para los vectores del RNG, alcanza con portar las 3 líneas de `sr()` y validarlas contra el mapa de referencia: si el mapa sale idéntico, el RNG también.

---

## 2. Arquitectura propuesta

### 2.1 Principios
1. **Lógica pura separada de la escena.** Las reglas (daño, EXP, tutorial, río, RNG, flujo) van en clases `RefCounted` sin nodos, con `step(dt)` explícito, y se prueban en milisegundos sin cargar escenas. Los nodos solo leen el estado y presentan.
2. **Entrada → simulación → presentación.** `InputRouter` traduce teclado, mouse y táctil a un `InputFrame` (vector de movimiento, apuntado y flancos de las acciones). La simulación solo consume `InputFrame`. Así las pruebas inyectan entradas sin el ratón real.
3. **Tiempo controlado:** `GameClock` aplica `dt = min(delta, 0.05)` (REQ-TEC-008), el hit-stop y la pausa por capa. En las pruebas se pasa un dt fijo.
4. **Azar inyectable:** `SeededRng` (mulberry32 idéntico al `sr()`) para los mapas. Otro `SeededRng` para el combate, con semilla fija en las pruebas y por tiempo en el juego.
5. **Datos inmutables:** `STAGES`, `AB`, `PERKS`, `SHOP`, `CODEX`, `INFO`, `HELP`, `TUT`, `CINE`, `LV.b1` van como `const` tipados en `data/` y se copian literalmente del código del prototipo.
6. **Señales para desacoplar:** el estado emite `hp_changed`, `feather_revived`, `stage_completed`, `overlay_opened`…, y la UI y el audio se suscriben. Ningún sistema de lógica referencia un nodo de UI.
7. **Rendimiento y sin tirones:** todos los sprites, glifos y sonidos se generan **una vez** al arrancar (pantalla de título) y se guardan en caché. Durante el juego no hay asignaciones de `Image`. Partículas y textos flotantes usan pools acotados (400 y 60). Nada de `load()` en mitad del juego. Se dibuja con `_draw()` en un `Node2D` de lienzo 320×180 o con sprites agrupados.
8. **Depuración y release:** los ganchos de prueba viven en `res://debug/`, se registran solo si `OS.is_debug_build()` y el preset de release **excluye** `debug/*` (REQ-TEC-027, P-TEC-06).

### 2.2 Árbol de carpetas
```
/ (raíz del repo = proyecto Godot)
├─ project.godot              # 320x180, stretch viewport, nearest, warnings estrictos
├─ export_presets.cfg         # Web-Debug, Web-Release(threads off → docs/), Windows-Release
├─ .gitignore  .gdlintrc  .gdformatrc  README.md
├─ .github/workflows/ci.yml   # gdlint + gdformat --check + tests headless + export smoke
├─ addons/gdUnit4/            # framework de pruebas (versión compatible con 4.7, fijada)
├─ docs/.gdignore  docs/.nojekyll   # destino de la exportación web
├─ recursos/.gdignore         # specs, PDF y prototipo fuera del import de Godot
│  └─ prototipo/ (código fuente + volcados de referencia JSON)   ← C2
├─ src/
│  ├─ core/        game_clock.gd · seeded_rng.gd · hit_stop.gd · screen_shake.gd · pools.gd
│  ├─ data/        stages.gd · birds.gd · perks.gd · shop.gd · texts.gd (CODEX, INFO, HELP, TUT, CINE) · tiles.gd · level_b1.gd · tuning.gd
│  ├─ gfx/         pixel_sprite_builder.gd · pixel_font.gd (GLY, NFD, wrap) · palettes.gd
│  ├─ audio/       synth.gd (tone/noise → AudioStreamWAV cache) · music_sequencer.gd
│  ├─ input/       input_frame.gd · input_router.gd · touch_layout.gd · text_variant.gd (T())
│  ├─ sim/
│  │  ├─ run_state.gd          # datos de la partida (nivel, EXP, vida, dardos, mejoras, aves…) + snapshot()
│  │  ├─ player.gd             # movimiento, colisión, daño, resistencia, curación
│  │  ├─ combat.gd             # cerbatana, Nanki, Tantar, fórmula de daño, DoT, bloqueo/parada
│  │  ├─ enemies/ shadow.gd · bat.gd · thorn.gd · minion.gd · enemy_spawner.gd
│  │  ├─ world/  tile_map_data.gd · map_gen.gd (genMap) · level_gen.gd (genLevel) · river.gd · mechanisms.gd (ojo, espinas, palanca, puente, cofre, emboscada)
│  │  ├─ birds.gd              # plumas, soplido, revivir, Yápankam, llamadas
│  │  ├─ progression.gd        # EXP, nivel, ofertas de mejora, campamento
│  │  ├─ tutorial.gd           # 7 pasos, mín/máx, condiciones
│  │  └─ cinematic.gd          # tomas, líneas, escritura 45 car/s, amuleto
│  ├─ flow/        game_flow.gd (máquina de estados de etapas) · overlay_stack.gd (UI-018) · checkpoint.gd
│  ├─ scenes/      main.tscn · title/ · cinematic/ · topdown/ · camp/  (solo presentación)
│  ├─ ui/          hud.gd · frame_box.gd · toast.gd · codex_overlay.gd · pause_menu.gd · birds_menu.gd · defeat.gd · level_up.gd · touch_controls.gd
│  └─ autoload/    services.gd (Clock, Rng, Audio, Settings)
├─ debug/          debug_hooks.gd (equivalente a window.__etsa) · section_select.gd · web_bridge.gd
└─ test/
   ├─ unit/        test_seeded_rng.gd · test_game_clock.gd · test_pixel_font.gd · test_player.gd · test_combat.gd · …
   ├─ integration/ test_game_flow.gd · test_tutorial_run.gd · test_level_b1_run.gd · test_overlays.gd
   ├─ golden/      mapas tut(3) y b1(11), sprites EF/DOVE, cadenas de texto (de recursos/prototipo)
   ├─ property/    corridas aleatorias largas de la 4.1 que comprueban las P-* (DOD-02)
   └─ smoke/       test_release_has_no_hooks.gd
```

### 2.3 Escenas y nodos clave
- `main.tscn` contiene un `SubViewportContainer`, y dentro un `SubViewport` de 320×180 (`canvas_item_default_texture_filter = nearest`) con la escena activa. `GameFlow` cambia la escena hija, y `ScaleManager` calcula la escala entera en escritorio o fraccional en táctil o pantalla ajustada (REQ-TEC-004/005/006). Las bandas sobrantes son negras.
- `topdown.tscn` es la vista desde arriba del tutorial y de la 4.1. Tiene un `WorldRenderer` (tiles con `_draw` en lote o `TileMapLayer`, entidades ordenadas por y en REQ-TEC-022, copas translúcidas), `Camera` lógica (lerp `min(1, dt*8)`), `HUD` y `OverlayLayer`.
- `cinematic.tscn`, `title.tscn` y `camp.tscn` son pura presentación sobre `cinematic.gd`, `game_flow.gd` y `progression.gd`.

### 2.4 Cómo se aprovecha el prototipo
- **Datos y textos:** se copian literalmente desde el código fuente (C2) a `src/data/*.gd`. Hay una prueba de cadenas contra `test/golden/strings.json`, extraído de la Page (DOD-06).
- **Sprites y fuente:** se convierten en tiempo de carga las mismas cadenas de píxeles (`EF`, `DOVE`, `IW16_DAT`, `GLY`) con sus paletas. Hay pruebas de comparación de imagen contra las capturas de referencia.
- **Mapas:** se porta `sr()`, `genMap()` y `genLevel()` línea a línea. La prueba compara casilla por casilla contra el volcado de `window.__etsa.map()`.
- **Ganchos:** `debug_hooks.gd` reproduce la API de `window.__etsa`: `state`, `map`, `go`, `warp`, `done`, `dove`, `clearOv`, `camp`, `tut`, `tutGo`, `tutSkip`, `cineSt`, `cineTo`, `touch`, `touchLay`, `setTouch` y `hl`. En Web de depuración además se expone en `window.__etsa` con `JavaScriptBridge`, así los mismos scripts de prueba sirven para la Page y para Godot.

---

## 3. Configuración de pruebas y linter

### 3.1 Framework de pruebas
- **GdUnit4** (recomendado) por su ejecución por consola sin ventana, su `SceneRunner` (simula entrada y avanza cuadros), sus pruebas parametrizadas y sus reportes JUnit para CI. La alternativa es GUT 9.x con `gut_cmdln.gd`. Hay que elegir **uno solo**.
- Ejecución local:
  ```bash
  # todas
  godot --headless --path . -s res://addons/gdUnit4/bin/GdUnitCmdTool.gd -a res://test --ignoreHeadlessMode -c
  # una suite
  godot --headless --path . -s res://addons/gdUnit4/bin/GdUnitCmdTool.gd -a res://test/unit/test_seeded_rng.gd --ignoreHeadlessMode
  ```
  (En Windows: `"C:\Godot\Godot_v4.7.2-stable_win64_console.exe"`; se define un alias `godot`.)
- Convenciones: cada prueba cita su requisito en el nombre o en el comentario (`test_req_tec_008_dt_is_clamped`). Las P-* van en `test/property`. Los pendientes se marcan con `skip("PEND-09")`.

### 3.2 Linter y formato
- `pip install "gdtoolkit==4.*"` (versión compatible con la sintaxis de 4.7).
- Archivo `.gdlintrc` (reglas estrictas; pueden ajustarse si molestan en la práctica):
  ```yaml
  class-name: ([A-Z][a-z0-9]*)+
  function-name: (_on_([A-Z][a-z0-9]*)+(_[a-z0-9]+)*|_?[a-z][a-z0-9]*(_[a-z0-9]+)*)
  signal-name: '[a-z][a-z0-9]*(_[a-z0-9]+)*'
  constant-name: _?[A-Z][A-Z0-9]*(_[A-Z0-9]+)*
  max-line-length: 100
  max-file-lines: 600
  max-public-methods: 20
  function-arguments-number: 6
  mixed-tabs-and-spaces: null
  no-elif-return: null
  no-else-return: null
  unused-argument: null
  disable: []
  ```
- Avisos del propio Godot como **errores** en `project.godot`:
  ```ini
  [debug]
  gdscript/warnings/untyped_declaration=2
  gdscript/warnings/inferred_declaration=1
  gdscript/warnings/unsafe_property_access=2
  gdscript/warnings/unsafe_method_access=2
  gdscript/warnings/unsafe_cast=1
  gdscript/warnings/unsafe_call_argument=2
  gdscript/warnings/return_value_discarded=1
  gdscript/warnings/integer_division=1
  ```
  (Las tablas de datos con literales grandes pueden usar `@warning_ignore` puntual y justificado.)
- Validación:
  ```bash
  gdformat --check src debug test
  gdlint src debug test
  godot --headless --path . --check-only --quit     # análisis del proyecto, sin errores de script
  ```
- Hook pre-commit (`.githooks/pre-commit`) y CI (`.github/workflows/ci.yml`) corren formato, lint y pruebas. En CI además se exportan Web-Release y Web-Debug y se pasa la prueba de humo de ganchos. **No se mezcla a `main` con nada en rojo.**

### 3.3 Builds de depuración y release (REQ-ALC-009, TEC-027, DOD-11)
- Preset **Web-Debug**: con "Exportar con depuración", incluye `debug/*`, se exporta a `build/web-debug/` y no se publica.
- Preset **Web-Release**: `threads=false`, `exclude_filter="debug/*, test/*, addons/gdUnit4/*"`, se exporta a `docs/index.html` (el que se publica).
- Preset **Windows-Release**: con la misma exclusión, va al .zip del release.
- `services.gd` hace `if OS.is_debug_build() and ResourceLoader.exists("res://debug/debug_hooks.gd")`. Las pruebas de humo verifican que en el .pck de release no existe `res://debug/`.

### 3.4 Audio sin hilos (Web)
`synth.gd` pre-renderiza cada sonido (`tone` con forma de onda, ataque y caída exponenciales, y `noise` en paso banda) a un `AudioStreamWAV` de 16 bits al iniciar, y lo guarda por clave. La música se secuencia con un temporizador de 0,3 s que dispara notas ya renderizadas. Así se evita `AudioStreamGenerator`, que con Web sin hilos sufre cortes. Las pruebas comprueban los parámetros (frecuencia, duración, envolvente) sobre el buffer generado.

---

## 4. Ciclo TDD paso a paso

Cada iteración sigue el ciclo: **Rojo** (se escriben las pruebas de los REQ y P de la parte; fallan) → **Verde** (implementación mínima) → **Refactor** (limpieza con las pruebas en verde, `gdlint` limpio) → commit.

### Paso 0 · Preparación (bloqueante)
1. Instalar Godot 4.7.2 estándar y sus plantillas. Instalar Python, gdtoolkit y el addon de pruebas.
2. Restaurar `.gitignore`, `README.md`, `docs/.gdignore` y `docs/.nojekyll`. Agregar `recursos/.gdignore`.
3. ~~Obtener el código del prototipo~~ (ya está). Copiar `tut` y `b1` de `recursos/prototipo/referencia/referencia_mapas.json` a `test/golden/maps_ref.json`, y anotar su SHA de origen.
4. Crear `project.godot` (320×180, nearest, stretch y avisos estrictos), los presets de exportación y la CI.
5. **Publicar hoy en Pages** una escena mínima, como prueba de despliegue de las bases.

### Orden de las iteraciones (por dependencias)
| It. | Módulo | Requisitos que cubre | Prueba de referencia |
|---|---|---|---|
| 1 | core: reloj, RNG, hit-stop, temblor, pools | TEC-008, 009, 010, 020, 021 (RNG) · P-TEC-02/03/04 | vectores de mulberry32 sacados del prototipo |
| 2 | data: STAGES, aves, PERKS, SHOP, textos | ALC-002, 003, 005 · UI y textos literales | golden de cadenas |
| 3 | gfx: fuente y sprites | TEC-001, 002, 011, 012, 013, 025 | golden de imagen |
| 4 | input: InputFrame, flancos, guarda, T(), táctil | CTL-001…025 · P-CTL-01…04 | |
| 5 | player | JUG-001…018 · P-JUG-01…07 | |
| 6 | map gen: tutorial (3) y 4.1 (11) | TEC-021, TUT-001, RIO-001…005 · P-TEC-05 | `referencia_mapas.json`: `M` (286 y 900 casillas), `ex`, `npcs` (cofre y palanca), 36 troncos, `sw` (ojo en la casilla 273), `ls`, `arena` y `plumas` (29,10) y (50,4) con especie fija |
| 7 | combat | CMB-001…021 · P-CMB-01…05 | |
| 8 | objects | OBJ-001…018 · P-OBJ-01…04 | |
| 9 | enemies + spawner | ENE-001…017 · P-ENE-01…04 | |
| 10 | birds y Yápankam | AVE-001…020 · P-AVE-01…07 | |
| 11 | progression y campamento | CAM-001…016 · P-CAM-01…03 | |
| 12 | river y mechanisms de la 4.1 | RIO-006…019 · P-RIO-01…05 | |
| 13 | flow, checkpoint, overlays | FLU-001…009, 025 · UI-018…022 · P-FLU, P-UI-03 | |
| 14 | cinematic | FLU-010…024 | |
| 15 | tutorial | TUT-002…017 · P-TUT-01…04 | |
| 16 | presentación: escalado, HUD, audio, cámara | TEC-003…007, 014…019, 022…024, 026 · UI-001…017 | manual + golden |
| 17 | debug hooks y smoke de release | TEC-027…034 · ALC-009 · P-TEC-06/07 | |
| 18 | E2E y propiedades largas | ALC-001, DOD-02, DOD-10 | corrida aleatoria larga de la 4.1 |

### Ejemplos del ciclo (iteración 1 y 11)

**Rojo:** `test/unit/test_game_clock.gd`
```gdscript
extends GdUnitTestSuite

const GameClock := preload("res://src/core/game_clock.gd")


func test_req_tec_008_dt_is_clamped_to_50ms() -> void:
	var clock: GameClock = GameClock.new()
	assert_float(clock.consume(2.0)).is_equal_approx(0.05, 0.000001)


func test_req_tec_009_hit_stop_keeps_largest_pending_value() -> void:
	var clock: GameClock = GameClock.new()
	clock.request_hit_stop(0.035)
	clock.request_hit_stop(0.05)
	clock.request_hit_stop(0.04)
	assert_float(clock.consume(0.016)).is_equal(0.0)  # lógica congelada
	assert_float(clock.hit_stop_left).is_equal_approx(0.034, 0.000001)
```

**Verde:** `src/core/game_clock.gd`
```gdscript
class_name GameClock
extends RefCounted
## Paso de tiempo acotado (REQ-TEC-008) y congelamiento por impacto (REQ-TEC-009).

const MAX_DT: float = 0.05

var hit_stop_left: float = 0.0


func request_hit_stop(seconds: float) -> void:
	hit_stop_left = maxf(hit_stop_left, seconds)


## Devuelve el dt que debe avanzar la simulación en este cuadro.
func consume(raw_delta: float) -> float:
	var dt: float = clampf(raw_delta, 0.0, MAX_DT)
	if hit_stop_left > 0.0:
		hit_stop_left = maxf(0.0, hit_stop_left - dt)
		return 0.0
	return dt
```

**Rojo:** `test/unit/test_seeded_rng.gd`. Los valores esperados se calculan **una sola vez** con las 3 líneas de `sr()` copiadas tal cual del .tsx (en la consola de cualquier navegador) y se guardan en `test/golden/rng_vectors.json`. La validación definitiva es la prueba de mapas de la iteración 6 contra `referencia_mapas.json`.
```gdscript
extends GdUnitTestSuite

const SeededRng := preload("res://src/core/seeded_rng.gd")


func test_req_tec_021_matches_prototype_sequence() -> void:
	var golden: Dictionary = GoldenData.load_json("rng_vectors.json")
	for seed_key: String in golden:
		var rng: SeededRng = SeededRng.new(int(seed_key))
		for expected: float in golden[seed_key]:
			assert_float(rng.next_float()).is_equal_approx(expected, 1e-12)


func test_p_tec_04_same_seed_same_sequence() -> void:
	var a: SeededRng = SeededRng.new(3)
	var b: SeededRng = SeededRng.new(3)
	for i: int in 1000:
		assert_float(a.next_float()).is_equal(b.next_float())
```

**Verde:** `src/core/seeded_rng.gd`. Es mulberry32 sobre los enteros de 64 bits de GDScript con máscara de 32 bits. Se verificó contra `sr()` (L268): `seed=(seed+0x6d2b79f5)|0; x=imul(seed^(seed>>>15),1|seed); x=(x+imul(x^(x>>>7),61|x))^x; return ((x^(x>>>14))>>>0)/2^32`. Trabajar siempre en uint32 enmascarado hace equivalentes `|0`, `>>>` y `imul`, porque los 32 bits bajos se conservan.
```gdscript
class_name SeededRng
extends RefCounted
## Port de sr()/mulberry32 de la Page (REQ-TEC-021). Determinista (P-TEC-04).

const MASK32: int = 0xFFFFFFFF
const INCREMENT: int = 0x6D2B79F5
const TWO_POW_32: float = 4294967296.0

var _state: int


func _init(seed_value: int) -> void:
	_state = seed_value & MASK32


func next_float() -> float:
	_state = (_state + INCREMENT) & MASK32
	var t: int = _state
	t = _imul(t ^ (t >> 15), t | 1)
	t ^= (t + _imul(t ^ (t >> 7), t | 61)) & MASK32
	return float((t ^ (t >> 14)) & MASK32) / TWO_POW_32


static func _imul(a: int, b: int) -> int:
	return (a * b) & MASK32
```

**Rojo:** `test/unit/test_progression.gd` (CAM-001/002, P-CAM-01)
```gdscript
func test_req_cam_001_exp_needed_is_30_plus_22_per_level() -> void:
	assert_int(Progression.exp_needed(1)).is_equal(52)
	assert_int(Progression.exp_needed(2)).is_equal(74)


func test_req_cam_002_level_up_loops_and_queues_choices() -> void:
	var run: RunState = RunState.new_run()
	var p: Progression = Progression.new(run)
	p.gain_exp(52 + 74)               # dos subidas seguidas
	assert_int(run.level).is_equal(3)
	assert_int(run.pending_level_ups).is_equal(2)
	assert_bool(run.exp < Progression.exp_needed(run.level)).is_true()  # P-CAM-01
```
**Verde:** `Progression.gain_exp()` hace un bucle `while run.exp >= exp_needed(run.level)`. **Refactor:** la curación de +15 y el `max_hp +4` se mueven a `tuning.gd`, y la señal `level_up` la consume la UI.

**Rojo (integración):** `test/integration/test_game_flow.gd` (ALC-001, P-FLU-01, P-FLU-04)
```gdscript
func test_req_alc_001_stage_order() -> void:
	var flow: GameFlow = GameFlow.new(RunState.new_run())
	flow.start_new_game()
	var seen: Array[String] = [flow.current_stage_id()]
	while flow.current_stage_id() != "camp_b1":
		flow.complete_current_stage()
		seen.append(flow.current_stage_id())
	assert_array(seen).is_equal(["c1", "tut", "c3", "b1", "camp_b1"])
	flow.continue_from_camp()
	assert_str(flow.requested_stage_id()).is_equal("b2")  # intenta cargar 4.2
```

Las demás iteraciones siguen el mismo patrón. Cada Gherkin "Automática" de las specs se convierte en una prueba, y cada "Manual" en una fila de la hoja de prueba manual (DOD-05).

### Refactorización transversal (al cerrar cada iteración)
- Ningún número mágico: todo va en `tuning.gd`, con un comentario que cita el REQ.
- Las funciones de más de 40 líneas se dividen. Cada archivo de `sim/` tiene una sola responsabilidad.
- Sin `get_node()` con rutas largas: `@export` y `@onready` con `assert(node != null)` en `_ready`.
- Perfilado de la 4.1 con 6 enemigos, 400 partículas y 60 textos: ≤ 16,6 ms por cuadro en el escritorio modesto y en el celular, sin asignaciones por cuadro (monitor `Object count` estable).

---

## 5. Checklist de verificación

**TDD**
- [ ] Cada REQ "Automática" o "Ambas" tiene al menos una prueba con su ID; cada P-* tiene su prueba de propiedad.
- [ ] Las pruebas se escribieron antes del código (historial: commit `test:` antes del `feat:`).
- [ ] La suite completa corre sin ventana en CI, en verde; la corrida aleatoria larga de la 4.1 pasa (DOD-02).
- [ ] Los pendientes PEND-05 a PEND-11 aparecen como *skipped* con su ID, nunca como "pasa".

**Linter y GDScript**
- [ ] `gdformat --check` y `gdlint` sin hallazgos; `--check-only` sin errores.
- [ ] Tipado estático en todo: variables, parámetros, retornos, `Array[T]` y `Dictionary[K, V]` donde aplique. Cero avisos `UNTYPED_DECLARATION` o `UNSAFE_*`.
- [ ] Nombres: `snake_case` en funciones, variables y señales; `PascalCase` en clases; `UPPER_SNAKE_CASE` en constantes.
- [ ] La lógica en `RefCounted` no conoce nodos; la UI escucha señales.

**Bases del concurso**
- [ ] Godot 4.7.2 estándar, solo GDScript.
- [ ] `project.godot` en la raíz; `.gitignore` con `.godot/`; `docs/.gdignore` y `docs/.nojekyll` presentes.
- [ ] Exportación web sin hilos a `docs/index.html`, probada en Chrome y Edge de escritorio y en incógnito.
- [ ] Audio solo tras la interacción en "Jugar".
- [ ] Ningún archivo > 100 MB; sin recursos de terceros (REQ-ALC-006).
- [ ] README completo; release `v1.0-pyweekend` con el .zip de Windows (al cierre del proyecto).
- [ ] Riesgos anotados: duración de 10–15 min y créditos (fuera de la fase 1).

**Specs y prototipo**
- [ ] Mapas, sprites, fuente y cadenas iguales a las de referencia (golden).
- [ ] Las decisiones OBS-01, 04, 06, 07, 13, 15, 17 y 18 están aplicadas (manda la spec).
- [ ] Release sin ganchos ni "Elegir sección"; depuración con ambos (DOD-11).
- [ ] El recorrido de punta a punta de `15-definicion-de-terminado.md` funciona en escritorio, web y celular.

**Buenas prácticas de plataforma**
- [ ] Tiempo por cuadro estable (dt acotado, sin asignaciones ni cargas en el juego, todo generado al arrancar).
- [ ] Entrada, simulación y presentación separadas; pausa automática al perder el foco (TEC-018).
- [ ] Estado de partida con instantánea y restauración atómica (`RunState.snapshot()`) para el reintento (P-JUG-05, P-FLU-02).
- [ ] Escalado entero sin borroso; márgenes y zonas seguras en táctil; botones ≥ 44 px (CTL-020).
- [ ] Accesibilidad base: silencio con M, textos con variante táctil o teclado, texto legible a 1280×720, sin parpadeos excesivos (temblor y hit-stop acotados).
