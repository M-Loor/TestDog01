const puppeteer = require("puppeteer-core");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BOT_SRC = `
window.__play41 = function(skill, capSec) {
  return new Promise((resolve) => {
    const E = window.__etsa;
    const solidT = (t) => t === 3 || t === 4 || t === 6 || t === 14 || t === 15 || t === 17;
    const RIVERS = [[19, 22], [37, 41]];
    const held = new Set();
    const down = (code) => {
      if (held.has(code)) return;
      held.add(code);
      window.dispatchEvent(new KeyboardEvent("keydown", { code, key: code.replace("Key", "").toLowerCase(), bubbles: true }));
    };
    const up = (code) => {
      if (!held.has(code)) return;
      held.delete(code);
      window.dispatchEvent(new KeyboardEvent("keyup", { code, key: code.replace("Key", "").toLowerCase(), bubbles: true }));
    };
    const only = (codes) => {
      for (const c of [...held]) if (codes.indexOf(c) < 0) up(c);
      for (const c of codes) down(c);
    };
    const allUp = () => { for (const c of [...held]) up(c); };
    const tap = (code) => {
      window.dispatchEvent(new KeyboardEvent("keydown", { code, key: code.replace("Key", "").toLowerCase(), bubbles: true }));
      setTimeout(() => window.dispatchEvent(new KeyboardEvent("keyup", { code, key: code.replace("Key", "").toLowerCase(), bubbles: true })), 40);
    };

    E.go(3);
    const startAt = performance.now();
    let phase = "boot";
    let falls = 0, lastSnap = { x: 0, y: 0, t: -1 };
    let hpMin = 999, dmgHits = 0, prevHp = 100, eats = 0, prevCht = 2, dove0 = 3;
    let firstEnemy = -1, firstRiver = -1, firstFeather = -1, arenaT = -1;
    let lastX = 0, lastY = 0, stillT = 0, confuseT = 0, emptyWait = 0;
    let lastSafe = [0, 0];
    let ticks = 0;

    const boot = () => {
      E.clearOv();
      const r = E.R();
      r.lvl = 1; r.maxHp = 100; r.hp = 100; r.dmg = 1; r.cht = 2; r.poison = 0; r.pk = {};
      r.birds = []; r.flags = ["amuleto"]; r.dove = 3; r.time = 0; r.kills = 0;
      E.P.ammo = 8; E.P.wpn = 0;
      prevHp = 100; prevCht = 2; dove0 = 3; hpMin = 100;
      phase = "play";
    };

    const bfs = (sx, sy, tx, ty, M, MW, MH) => {
      const ok = (x, y) => {
        if (x < 1 || y < 1 || x >= MW - 1 || y >= MH - 1) return false;
        const t = M[y * MW + x];
        return !solidT(t) && t !== 8 && t !== 9;
      };
      sx = sx | 0; sy = sy | 0; tx = tx | 0; ty = ty | 0;
      if (!ok(tx, ty)) {
        let bd = 99, bx = tx, by = ty;
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
          if (ok(tx + dx, ty + dy) && Math.abs(dx) + Math.abs(dy) < bd) { bd = Math.abs(dx) + Math.abs(dy); bx = tx + dx; by = ty + dy; }
        }
        tx = bx; ty = by;
      }
      if (!ok(sx, sy)) {
        for (const [dx, dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]) if (ok(sx+dx, sy+dy)) { sx += dx; sy += dy; break; }
      }
      const q = [[sx, sy]], seen = new Set([sy * MW + sx]), prev = new Map();
      let found = false;
      for (let i = 0; i < q.length && i < 2000; i++) {
        const [x, y] = q[i];
        if (x === tx && y === ty) { found = true; break; }
        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
          const nx = x + dx, ny = y + dy, id = ny * MW + nx;
          if (seen.has(id) || !ok(nx, ny)) continue;
          seen.add(id); prev.set(id, y * MW + x); q.push([nx, ny]);
        }
      }
      if (!found) return [];
      const path = [];
      let id = ty * MW + tx;
      while (id !== sy * MW + sx) { path.push([id % MW, (id / MW) | 0]); id = prev.get(id); if (id === undefined) break; }
      path.reverse();
      return path;
    };

    const riverBetween = (x0, x1) => {
      const a = Math.min(x0, x1) / 16, b = Math.max(x0, x1) / 16;
      for (const [l, r] of RIVERS) if (a < l + 0.2 && b > r - 0.2) return [l, r, x1 > x0];
      return null;
    };
    const onLog = (P, logs) => {
      for (const lg of logs) if (Math.abs(P.x - lg.x) <= 12 && P.y >= lg.y - 6 && P.y <= lg.y + lg.h + 6) return lg;
      return null;
    };

    const timer = setInterval(() => {
      ticks++;
      try {
        if (phase === "boot") {
          if (ticks > 4) boot();
          return;
        }
        const st = E.state();
        const r = E.R();
        const P = E.P;
        const wall = performance.now() - startAt;
        if (st.ov === "dead" || r.hp <= 0) {
          allUp(); clearInterval(timer);
          resolve({ skill, win: false, reason: "dead", time: r.time, wall: wall / 1000, hpMin, hpEnd: r.hp, cht: r.cht, kills: r.kills, doveUsed: dove0 - r.dove, falls, firstEnemy, firstRiver, firstFeather, arenaT, feathers: (st.feas || []).filter((f) => f.done).length, dmgHits, px: E.P.x, py: E.P.y, exitOpen: E.state().exitOpen, arenaSt: E.map().arena.st, feathersDone: (E.feas()||[]).filter((f)=>f.done).length, ammo: E.P.ammo, ents: E.ents().filter(e=>!e.dead).length });
          return;
        }
        if (st.scene === "camp" || st.stageI !== 3) {
          allUp(); clearInterval(timer);
          resolve({ skill, win: true, reason: "exit", time: r.time, wall: wall / 1000, hpMin, hpEnd: prevHp, cht: prevCht, kills: r.kills, doveUsed: dove0 - r.dove, falls, firstEnemy, firstRiver, firstFeather, arenaT, feathers: 2, dmgHits, px: E.P.x, py: E.P.y, exitOpen: E.state().exitOpen, arenaSt: E.map().arena.st, feathersDone: (E.feas()||[]).filter((f)=>f.done).length, ammo: E.P.ammo, ents: E.ents().filter(e=>!e.dead).length });
          return;
        }
        if (r.time >= capSec || wall > (capSec + 25) * 1000) {
          allUp(); clearInterval(timer);
          resolve({ skill, win: false, reason: "timeout", time: r.time, wall: wall / 1000, hpMin, hpEnd: r.hp, cht: r.cht, kills: r.kills, doveUsed: dove0 - r.dove, falls, firstEnemy, firstRiver, firstFeather, arenaT, feathers: (st.feas || []).filter((f) => f.done).length, dmgHits, px: E.P.x, py: E.P.y, exitOpen: E.state().exitOpen, arenaSt: E.map().arena.st, feathersDone: (E.feas()||[]).filter((f)=>f.done).length, ammo: E.P.ammo, ents: E.ents().filter(e=>!e.dead).length });
          return;
        }
        if (st.ov === "lvlup") {
          allUp(); tap("Digit1"); return;
        }
        if (st.ov === "codex" || st.ov === "dialog" || st.ov === "pause") {
          allUp(); E.clearOv(); return;
        }

        if (r.hp < prevHp) {
          const lost = prevHp - r.hp;
          dmgHits++;
          if (lost >= 5 && lost <= 7) falls++;
        }
        if (r.cht < prevCht) eats++;
        prevHp = r.hp; prevCht = r.cht;
        if (r.hp < hpMin) hpMin = r.hp;

        const m = E.map();
        const ents = E.ents().filter((e) => !e.dead);
        const feas = E.feas();
        const logs = m.logs || [];
        const arena = m.arena;

        if (firstEnemy < 0) {
          const n = ents.find((e) => e.k !== "lazo" && Math.hypot(e.x - P.x, e.y - P.y) < 110);
          if (n) firstEnemy = r.time;
        }
        if (firstRiver < 0 && P.x > 19 * 16 - 20) firstRiver = r.time;
        if (firstFeather < 0 && feas.some((f) => f.done)) firstFeather = r.time;
        if (arenaT < 0 && arena.st === 1) arenaT = r.time;

        // stuck / snap
        if (Math.hypot(P.x - lastX, P.y - lastY) < 1.5) stillT += 0.05; else stillT = 0;
        lastX = P.x; lastY = P.y;
        if (confuseT > 0) confuseT -= 0.05;
        if (emptyWait > 0) emptyWait -= 0.05;

        // reload / eat / dove
        const decent = skill === "decent";
        if (P.ammo <= 0) {
          if (decent) { tap("KeyC"); }
          else {
            if (emptyWait <= 0 && confuseT <= 0) { confuseT = 0.8 + Math.random() * 0.8; emptyWait = 0.01; }
            else if (confuseT <= 0) tap("KeyC");
          }
        } else if (decent && P.ammo <= 2) tap("KeyC");
        if (decent && r.hp <= 70 && r.hp < r.maxHp && r.cht > 0) tap("KeyR");
        if (!decent && r.hp <= 40 && r.hp < r.maxHp && r.cht > 0) tap("KeyR");
        if (decent && r.dove > 0 && (r.hp <= 28 || (arena.st === 1 && r.hp <= 50))) tap("KeyV");

        // target
        let tg = null;
        const nextF = feas.find((f) => !f.done);
        if (st.exitOpen) tg = { x: m.ex[0], y: m.ex[1], k: "exit" };
        else if (nextF) tg = { x: nextF.x, y: nextF.y, k: "feather", f: nextF };
        else tg = { x: m.ex[0], y: m.ex[1], k: "exit" };

        // enemies
        let near = null, nd = 1e9, nearLazo = null, ld = 1e9;
        for (const e of ents) {
          const d = Math.hypot(e.x - P.x, e.y - P.y);
          if (e.k === "lazo") { if (d < ld) { ld = d; nearLazo = e; } }
          else if (d < nd) { nd = d; near = e; }
        }
        const threat = near && nd < (decent ? 130 : 90);
        const melee = (near && nd < 36) || (nearLazo && ld < 32);

        // blow feather
        if (tg.k === "feather" && Math.hypot(P.x - tg.x, P.y - tg.y) < 14) {
          const lazoClose = ents.some((e) => e.k === "lazo" && Math.hypot(e.x - P.x, e.y - P.y) < (decent ? 48 : 28));
          if (!decent || !lazoClose) {
            const keys = ["KeyE"];
            if (threat) keys.push("KeyJ");
            only(keys);
            return;
          }
        }

        // river crossing
        const rv = riverBetween(P.x, tg.x);
        const lgNow = onLog(P, logs);
        if (rv || lgNow) {
          const goingRight = !rv || rv[2];
          const L = rv ? rv[0] : RIVERS.find((b) => P.x / 16 >= b[0] - 1 && P.x / 16 <= b[1] + 1);
          const left = rv ? rv[0] : (L ? L[0] : 19);
          const right = rv ? rv[1] : (L ? L[1] : 22);
          const bankX = goingRight ? left * 16 - 10 : right * 16 + 26;
          const farX = goingRight ? right * 16 + 24 : left * 16 - 10;
          if (lgNow) {
            // ride and walk across
            const keys = [];
            if (goingRight) keys.push("KeyD"); else keys.push("KeyA");
            if (threat) keys.push("KeyJ");
            only(keys);
            return;
          }
          // mediocre sometimes walks in
          if (!decent && Math.random() < 0.22 && P.x > left * 16 - 30 && P.x < right * 16 + 30) {
            only(goingRight ? ["KeyD"] : ["KeyA"]);
            return;
          }
          // go to bank, wait for a log at our y
          const waitTol = decent ? 18 : 8;
          let best = null, bd = 1e9;
          for (const lg of logs) {
            if (lg.x < left * 16 || lg.x > right * 16 + 16) continue;
            const mid = lg.y + lg.h * 0.45;
            const eta = (P.y - mid) / (lg.vy || 1);
            const score = Math.abs(mid - P.y) + (eta > 0 && eta < 1.2 ? 0 : 20);
            if (score < bd) { bd = score; best = lg; }
          }
          if (best && Math.abs((best.y + best.h * 0.45) - P.y) <= waitTol && Math.abs(P.x - bankX) < 22) {
            only(goingRight ? ["KeyD"] : ["KeyA"]);
            return;
          }
          // align y with approaching log and stay on bank
          let ty = P.y;
          if (best) ty = best.y + best.h * 0.45;
          const keys = [];
          if (P.x < bankX - 4) keys.push("KeyD");
          else if (P.x > bankX + 4) keys.push("KeyA");
          if (P.y < ty - 4) keys.push("KeyS");
          else if (P.y > ty + 4) keys.push("KeyW");
          if (threat) keys.push("KeyJ");
          only(keys);
          return;
        }

        // combat / movement
        const keys = [];
        if (threat) keys.push("KeyJ");
        // kite
        if (decent && melee && near) {
          const ux = P.x - near.x, uy = P.y - near.y, d = Math.hypot(ux, uy) || 1;
          const kx = P.x + (ux / d) * 40, ky = P.y + (uy / d) * 40;
          if (kx > P.x + 3) keys.push("KeyD"); else if (kx < P.x - 3) keys.push("KeyA");
          if (ky > P.y + 3) keys.push("KeyS"); else if (ky < P.y - 3) keys.push("KeyW");
          only(keys);
          return;
        }
        if (!decent && melee && Math.random() < 0.35) {
          // sometimes just shoot without backing off
          only(["KeyJ"]);
          return;
        }

        // follow path
        let destX = tg.x, destY = tg.y;
        if (stillT > 5) { destX = P.x + (Math.random() < 0.5 ? 80 : -40); destY = P.y + (Math.random() < 0.5 ? 40 : -40); stillT = 0; }
        const path = bfs(P.x / 16, P.y / 16, destX / 16, destY / 16, m.M, m.MW, m.MH);
        let wx = destX, wy = destY;
        if (path.length) {
          const step = path[Math.min(2, path.length - 1)];
          wx = step[0] * 16 + 8; wy = step[1] * 16 + 8;
        }
        if (wx > P.x + 3) keys.push("KeyD");
        else if (wx < P.x - 3) keys.push("KeyA");
        if (wy > P.y + 3) keys.push("KeyS");
        else if (wy < P.y - 3) keys.push("KeyW");
        only(keys);
      } catch (err) {
        allUp(); clearInterval(timer);
        resolve({ skill, win: false, reason: "error", error: String(err), time: 0, wall: (performance.now() - startAt) / 1000 });
      }
    }, 50);
  });
};
`;

async function runBatch(n, skill, cap) {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
           "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows",
           "--disable-renderer-backgrounding"],
    defaultViewport: { width: 640, height: 360 },
  });
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:8850/index.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__etsa);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { get: () => false });
    Object.defineProperty(document, "visibilityState", { get: () => "visible" });
  });
  await page.evaluate(BOT_SRC);
  const results = [];
  for (let i = 0; i < n; i++) {
    const r = await page.evaluate((skill, cap) => window.__play41(skill, cap), skill, cap);
    results.push(r);
    console.log(skill, i + 1, r.win ? "WIN" : "LOSS", r.reason, "t=" + (r.time && r.time.toFixed ? r.time.toFixed(1) : r.time), "hpMin=" + r.hpMin, "falls=" + r.falls, "kills=" + r.kills);
  }
  await browser.close();
  return results;
}

(async () => {
  const cap = 80;
  const med = await runBatch(5, "mediocre", cap);
  const dec = await runBatch(5, "decent", cap);
  const summarize = (arr) => {
    const wins = arr.filter((r) => r.win);
    const times = wins.map((r) => r.time).sort((a, b) => a - b);
    const avg = (xs) => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
    return {
      n: arr.length,
      wins: wins.length,
      losses: arr.length - wins.length,
      rate: wins.length / arr.length,
      reasons: arr.reduce((o, r) => { o[r.reason] = (o[r.reason] || 0) + 1; return o; }, {}),
      timeAvg: avg(times),
      timeMin: times[0] || null,
      timeMax: times.length ? times[times.length - 1] : null,
      hpMinAvg: avg(arr.map((r) => r.hpMin).filter((x) => x != null && x < 999)),
      fallsAvg: avg(arr.map((r) => r.falls || 0)),
      killsAvg: avg(arr.map((r) => r.kills || 0)),
      doveAvg: avg(arr.map((r) => r.doveUsed || 0)),
      firstEnemyAvg: avg(arr.map((r) => r.firstEnemy).filter((x) => x >= 0)),
      firstRiverAvg: avg(arr.map((r) => r.firstRiver).filter((x) => x >= 0)),
      firstFeatherAvg: avg(arr.map((r) => r.firstFeather).filter((x) => x >= 0)),
      arenaAvg: avg(arr.map((r) => r.arenaT).filter((x) => x >= 0)),
      dmgHitsAvg: avg(arr.map((r) => r.dmgHits || 0)),
    };
  };
  const out = { mediocre: { summary: summarize(med), runs: med }, decent: { summary: summarize(dec), runs: dec } };
  fs.writeFileSync("/workspace/playtest/ronda_final/bot41_results.json", JSON.stringify(out, null, 2));
  console.log(JSON.stringify({ mediocre: out.mediocre.summary, decent: out.decent.summary }, null, 2));
})().catch((e) => { console.error("FATAL", e); process.exit(1); });
