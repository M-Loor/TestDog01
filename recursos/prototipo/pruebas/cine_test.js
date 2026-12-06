const puppeteer = require("puppeteer-core");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = "/workspace/playtest/ronda_final/capturas";
(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"], defaultViewport: { width: 1280, height: 720 } });
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) errs.push(m.text()); });
  await page.goto("http://127.0.0.1:8845/nuevo.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__etsa);
  const ev = (f, ...a) => page.evaluate(f, ...a);
  const rep = {};
  // A) c1 y c3 sin tocar nada: duración total solo con auto-avance
  for (const [name, idx] of [["c1", 0], ["c3", 2]]) {
    await ev((i) => window.__etsa.go(i), idx);
    const t0 = Date.now(); const lines = []; let last = "", shotDone = false;
    while (Date.now() - t0 < 120000) {
      const st = await ev(() => ({ s: window.__etsa.state().scene, c: window.__etsa.cineSt() }));
      const key = st.c.cineI + ":" + st.c.lineI;
      if (key !== last) { lines.push([key, +((Date.now() - t0) / 1000).toFixed(1)]); last = key; }
      if (st.s !== "cine") break;
      await sleep(50);
    }
    rep[name] = { auto_total_s: +((Date.now() - t0) / 1000).toFixed(1), lines: lines.length };
  }
  // B) controles en c1: Enter con texto a medias, Enter con texto completo, Backspace retiene, Shift, Tab
  await ev(() => window.__etsa.go(0));
  await sleep(300);
  let c = await ev(() => window.__etsa.cineSt());
  await page.keyboard.press("Enter"); await sleep(80);       // completa la línea 0
  let c1 = await ev(() => window.__etsa.cineSt());
  await page.keyboard.press("Enter"); await sleep(80);       // avanza a la línea 1
  let c2 = await ev(() => window.__etsa.cineSt());
  await page.keyboard.press("Backspace"); await sleep(100);  // retrocede y retiene
  let c3 = await ev(() => window.__etsa.cineSt());
  await sleep(3500);                                          // más que la lectura mínima: NO debe avanzar
  let c4 = await ev(() => window.__etsa.cineSt());
  await page.keyboard.press("Enter"); await sleep(100);      // avanza manual, libera el auto
  let c5 = await ev(() => window.__etsa.cineSt());
  await page.keyboard.down("ShiftLeft"); await sleep(1500); await page.keyboard.up("ShiftLeft");
  let c6 = await ev(() => window.__etsa.cineSt());
  await page.keyboard.press("Tab"); await sleep(300);
  let c7 = await ev(() => ({ scene: window.__etsa.state().scene, stageI: window.__etsa.state().stageI }));
  rep.controles = { inicio: c, enter_completa: c1, enter_avanza: c2, backspace_retrocede: c3, tras_3_5s_sigue_en_la_misma: c4, enter_tras_retroceso: c5, tras_shift: c6, tab_salta: c7 };
  // C) captura de la pesadilla con el texto pedido
  await ev(() => window.__etsa.go(0)); await sleep(2800);
  await page.screenshot({ path: OUT + "/40_cine_c1_auto.png" });
  rep.errs = errs;
  fs.writeFileSync("/workspace/playtest/ronda_final/cine_test.json", JSON.stringify(rep, null, 2));
  console.log(JSON.stringify(rep, null, 1));
  await browser.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });
