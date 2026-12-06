# Prototipo de referencia: Etsa y el demonio Iwia (versión publicada edits45)

- fuente/etsa_iwia.tsx: código fuente completo del prototipo publicado (módulo React + canvas 2D).
  Sprites (píxel art en texto), mapas (arreglo M de casillas), diálogos, códice y lógica están dentro.
  Los ganchos de prueba están en `window.__etsa` (busca `const api = {` cerca de la línea 3845):
  map(), state(), go(i), warp(x,y), P, feas(), R(), ents(), npcs(), done(), iw(), camp(), dove(),
  touch(), touchLay(), setTouch(v), tut(n), tutGo(n), tutSkip(), clearOv(), cineSt(), cineTo(si,li), sun(), hl().
- build/game.js + build/index.html: el mismo juego compilado a JS plano. Abre index.html en un navegador
  (lienzo de 1280x720); expone `createGame(canvas, box)` y luego `window.__etsa`.
- pruebas/: scripts de puppeteer que usé para jugar automáticamente y medir (bot41.js, mini_bot3.js, cine_test.js).
  Apuntan a rutas de mi computadora; ajusta la ruta de index.html antes de correrlos.
- DURACIONES.md: duración medida por nivel (total 14:51).
