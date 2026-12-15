const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let currentLevelIdx = 0, currentSkin = "mario", sfxEnabled = true;
let score = 0, coinCount = 0, gameState = "PLAYING", cameraX = 0, fireCooldown = 0;
const gravity = 0.62, keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.code] = true;
  if ((e.code === "KeyF" || e.code === "ShiftLeft" || e.code === "ShiftRight") && gameState === "PLAYING") shootFireball();
  if (e.code === "KeyR" && gameState !== "PLAYING") { if (gameState === "ALLCLEAR") currentLevelIdx = 0; loadLevel(currentLevelIdx); }
  if (e.code === "Enter" && gameState === "LEVELCLEAR") {
    currentLevelIdx++; document.getElementById("levelSelect").value = currentLevelIdx; loadLevel(currentLevelIdx);
  }
});
window.addEventListener("keyup", (e) => keys[e.code] = false);
document.getElementById("skinSelect").addEventListener("change", (e) => { currentSkin = e.target.value; e.target.blur(); });
document.getElementById("levelSelect").addEventListener("change", (e) => { currentLevelIdx = parseInt(e.target.value, 10); loadLevel(currentLevelIdx); e.target.blur(); });
document.getElementById("muteBtn").addEventListener("click", (e) => { sfxEnabled = !sfxEnabled; e.target.textContent = sfxEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF"; e.target.blur(); });

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (!sfxEnabled) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain(), now = audioCtx.currentTime;
  osc.connect(gain); gain.connect(audioCtx.destination);
  if (type === "jump") {
    osc.type = "square"; osc.frequency.setValueAtTime(190, now); osc.frequency.exponentialRampToValueAtTime(540, now + 0.14);
    gain.gain.setValueAtTime(0.07, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14); osc.start(now); osc.stop(now + 0.14);
  } else if (type === "coin") {
    osc.type = "sine"; osc.frequency.setValueAtTime(987, now); osc.frequency.setValueAtTime(1318, now + 0.07);
    gain.gain.setValueAtTime(0.09, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22); osc.start(now); osc.stop(now + 0.22);
  } else if (type === "powerup" || type === "win") {
    osc.type = "triangle"; [523, 659, 783, 1046].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.08));
    gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45); osc.start(now); osc.stop(now + 0.45);
  } else if (type === "fire" || type === "stomp") {
    osc.type = "sawtooth"; osc.frequency.setValueAtTime(300, now); osc.frequency.exponentialRampToValueAtTime(60, now + 0.12);
    gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12); osc.start(now); osc.stop(now + 0.12);
  } else {
    osc.type = "sawtooth"; osc.frequency.setValueAtTime(310, now); osc.frequency.linearRampToValueAtTime(90, now + 0.4);
    gain.gain.setValueAtTime(0.1, now); gain.gain.linearRampToValueAtTime(0.01, now + 0.4); osc.start(now); osc.stop(now + 0.4);
  }
}

let player = {}, levelData = {}, platforms = [], movers = [], blocks = [], coins = [], enemies = [], items = [], fireballs = [], flagpole = {};

function loadLevel(idx) {
  const t = LEVELS[idx];
  levelData = { name: t.name, theme: t.theme };
  platforms = t.platforms.map(p => ({ ...p })); movers = t.movers.map(m => ({ ...m }));
  blocks = t.blocks.map(b => ({ ...b })); coins = t.coins.map(c => ({ x: c.x, y: c.y, w: 18, h: 24, collected: false }));
  enemies = t.enemies.map(e => ({ ...e, w: 32, h: 32, alive: true })); items = []; fireballs = [];
  flagpole = { x: t.flagX, y: 150, w: 12, h: 260 };
  const keepPower = (gameState === "LEVELCLEAR" && player.power) ? player.power : "small";
  player = { x: 70, y: 300, w: 32, h: keepPower === "small" ? 38 : 52, vx: 0, vy: 0, speed: 5.2, jumpPower: -13.5, grounded: false, facing: 1, power: keepPower, invuln: 0 };
  cameraX = 0; gameState = "PLAYING"; updateHUD();
}

function updateHUD() {
  document.getElementById("worldDisp").textContent = levelData.name;
  document.getElementById("scoreDisp").textContent = String(score).padStart(5, "0");
  document.getElementById("coinDisp").textContent = String(coinCount).padStart(2, "0");
  document.getElementById("powerDisp").textContent = player.power.toUpperCase();
}
function rectIntersect(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
function shootFireball() {
  if (player.power !== "fire" || fireCooldown > 0) return;
  fireCooldown = 18; playSound("fire");
  fireballs.push({ x: player.facing === 1 ? player.x + player.w : player.x - 12, y: player.y + 20, w: 12, h: 12, vx: player.facing * 8, vy: 2, life: 120 });
}
function hurtPlayer() {
  if (player.invuln > 0) return;
  if (player.power !== "small") { player.power = "small"; player.y += 14; player.h = 38; player.invuln = 75; playSound("pipe"); updateHUD(); }
  else { gameState = "GAMEOVER"; playSound("die"); }
}
function update() {
  if (gameState !== "PLAYING") return;
  if (fireCooldown > 0) fireCooldown--;
  if (player.invuln > 0) player.invuln--;

  for (let m of movers) {
    m.x += m.vx; m.y += m.vy;
    if (m.x <= m.minX || m.x >= m.maxX) m.vx *= -1;
    if (m.y <= m.minY || m.y >= m.maxY) m.vy *= -1;
  }

  if (keys["ArrowLeft"] || keys["KeyA"]) { player.vx = -player.speed; player.facing = -1; }
  else if (keys["ArrowRight"] || keys["KeyD"]) { player.vx = player.speed; player.facing = 1; }
  else { player.vx *= 0.8; if (Math.abs(player.vx) < 0.1) player.vx = 0; }

  if ((keys["Space"] || keys["ArrowUp"] || keys["KeyW"]) && player.grounded) { player.vy = player.jumpPower; player.grounded = false; playSound("jump"); }

  player.x += player.vx; if (player.x < 0) player.x = 0;
  const allSolids = [...platforms, ...blocks, ...movers];
  for (let s of allSolids) {
    if (rectIntersect(player, s)) { if (player.vx > 0) player.x = s.x - player.w; else if (player.vx < 0) player.x = s.x + s.w; }
  }

  player.vy += gravity; player.y += player.vy; player.grounded = false;
  for (let s of allSolids) {
    if (rectIntersect(player, s)) {
      if (player.vy > 0) {
        player.y = s.y - player.h; player.vy = 0; player.grounded = true;
        if (s.vx) player.x += s.vx;
        if (s.warp && (keys["ArrowDown"] || keys["KeyS"])) { player.vy = -19.5; player.grounded = false; playSound("pipe"); }
      } else if (player.vy < 0) {
        player.y = s.y + s.h; player.vy = 0;
        if (s.active) {
          s.active = false; score += 200;
          if (s.item === "coin") { coinCount++; playSound("coin"); }
          else { playSound("powerup"); items.push({ x: s.x + 2, y: s.y - 28, w: 26, h: 26, vx: 1.5, vy: 0, type: s.item }); }
          updateHUD();
        }
      }
    }
  }

  if (player.y > canvas.height) { gameState = "GAMEOVER"; playSound("die"); }

  for (let i = items.length - 1; i >= 0; i--) {
    let it = items[i];
    if (it.type === "mushroom") {
      it.vy += gravity; it.x += it.vx; it.y += it.vy;
      for (let s of allSolids) { if (rectIntersect(it, s)) { if (it.vy > 0) { it.y = s.y - it.h; it.vy = 0; } else { it.vx *= -1; } } }
    }
    if (rectIntersect(player, it)) {
      score += 500; playSound("powerup");
      if (it.type === "mushroom" && player.power === "small") { player.power = "super"; player.y -= 14; player.h = 52; }
      else if (it.type === "flower") { if (player.power === "small") { player.y -= 14; player.h = 52; } player.power = "fire"; }
      items.splice(i, 1); updateHUD();
    }
  }

  for (let i = fireballs.length - 1; i >= 0; i--) {
    let f = fireballs[i]; f.vy += 0.5; f.x += f.vx; f.y += f.vy; f.life--;
    for (let s of allSolids) { if (rectIntersect(f, s)) { if (f.vy > 0) { f.y = s.y - f.h; f.vy = -6.5; } else { f.life = 0; } } }
    for (let e of enemies) { if (e.alive && rectIntersect(f, e)) { e.alive = false; f.life = 0; score += 300; playSound("stomp"); updateHUD(); } }
    if (f.life <= 0 || f.y > canvas.height) fireballs.splice(i, 1);
  }

  for (let c of coins) { if (!c.collected && rectIntersect(player, c)) { c.collected = true; coinCount++; score += 100; playSound("coin"); updateHUD(); } }
  for (let e of enemies) {
    if (!e.alive) continue; e.x += e.vx; if (e.x <= e.minX || e.x >= e.maxX) e.vx *= -1;
    if (rectIntersect(player, e)) {
      if (e.type !== "spiky" && player.vy > 0 && player.y + player.h - player.vy <= e.y + 14) { e.alive = false; player.vy = -9.5; score += 300; playSound("stomp"); updateHUD(); }
      else { hurtPlayer(); }
    }
  }

  if (rectIntersect(player, flagpole)) { score += 1000; playSound("win"); updateHUD(); gameState = (currentLevelIdx < LEVELS.length - 1) ? "LEVELCLEAR" : "ALLCLEAR"; }
  if (player.x > cameraX + 320) cameraX = player.x - 320;
}

function draw() {
  const th = THEMES[levelData.theme];
  ctx.fillStyle = th.sky; ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save(); ctx.translate(-cameraX * 0.3, 0); ctx.fillStyle = th.hill;
  for (let hx = 0; hx < 2000; hx += 350) { ctx.beginPath(); ctx.moveTo(hx, 410); ctx.lineTo(hx + 120, 220); ctx.lineTo(hx + 240, 410); ctx.fill(); }
  ctx.fillStyle = th.accent; ctx.globalAlpha = 0.25;
  for (let cx = 80; cx < 2000; cx += 300) { ctx.beginPath(); ctx.arc(cx, 85, 25, 0, Math.PI * 2); ctx.arc(cx + 30, 80, 32, 0, Math.PI * 2); ctx.arc(cx + 60, 85, 25, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();

  ctx.save(); ctx.translate(-cameraX, 0);
  if (levelData.theme === "castle") { ctx.fillStyle = "#ff3300"; ctx.fillRect(cameraX, 442, canvas.width, 18); }

  for (let p of platforms) {
    if (p.t === "ground") { ctx.fillStyle = th.ground; ctx.fillRect(p.x, p.y, p.w, p.h); ctx.fillStyle = th.top; ctx.fillRect(p.x, p.y, p.w, 12); }
    else if (p.t === "pipe") {
      ctx.fillStyle = p.warp ? "#00d400" : "#009900"; ctx.fillRect(p.x + 4, p.y + 18, p.w - 8, p.h - 18); ctx.fillRect(p.x, p.y, p.w, 20);
      ctx.strokeStyle = "#003300"; ctx.lineWidth = 2; ctx.strokeRect(p.x, p.y, p.w, 20);
      if (p.warp) { ctx.fillStyle = "#fff"; ctx.font = "bold 11px monospace"; ctx.fillText("▼BOOST", p.x + 7, p.y + 14); }
    } else { ctx.fillStyle = p.t === "brick" ? "#b83800" : "#7f8c8d"; ctx.fillRect(p.x, p.y, p.w, p.h); ctx.strokeStyle = "#000"; ctx.strokeRect(p.x, p.y, p.w, p.h); }
  }

  for (let m of movers) { ctx.fillStyle = "#f39c12"; ctx.fillRect(m.x, m.y, m.w, m.h); ctx.strokeStyle = "#000"; ctx.strokeRect(m.x, m.y, m.w, m.h); }
  for (let b of blocks) {
    ctx.fillStyle = b.active ? "#fcb400" : "#6e4e00"; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.strokeStyle = "#000"; ctx.strokeRect(b.x, b.y, b.w, b.h);
    if (b.active) { ctx.fillStyle = "#000"; ctx.font = "bold 20px monospace"; ctx.fillText("?", b.x + 9, b.y + 22); }
  }
  for (let it of items) {
    if (it.type === "mushroom") { ctx.fillStyle = "#e52521"; ctx.beginPath(); ctx.arc(it.x + 13, it.y + 12, 13, Math.PI, 0); ctx.fill(); ctx.fillStyle = "#ffe4b5"; ctx.fillRect(it.x + 6, it.y + 12, 14, 14); }
    else { ctx.fillStyle = "#ff4500"; ctx.beginPath(); ctx.arc(it.x + 13, it.y + 10, 10, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#00a800"; ctx.fillRect(it.x + 11, it.y + 18, 4, 8); }
  }
  for (let c of coins) { if (!c.collected) { ctx.fillStyle = "#ffd700"; ctx.beginPath(); ctx.ellipse(c.x + 9, c.y + 12, 9, 12, 0, 0, Math.PI * 2); ctx.fill(); } }
  for (let e of enemies) {
    if (!e.alive) continue;
    ctx.fillStyle = e.type === "spiky" ? "#8e44ad" : "#8b2500"; ctx.beginPath(); ctx.arc(e.x + 16, e.y + 16, 15, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#f5deb3"; ctx.fillRect(e.x + 6, e.y + 16, 20, 12);
    if (e.type === "spiky") { ctx.fillStyle = "#fff"; ctx.fillText("▲▲", e.x + 4, e.y + 8); }
  }
  for (let f of fireballs) { ctx.fillStyle = "#ff4500"; ctx.beginPath(); ctx.arc(f.x + 6, f.y + 6, 6, 0, Math.PI * 2); ctx.fill(); }

  ctx.fillStyle = "#eee"; ctx.fillRect(flagpole.x, flagpole.y, flagpole.w, flagpole.h);
  ctx.fillStyle = "#e52521"; ctx.beginPath(); ctx.moveTo(flagpole.x + 12, flagpole.y + 10); ctx.lineTo(flagpole.x + 68, flagpole.y + 30); ctx.lineTo(flagpole.x + 12, flagpole.y + 50); ctx.fill();
  ctx.fillStyle = "#95a5a6"; ctx.fillRect(flagpole.x + 100, 290, 110, 120); ctx.fillStyle = "#000"; ctx.fillRect(flagpole.x + 140, 350, 30, 60);

  if (player.invuln % 6 < 3) {
    const sk = player.power === "fire" ? SKINS.fire : SKINS[currentSkin], headH = player.power === "small" ? 10 : 14;
    ctx.fillStyle = sk.hat; ctx.fillRect(player.x + 3, player.y, player.w - 6, 8);
    ctx.fillStyle = sk.face; ctx.fillRect(player.x + 5, player.y + 8, player.w - 10, headH);
    ctx.fillStyle = sk.shirt; ctx.fillRect(player.x + 3, player.y + 8 + headH, player.w - 6, player.h - headH - 14);
    ctx.fillStyle = sk.overalls; ctx.fillRect(player.x + 6, player.y + 12 + headH, player.w - 12, player.h - headH - 18);
    ctx.fillStyle = sk.shoes; ctx.fillRect(player.x + 2, player.y + player.h - 5, 10, 5); ctx.fillRect(player.x + 20, player.y + player.h - 5, 10, 5);
  }
  ctx.restore();

  if (gameState !== "PLAYING") {
    ctx.fillStyle = "rgba(0,0,0,0.75)"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.textAlign = "center"; ctx.font = "bold 44px Courier New";
    if (gameState === "GAMEOVER") { ctx.fillStyle = "#ff4444"; ctx.fillText("GAME OVER", 420, 185); ctx.fillStyle = "#fff"; ctx.font = "22px Courier New"; ctx.fillText("Press 'R' to Retry World " + levelData.name, 420, 240); }
    else if (gameState === "LEVELCLEAR") { ctx.fillStyle = "#00ff88"; ctx.fillText("WORLD " + levelData.name + " CLEAR!", 420, 185); ctx.fillStyle = "#ffd700"; ctx.font = "22px Courier New"; ctx.fillText("Press 'ENTER' for Next Level!", 420, 240); }
    else { ctx.fillStyle = "#ffd700"; ctx.fillText("🏆 ALL 8 WORLDS BEAT! 🏆", 420, 185); ctx.fillStyle = "#fff"; ctx.font = "22px Courier New"; ctx.fillText("Score: " + score + " | Press 'R' to Play Again", 420, 240); }
    ctx.textAlign = "left";
  }
}

function loop() { update(); draw(); requestAnimationFrame(loop); }
loadLevel(0); loop();
