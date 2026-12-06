const puppeteer = require("puppeteer-core");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const BUILD = process.argv[2], TRIALS = +process.argv[3] || 3, PORT = process.argv[4] || 8845;
(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"], defaultViewport: { width: 1280, height: 720 } });
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/${BUILD}.html`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__etsa);
  const ev = (f, ...a) => page.evaluate(f, ...a);
  const res = [];
  for (let tr = 0; tr < TRIALS; tr++) {
    await ev(() => window.__etsa.go(6));
    await sleep(400);
    // pasar el diálogo
    for (let k = 0; k < 30; k++) {
      const st = await ev(() => window.__etsa.state());
      if (st.ov !== "dialog") break;
      await page.keyboard.press("Enter"); await sleep(250);
    }
    const t0 = await ev(() => window.__etsa.R().time);
    let pauses = 0, deaths = 0, minHp = 999, hit = 0, strafe = 1, lastSw = Date.now(), down = {};
    const setKey = async (k, on) => { if (!!down[k] === on) return; down[k] = on; if (on) await page.keyboard.down(k); else await page.keyboard.up(k); };
    await page.mouse.move(640, 360); await page.mouse.down();
    let mouseDown = true, done = false, tEnd = null;
    const wall0 = Date.now();
    while (Date.now() - wall0 < 150000) {
      const s = await ev(() => { const E = window.__etsa, st = E.state(); return { st, P: { x: E.P.x, y: E.P.y }, j: E.jag(), cam: E.cam(), bd: E.bossDead(), R: E.R().time, hp: E.R().hp, mhp: E.R().maxHp }; });
      if (s.st.ov === "dead") { deaths++; await page.keyboard.press("Enter"); await sleep(400); continue; }
      if (s.st.ov === "pause") { pauses = (typeof pauses === "number" ? pauses : 0) + 1; await page.keyboard.press("Enter"); await sleep(200); continue; }
      if (s.st.ov === "dialog" || s.st.ov === "codex" || s.st.ov === "lvlup") { await page.keyboard.press("Enter"); await sleep(150); continue; }
      minHp = Math.min(minHp, s.hp);
      if (s.bd || (s.j && s.j.dead)) { tEnd = s.R; done = true; break; }
      if (s.st.scene !== "top") { tEnd = s.R; done = true; break; }
      if (s.j) {
        const dx = s.j.x - s.P.x, dy = s.j.y - s.P.y, d = Math.hypot(dx, dy) || 1;
        // apuntar
        const sx = (s.j.x - s.cam.camX) * 4, sy = (s.j.y - 10 - s.cam.camY) * 4;
        await page.mouse.move(Math.max(2, Math.min(1277, sx)), Math.max(2, Math.min(717, sy)));
        // moverse: mantener ~95 px, rodear
        if (Date.now() - lastSw > 1600) { strafe *= -1; lastSw = Date.now(); }
        const ux = dx / d, uy = dy / d;
        let mx = 0, my = 0;
        if (d < 80) { mx -= ux; my -= uy; } else if (d > 120) { mx += ux; my += uy; }
        mx += -uy * strafe * 0.8; my += ux * strafe * 0.8;
        await setKey("KeyD", mx > 0.3); await setKey("KeyA", mx < -0.3);
        await setKey("KeyS", my > 0.3); await setKey("KeyW", my < -0.3);
        // esquivar con dash si está cerca y el jaguar se prepara
        if (d < 55 && (s.j.st === "lw" || s.j.st === "bw")) { await page.keyboard.press("Space"); }
        // comer chontaduro si poca vida
        if (s.hp < s.mhp * 0.35) await page.keyboard.press("KeyR");
      }
      await sleep(40);
    }
    for (const k of Object.keys(down)) await setKey(k, false);
    await page.mouse.up();
    const fin = await ev(() => ({ time: window.__etsa.R().time, hp: window.__etsa.R().hp }));
    const jf = await ev(() => window.__etsa.jag()); res.push({ jag_hp_end: jf ? Math.round(jf.hp) : null, pauses, trial: tr, done, fight_s: tEnd !== null ? +(tEnd - t0).toFixed(1) : null, deaths, minHp: Math.round(minHp), wall_s: +((Date.now() - wall0) / 1000).toFixed(1) });
    console.log(JSON.stringify(res[res.length - 1]));
  }
  fs.writeFileSync(`/workspace/playtest/ronda_final/mini3_${BUILD}.json`, JSON.stringify({ res, errs }, null, 2));
  console.log("errs", errs);
  await browser.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });
