## Qué se especifica

- **Parte:** DOD · Definición de terminado global y certificación de la entrega 1 a 4.1.
- **Alcance:** cuándo se considera terminado el juego del nivel 1 al 4.1 inclusive, cómo se certifica cada parte y la prueba de punta a punta.
- **Fuera de alcance:** 4.2 en adelante (ver 00-indice.md).
- **Fuente:** Page "Etsa y el demonio Iwia — Prototipo completo" (https://cursor.com/canvas/store-bb5670b0-0965-4378-904a-d452d30d2cf9/cd732605-a191-470a-80bf-3eaba4735714); FORMATO.md; archivos 01 a 14.
- **Versión:** 1.1 · **Fecha:** 2026-12-06 · **Estado:** Borrador con las decisiones de Luis del 2026-12-06.

## Requisitos

Este archivo no define comportamiento del juego. Define las condiciones de cierre (DOD-NN), cada una verificable con pasa o no pasa.

| ID | Condición | Cómo se verifica |
|---|---|---|
| DOD-01 | Los 262 requisitos de 01 a 13 tienen su criterio Gherkin ejecutado y en pasa. Un caso no probado cuenta como no pasa. | Matriz 14 con resultado por fila |
| DOD-02 | Las propiedades P de 01 a 13 se comprueban con pruebas automáticas que corren en cada build (incluida una corrida aleatoria larga de la 4.1). | Reporte de pruebas del build |
| DOD-03 | Los 13 archivos de partes tienen la certificación firmada con build y fecha. | Tabla de certificación de esta parte |
| DOD-04 | El checklist de fidelidad de cada parte está completo comparando lado a lado con la Page (mismas pantallas, textos, colores, tiempos). | Capturas lado a lado adjuntas |
| DOD-05 | La prueba jugable manual de cada parte y la de punta a punta (abajo) pasaron con al menos 1 persona que no hizo el desarrollo. | Hoja de la prueba firmada |
| DOD-06 | Ningún texto, nombre ni diálogo difiere del prototipo (comparación automática de cadenas contra la Page). | Prueba de cadenas |
| DOD-07 | No hay desvíos de diseño sin acuerdo: toda diferencia con la Page está aprobada por Luis por escrito o figura en las decisiones de Luis del 2026-12-06 de 00-indice.md. | Lista de desvíos aprobados |
| DOD-08 | PEND-01 a PEND-04 están decididos (2026-12-06). Los Pendientes abiertos PEND-05 a PEND-11 de 00-indice.md están respondidos por Luis y reflejados en las specs antes de certificar los requisitos que dependen de ellos; los requisitos con estado "Pendiente de reflejar en el prototipo" se certifican contra la spec, no contra la Page. | 00-indice.md actualizado |
| DOD-09 | El build corre en Godot 4.3 o superior con GDScript en escritorio, web y celular táctil (decisión de Luis 2026-12-06, PEND-04), y los requisitos táctiles se certifican en esta entrega en un celular táctil real. | Build ejecutable por plataforma y casos táctiles ejecutados |
| DOD-10 | Una partida completa desde "Jugar" hasta "Continuar ▸ 4.2 Baja: La cueva" se juega sin errores ni bloqueos, en cada una de las 3 plataformas. | Prueba de punta a punta por plataforma |
| DOD-11 | El build de release no contiene ganchos de prueba ni "Elegir sección"; el build de depuración contiene ambos (REQ-TEC-027 a REQ-TEC-034, REQ-FLU-003, REQ-FLU-025, REQ-ALC-009). | Prueba de humo sobre los dos builds |

## Propiedades e invariantes

- **P-DOD-01 (seguridad):** ninguna parte se marca cerrada sin firma del desarrollador.
- **P-DOD-02 (causalidad):** la entrega se cierra solo después de cerrar las 13 partes y la matriz 14.
- **P-DOD-03 (acotación):** casos pasados ≤ casos totales en cada parte; el total es exactamente el de la matriz 14.

## Tabla de valores de ajuste

No aplica: los valores están en cada parte.

## Prueba jugable manual

Prueba de punta a punta (una persona; se hace completa en escritorio con teclado y mouse, en web y en celular táctil, porque los requisitos táctiles se certifican en esta entrega):

| Aspecto | Qué mirar | Pasa | No pasa |
|---|---|---|---|
| Ritmo | Tiempo de "Jugar" al campamento de la 4.1 (anotarlo) | Coherente con la meta de Luis: juego completo ≤ 15 min y tutorial ≈ 1,5 min | Se siente largo o con tramos muertos |
| Feel | Disparar, golpear, bloquear, soplar, cruzar el río | Responde al instante y se siente igual que la Page | Se siente distinto a la Page |
| Dificultad | Caídas y derrotas en la 4.1 (anotar intentos) | La persona termina la 4.1 sin ayuda externa | Abandona, o la termina sin recibir ningún daño |
| Legibilidad | Textos, HUD, códices, flechas | Se entiende qué hacer sin ayuda externa | La persona pregunta qué hacer |

Recorrido:
1. Título → "Jugar" → ver y avanzar la Pesadilla (probar Shift, Retroceso y al final dejar terminar el cartel).
2. Tutorial completo sin saltar; anotar el tiempo. En el paso 6, recoger el chontaduro sin comerlo (el paso no avanza) y luego comerlo con R.
3. La verdad: ver el vuelo del amuleto y el collar de la paloma que desaparece; al terminar, la 4.1 empieza sin otro cartel antes de "AMAZONÍA BAJA".
4. 4.1: leer los códices de entrada, recargar con C, caer al río al menos una vez, bajar el puente, llamar a Yápankam una vez (el camino no abre las espinas ni el ojo de piedra), activar el ojo de piedra, abrir el cofre, pasar la emboscada, revivir las 2 plumas, llegar a la salida.
5. Campamento: comprar una mejora y continuar hasta que empiece la 4.2.
6. En el build de depuración, repetir desde "Elegir sección" la 4.1 y morir a propósito para probar "ETSA CAYÓ" y el reintento; comprobar que las etapas posteriores a la 4.1 salen en gris y no se pueden elegir.
7. En el build de release, comprobar que el título solo tiene "Jugar", "Controles" y "Leyenda e invención".

## Checklist de fidelidad al prototipo

- [ ] Recorrido completo grabado en video junto a la Page en las mismas acciones.
- [ ] Diferencias encontradas anotadas y aprobadas o corregidas.
- [ ] Separación leyenda / invento respetada en todos los textos (páginas, códices, cinemáticas).
- [ ] Cada diferencia con la Page figura en las decisiones de Luis de 00-indice.md.

## Trazabilidad

| Condición | Archivos | Verificación |
|---|---|---|
| DOD-01, DOD-02 | 01–13, 14 | Automática + Manual |
| DOD-03 a DOD-05 | 01–13 | Manual |
| DOD-06 | 01, 07, 09, 10, 11, 12, 13 | Automática |
| DOD-07, DOD-08 | 00 | Manual |
| DOD-09, DOD-10 | 01, 02, 03, 10 | Manual |
| DOD-11 | 01, 02, 10 | Automática |

## Certificación del desarrollador

### Certificación por parte

| Archivo | Requisitos | Propiedades | Casos pasados | Build | Fecha | Firma |
|---|---|---|---|---|---|---|
| 01-alcance-y-vision.md | 9 | 4 | / 9 | | | |
| 02-presentacion-tecnica.md | 34 | 7 | / 34 | | | |
| 03-controles.md | 25 | 4 | / 25 | | | |
| 04-jugador.md | 18 | 7 | / 18 | | | |
| 05-combate-y-armas.md | 21 | 5 | / 21 | | | |
| 06-objetos-y-recursos.md | 18 | 4 | / 18 | | | |
| 07-aves-y-yapankam.md | 20 | 7 | / 20 | | | |
| 08-enemigos.md | 17 | 4 | / 17 | | | |
| 09-ui-hud-y-textos.md | 23 | 4 | / 23 | | | |
| 10-flujo-menus-y-cinematicas.md | 25 | 5 | / 25 | | | |
| 11-tutorial.md | 17 | 4 | / 17 | | | |
| 12-nivel-4-1-rio-crecido.md | 19 | 5 | / 19 | | | |
| 13-campamento-y-progresion.md | 16 | 3 | / 16 | | | |
| 14-matriz-de-trazabilidad.md | 262 | — | / 262 | | | |

### Certificación de la entrega

| Campo | Valor |
|---|---|
| Desarrollador | |
| Build (commit / versión) | |
| Plataformas probadas (escritorio, web, celular táctil) | |
| Fecha | |
| DOD-01 a DOD-11 en pasa | / 11 |
| Pendientes abiertos aceptados por Luis | |
| Firma | |

