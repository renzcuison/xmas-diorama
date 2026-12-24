import { ASSET_PATHS, COLLIDERS, CONFIG } from "./config.js";
import { chime, toggleSound } from "./audio.js";
import { loadSprites } from "./sprites.js";
import { getCameraTransform, renderScene } from "./renderer.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const assetStatusEl = document.getElementById("asset-status");
const sprites = loadSprites(ASSET_PATHS, (loaded, total) => {
  assetStatusEl.textContent = `Sprites: ${loaded}/${total}`;
});

const player = {
  x: CONFIG.player.x,
  y: CONFIG.player.y,
  r: 8,
  dir: "down",
  moving: false,
  step: 0
};

const npcs = {
  santa: {
    x: CONFIG.santa.x,
    y: CONFIG.santa.y,
    homeX: CONFIG.santa.x,
    homeY: CONFIG.santa.y,
    r: 8,
    dir: "down",
    moving: false,
    step: 0,
    targetX: null,
    targetY: null,
    waitTimer: 1.2
  },
  reshi: {
    x: CONFIG.reshi.x,
    y: CONFIG.reshi.y,
    homeX: CONFIG.reshi.x,
    homeY: CONFIG.reshi.y,
    r: 8,
    dir: "down",
    moving: false,
    step: 0,
    targetX: null,
    targetY: null,
    waitTimer: 0.6
  },
  siopao: {
    x: CONFIG.siopao.entryX,
    y: CONFIG.siopao.entryY,
    homeX: CONFIG.siopao.x,
    homeY: CONFIG.siopao.y,
    r: 7,
    dir: "left",
    moving: false,
    step: 0,
    mode: "rush",
    targetX: null,
    targetY: null,
    waitTimer: 0,
    heartTimer: 0,
    restTimer: 0
  },
  achi: {
    x: CONFIG.achi.entryX,
    y: CONFIG.achi.entryY,
    homeX: CONFIG.achi.x,
    homeY: CONFIG.achi.y,
    r: 7,
    dir: "right",
    moving: false,
    step: 0,
    mode: "rush",
    targetX: null,
    targetY: null,
    waitTimer: 0,
    heartTimer: 0,
    restTimer: 0
  },
  jiji: {
    x: CONFIG.jiji.entryX,
    y: CONFIG.jiji.entryY,
    homeX: CONFIG.jiji.x,
    homeY: CONFIG.jiji.y,
    r: 7,
    dir: "left",
    moving: false,
    step: 0,
    mode: "rush",
    targetX: null,
    targetY: null,
    waitTimer: 0,
    heartTimer: 0,
    restTimer: 0,
    climbCooldown: 0,
    jumpTimer: 0,
    jumpDuration: 0,
    jumpHeight: 0,
    jumpStartX: 0,
    jumpStartY: 0,
    jumpEndX: 0,
    jumpEndY: 0,
    jumpOffsetY: 0
  }
};

const camera = {
  x: player.x,
  y: 0,
  active: false
};

const mobileQuery = window.matchMedia("(hover: none) and (pointer: coarse), (max-width: 768px)");
const narrowQuery = window.matchMedia("(max-width: 768px)");

function isTouchLayoutActive() {
  return mobileQuery.matches || narrowQuery.matches;
}

function syncCameraMode() {
  camera.active = isTouchLayoutActive();
  if (camera.active) {
    camera.x = player.x;
  }
}
syncCameraMode();

const state = {
  talkedToSanta: false,
  giftOpened: false,
  reshiPop: 0,
  reshiMentionedNote: false,
  drawerOpened: false,
  drawerAnimTimer: 0,
  drawerAnimDuration: 0.45,
  dialogueOpen: false,
  keys: new Set(),
  joyVector: { x: 0, y: 0 },
  sparkles: []
};

const frameEl = document.getElementById("frame");
const touchControlsEl = document.getElementById("touch-controls");
let joyPointerId = null;
let touchIdleTimer = null;

function syncTouchControlsVisibility(keepAwake = false) {
  if (!touchControlsEl) return;
  const showLayout = isTouchLayoutActive();
  touchControlsEl.style.display = showLayout ? "flex" : "";
  touchControlsEl.classList.toggle("dialogue-open", state.dialogueOpen);

  if (!showLayout) {
    touchControlsEl.classList.remove("active");
    clearTimeout(touchIdleTimer);
    return;
  }

  if (keepAwake || joyPointerId !== null) {
    touchControlsEl.classList.add("active");
    clearTimeout(touchIdleTimer);
    return;
  }

  touchControlsEl.classList.add("active");
  clearTimeout(touchIdleTimer);
  touchIdleTimer = setTimeout(() => {
    if (joyPointerId === null) {
      touchControlsEl.classList.remove("active");
    }
  }, 1800);
}

function wakeTouchControls() {
  if (!isTouchLayoutActive()) return;
  syncTouchControlsVisibility(false);
}

frameEl?.addEventListener("pointerdown", wakeTouchControls, { passive: true });
frameEl?.addEventListener("touchstart", wakeTouchControls, { passive: true });

const handleLayoutChange = () => {
  syncCameraMode();
  syncTouchControlsVisibility(false);
};
mobileQuery.addEventListener("change", handleLayoutChange);
narrowQuery.addEventListener("change", handleLayoutChange);
window.addEventListener("resize", handleLayoutChange);

function collides(nx, ny, radius = player.r) {
  const r = CONFIG.room;
  if (nx < r.left || nx > r.right || ny < r.top || ny > r.bottom) return true;
  for (const c of COLLIDERS) {
    const cx = Math.max(c.x, Math.min(nx, c.x + c.w));
    const cy = Math.max(c.y, Math.min(ny, c.y + c.h));
    const dx = nx - cx;
    const dy = ny - cy;
    if (dx * dx + dy * dy < radius * radius) return true;
  }
  return false;
}

const distTo = (x, y) => Math.hypot(player.x - x, player.y - y);
const canInteractWithGift = () => state.talkedToSanta || state.giftOpened;
const nearGift = () => canInteractWithGift() && distTo(CONFIG.gift.tileX, CONFIG.gift.tileY) <= 44;
const nearSanta = () => distTo(npcs.santa.x, npcs.santa.y) <= 46;
const nearReshi = () => state.giftOpened && distTo(npcs.reshi.x, npcs.reshi.y) <= 46;
const nearSiopao = () => state.giftOpened && distTo(npcs.siopao.x, npcs.siopao.y) <= 44;
const nearAchi = () => state.giftOpened && distTo(npcs.achi.x, npcs.achi.y) <= 44;
const nearJiji = () => state.giftOpened && distTo(npcs.jiji.x, npcs.jiji.y) <= 46;
const nearDrawer = () =>
  CONFIG.bedsideDrawer &&
  distTo(CONFIG.bedsideDrawer.tileX, CONFIG.bedsideDrawer.tileY) <= 48;

function getActivePrompt() {
  const candidates = [];
  if (nearSanta()) candidates.push({ key: "santa", d: distTo(npcs.santa.x, npcs.santa.y) });
  if (nearGift()) candidates.push({ key: "gift", d: distTo(CONFIG.gift.tileX, CONFIG.gift.tileY) });
  if (nearReshi()) candidates.push({ key: "reshi", d: distTo(npcs.reshi.x, npcs.reshi.y) });
  if (nearSiopao()) candidates.push({ key: "siopao", d: distTo(npcs.siopao.x, npcs.siopao.y) });
  if (nearAchi()) candidates.push({ key: "achi", d: distTo(npcs.achi.x, npcs.achi.y) });
  if (nearJiji()) candidates.push({ key: "jiji", d: distTo(npcs.jiji.x, npcs.jiji.y) });
  if (nearDrawer()) {
    candidates.push({
      key: "drawer",
      d: distTo(CONFIG.bedsideDrawer.tileX, CONFIG.bedsideDrawer.tileY)
    });
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => a.d - b.d);
  return candidates[0].key;
}

function oppositeDir(dir) {
  return { up: "down", down: "up", left: "right", right: "left" }[dir] || "down";
}

function facePlayer(npc) {
  const dx = player.x - npc.x;
  const dy = player.y - npc.y;
  if (Math.abs(dx) > Math.abs(dy)) {
    npc.dir = dx < 0 ? "left" : "right";
  } else {
    npc.dir = dy < 0 ? "up" : "down";
  }
  player.dir = oppositeDir(npc.dir);
}

const dialogueEl = document.getElementById("dialogue");
const dialoguePortrait = document.getElementById("dialogue-portrait");
const dialogueTitle = document.getElementById("dialogue-title");
const dialogueText = document.getElementById("dialogue-text");

function resolvePortraitSrc(portraitKey) {
  if (!portraitKey) return "";
  const entry = sprites?.[portraitKey];
  if (entry instanceof HTMLImageElement && entry.complete && entry.naturalWidth > 0) {
    return entry.currentSrc || entry.src;
  }
  if (entry && typeof entry === "object" && entry.src) {
    return entry.src;
  }
  return ASSET_PATHS[portraitKey] || "";
}

function openDialogue(title, text, portraitKey = "") {
  dialogueTitle.textContent = title;
  dialogueText.textContent = text;

  if (dialoguePortrait) {
    const src = resolvePortraitSrc(portraitKey);
    if (src) {
      dialoguePortrait.onerror = () => {
        dialoguePortrait.onerror = null;
        dialoguePortrait.removeAttribute("src");
        dialoguePortrait.classList.remove("visible");
        dialogueEl.classList.add("no-portrait");
      };
      dialoguePortrait.alt = `${title} portrait`;
      dialoguePortrait.classList.add("visible");
      dialogueEl.classList.remove("no-portrait");
      dialoguePortrait.src = src;
    } else {
      dialoguePortrait.removeAttribute("src");
      dialoguePortrait.classList.remove("visible");
      dialogueEl.classList.add("no-portrait");
    }
  } else {
    dialogueEl.classList.add("no-portrait");
  }

  dialogueEl.classList.add("open");
  state.dialogueOpen = true;
  syncTouchControlsVisibility(true);
}

function closeDialogue() {
  dialogueEl.classList.remove("open");
  state.dialogueOpen = false;
  syncTouchControlsVisibility(false);
}

function spawnSparkles(x, y) {
  for (let i = 0; i < 30; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 22 + Math.random() * 60;
    state.sparkles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 20,
      life: 0.75 + Math.random() * 0.55,
      color: ["#ffd466", "#ff6b6b", "#69db7c", "#ffffff"][i % 4]
    });
  }
}

function startDogRush(dog, cfg, offsetX, offsetY) {
  dog.x = cfg.entryX;
  dog.y = cfg.entryY;
  dog.mode = "rush";
  dog.targetX = player.x + offsetX;
  dog.targetY = player.y + offsetY;
  dog.moving = true;
  dog.waitTimer = 0;
  dog.heartTimer = 0;
  dog.restTimer = 0;
}

function openGiftFlow() {
  if (!canInteractWithGift()) return;

  if (!state.giftOpened) {
    state.giftOpened = true;
    state.reshiPop = 1;
    npcs.reshi.x = CONFIG.reshi.x;
    npcs.reshi.y = CONFIG.reshi.y;
    npcs.reshi.targetX = null;
    npcs.reshi.targetY = null;
    npcs.reshi.waitTimer = 0.8;

    startDogRush(npcs.siopao, CONFIG.siopao, 24, 10);
    startDogRush(npcs.achi, CONFIG.achi, -24, 12);
    startDogRush(npcs.jiji, CONFIG.jiji, 0, -22);

    spawnSparkles(CONFIG.gift.tileX, CONFIG.gift.tileY - 6);
    spawnSparkles(npcs.reshi.x, npcs.reshi.y - 10);
    chime([523.25, 659.25, 783.99, 1046.5]);
  } else {
    if (npcs.siopao.mode === "greet") npcs.siopao.heartTimer = Math.max(npcs.siopao.heartTimer, 2.2);
    if (npcs.achi.mode === "greet") npcs.achi.heartTimer = Math.max(npcs.achi.heartTimer, 2.2);
    if (npcs.jiji.mode === "greet") npcs.jiji.heartTimer = Math.max(npcs.jiji.heartTimer, 2.2);
    chime([587.33, 783.99]);
  }
  return openDialogue(CONFIG.gift.title, CONFIG.gift.message, "reshiPortrait");
}

function interact() {
  if (state.dialogueOpen) return closeDialogue();
  const target = getActivePrompt();

  if (target === "gift") return openGiftFlow();
  if (target === "santa") {
    state.talkedToSanta = true;
    facePlayer(npcs.santa);
    npcs.santa.moving = false;
    chime([440, 554.37, 659.25]);
    return state.giftOpened
      ? openDialogue(CONFIG.santa.titleAfterOpen, CONFIG.santa.messageAfterOpen, "santaPortrait")
      : openDialogue(CONFIG.santa.titleBeforeOpen, CONFIG.santa.messageBeforeOpen, "santaPortrait");
  }
  if (target === "reshi") {
    state.reshiMentionedNote = true;
    facePlayer(npcs.reshi);
    npcs.reshi.moving = false;
    chime([659.25, 783.99, 1046.5]);
    return openDialogue(CONFIG.reshi.title, CONFIG.reshi.message, "reshiPortrait");
  }
  if (target === "drawer") {
    if (!state.drawerOpened) {
      state.drawerOpened = true;
      state.drawerAnimTimer = state.drawerAnimDuration;
      chime([523.25, 659.25, 783.99]);
    } else {
      chime([587.33, 783.99]);
    }
    if (!state.reshiMentionedNote) {
      return openDialogue(
        CONFIG.bedsideDrawer.title,
        CONFIG.bedsideDrawer.lockedMessage
      );
    }
    return openDialogue(
      CONFIG.bedsideDrawer.title,
      CONFIG.bedsideDrawer.noteMessage,
      "reshiPortrait"
    );
  }
  if (target === "siopao") {
    facePlayer(npcs.siopao);
    npcs.siopao.mode = "greet";
    npcs.siopao.moving = false;
    npcs.siopao.waitTimer = Math.max(npcs.siopao.waitTimer, 3.2);
    npcs.siopao.heartTimer = 3.2;
    chime([587.33, 783.99, 987.77]);
    return openDialogue(CONFIG.siopao.title, CONFIG.siopao.message, "siopaoPortrait");
  }
  if (target === "achi") {
    facePlayer(npcs.achi);
    npcs.achi.mode = "greet";
    npcs.achi.moving = false;
    npcs.achi.waitTimer = Math.max(npcs.achi.waitTimer, 3.2);
    npcs.achi.heartTimer = 3.2;
    chime([659.25, 880, 1174.66]);
    return openDialogue(CONFIG.achi.title, CONFIG.achi.message, "achiPortrait");
  }
  if (target === "jiji") {
    facePlayer(npcs.jiji);
    npcs.jiji.mode = "greet";
    npcs.jiji.moving = false;
    npcs.jiji.waitTimer = Math.max(npcs.jiji.waitTimer, 2.8);
    npcs.jiji.heartTimer = 2.6;
    chime([698.46, 587.33, 880]);
    return openDialogue(CONFIG.jiji.title, CONFIG.jiji.message, "jijiPortrait");
  }

  if (distTo(100, 202) <= 46) {
    chime([440, 554.37]);
    return openDialogue(CONFIG.decorNotes.tree.title, CONFIG.decorNotes.tree.message);
  }
  if (distTo(240, 188) <= 46) {
    chime([392, 493.88]);
    return openDialogue(CONFIG.decorNotes.fireplace.title, CONFIG.decorNotes.fireplace.message);
  }
  if (distTo(392, 224) <= 46) {
    chime([523.25, 659.25]);
    return openDialogue(CONFIG.decorNotes.table.title, CONFIG.decorNotes.table.message);
  }
  if (distTo(92, 246) <= 46) {
    chime([587.33, 783.99]);
    return openDialogue(CONFIG.decorNotes.foodTable.title, CONFIG.decorNotes.foodTable.message);
  }
}

function resetNpc(npc, cfg) {
  npc.x = cfg.x;
  npc.y = cfg.y;
  npc.dir = "down";
  npc.moving = false;
  npc.step = 0;
  npc.targetX = null;
  npc.targetY = null;
  npc.waitTimer = 0.8;
}

function resetDog(dog, cfg) {
  dog.x = cfg.entryX;
  dog.y = cfg.entryY;
  dog.dir = cfg.entryX > player.x ? "left" : "right";
  dog.moving = false;
  dog.step = 0;
  dog.mode = "rush";
  dog.targetX = null;
  dog.targetY = null;
  dog.waitTimer = 0;
  dog.heartTimer = 0;
  dog.restTimer = 0;
  dog.climbCooldown = 0;
  dog.jumpTimer = 0;
  dog.jumpDuration = 0;
  dog.jumpHeight = 0;
  dog.jumpStartX = 0;
  dog.jumpStartY = 0;
  dog.jumpEndX = 0;
  dog.jumpEndY = 0;
  dog.jumpOffsetY = 0;
}

document.getElementById("close-btn").addEventListener("click", closeDialogue);
document.getElementById("sound-btn").addEventListener("click", (e) => {
  const enabled = toggleSound();
  e.currentTarget.textContent = `Sound: ${enabled ? "ON" : "OFF"}`;
});
document.getElementById("reset-btn").addEventListener("click", () => {
  state.talkedToSanta = false;
  state.giftOpened = false;
  state.reshiPop = 0;
  state.reshiMentionedNote = false;
  state.drawerOpened = false;
  state.drawerAnimTimer = 0;
  player.x = CONFIG.player.x;
  player.y = CONFIG.player.y;
  player.dir = "down";
  camera.x = player.x;
  camera.y = 0;
  resetNpc(npcs.santa, CONFIG.santa);
  resetNpc(npcs.reshi, CONFIG.reshi);
  resetDog(npcs.siopao, CONFIG.siopao);
  resetDog(npcs.achi, CONFIG.achi);
  resetDog(npcs.jiji, CONFIG.jiji);
  closeDialogue();
});

window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
  if (k === "escape") return closeDialogue();
  if (k === "e" || k === " " || k === "enter") return interact();
  state.keys.add(k);
});
window.addEventListener("keyup", (e) => state.keys.delete(e.key.toLowerCase()));

const joyBase = document.getElementById("joystick-base");
const joyKnob = document.getElementById("joystick-knob");

function setJoystickFromClient(clientX, clientY) {
  const rect = joyBase.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = rect.width * 0.36;

  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);

  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }

  joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;

  const deadzone = maxR * 0.18;
  if (dist < deadzone) {
    state.joyVector.x = 0;
    state.joyVector.y = 0;
  } else {
    state.joyVector.x = dx / maxR;
    state.joyVector.y = dy / maxR;
  }
}

function resetJoystick() {
  joyPointerId = null;
  joyBase.classList.remove("active");
  joyKnob.style.transform = "translate(0px, 0px)";
  state.joyVector.x = 0;
  state.joyVector.y = 0;
  syncTouchControlsVisibility(false);
}

joyBase.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  joyPointerId = e.pointerId;
  joyBase.setPointerCapture(e.pointerId);
  joyBase.classList.add("active");
  syncTouchControlsVisibility(true);
  setJoystickFromClient(e.clientX, e.clientY);
});

joyBase.addEventListener("pointermove", (e) => {
  if (e.pointerId !== joyPointerId) return;
  e.preventDefault();
  syncTouchControlsVisibility(true);
  setJoystickFromClient(e.clientX, e.clientY);
});

joyBase.addEventListener("pointerup", (e) => {
  if (e.pointerId === joyPointerId) resetJoystick();
});
joyBase.addEventListener("pointercancel", (e) => {
  if (e.pointerId === joyPointerId) resetJoystick();
});

document.getElementById("action-btn").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  syncTouchControlsVisibility(false);
  interact();
});

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const relX = (e.clientX - rect.left) / rect.width;
  const relY = (e.clientY - rect.top) / rect.height;
  const mx = relX * canvas.width;
  const my = relY * canvas.height;
  const dCfg = CONFIG.layout?.bedsideDrawer;
  const hitDrawer =
    dCfg &&
    mx >= dCfg.x - 8 &&
    mx <= dCfg.x + dCfg.w + 8 &&
    my >= dCfg.y - 8 &&
    my <= dCfg.y + dCfg.h + 8;

  if (
    hitDrawer ||
    (canInteractWithGift() && Math.hypot(mx - CONFIG.gift.tileX, my - CONFIG.gift.tileY) <= 34) ||
    Math.hypot(mx - npcs.santa.x, my - npcs.santa.y) <= 36 ||
    (state.giftOpened &&
      (Math.hypot(mx - npcs.reshi.x, my - npcs.reshi.y) <= 36 ||
        Math.hypot(mx - npcs.siopao.x, my - npcs.siopao.y) <= 32 ||
        Math.hypot(mx - npcs.achi.x, my - npcs.achi.y) <= 32 ||
        Math.hypot(mx - npcs.jiji.x, my - npcs.jiji.y) <= 32))
  ) {
    interact();
  }
});

function pickNpcTarget(npc, cfg) {
  const r = CONFIG.room;
  for (let attempt = 0; attempt < 10; attempt++) {
    const ang = Math.random() * Math.PI * 2;
    const dist = 16 + Math.random() * cfg.wanderRadius;
    const tx = Math.max(r.left, Math.min(r.right, npc.homeX + Math.cos(ang) * dist));
    const ty = Math.max(r.top, Math.min(r.bottom, npc.homeY + Math.sin(ang) * dist));
    if (!collides(tx, ty, npc.r)) {
      npc.targetX = tx;
      npc.targetY = ty;
      return;
    }
  }
  npc.targetX = null;
  npc.targetY = null;
}

function updateNpc(npc, cfg, otherNpc, dt, active = true) {
  if (!active || state.dialogueOpen) {
    npc.moving = false;
    return;
  }

  if (npc.targetX === null || npc.targetY === null) {
    npc.waitTimer -= dt;
    npc.moving = false;
    if (npc.waitTimer <= 0) pickNpcTarget(npc, cfg);
    return;
  }

  const dx = npc.targetX - npc.x;
  const dy = npc.targetY - npc.y;
  const dist = Math.hypot(dx, dy);

  if (dist < 2.5) {
    npc.targetX = null;
    npc.targetY = null;
    npc.moving = false;
    npc.waitTimer = cfg.pauseMin + Math.random() * (cfg.pauseMax - cfg.pauseMin);
    return;
  }

  const vx = (dx / dist) * cfg.speed;
  const vy = (dy / dist) * cfg.speed;
  const nx = npc.x + vx * dt;
  const ny = npc.y + vy * dt;

  const clearsPlayer = (x, y) => Math.hypot(x - player.x, y - player.y) > 18;
  const clearsOther = (x, y) => !otherNpc || Math.hypot(x - otherNpc.x, y - otherNpc.y) > 18;

  const movedX = !collides(nx, npc.y, npc.r) && clearsPlayer(nx, npc.y) && clearsOther(nx, npc.y);
  const movedY = !collides(npc.x, ny, npc.r) && clearsPlayer(npc.x, ny) && clearsOther(npc.x, ny);

  if (movedX) npc.x = nx;
  if (movedY) npc.y = ny;

  if (movedX || movedY) {
    npc.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    npc.moving = true;
    npc.step += dt;
  } else {
    npc.targetX = null;
    npc.targetY = null;
    npc.moving = false;
    npc.waitTimer = 0.8;
  }
}

function moveToward(dog, tx, ty, speed, dt, ignoreColliders = false) {
  const dx = tx - dog.x;
  const dy = ty - dog.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 4) {
    dog.x = tx;
    dog.y = ty;
    dog.moving = false;
    return true;
  }

  const vx = (dx / dist) * speed;
  const vy = (dy / dist) * speed;
  const nx = dog.x + vx * dt;
  const ny = dog.y + vy * dt;

  if (ignoreColliders) {
    dog.x = nx;
    dog.y = ny;
  } else {
    if (!collides(nx, dog.y, dog.r)) dog.x = nx;
    if (!collides(dog.x, ny, dog.r)) dog.y = ny;
  }

  dog.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  dog.moving = true;
  dog.step += dt * (speed > 80 ? 2.4 : 1.1);
  return false;
}

function updateDog(dog, cfg, otherDog, dt, active = true) {
  if (!active) {
    dog.moving = false;
    return;
  }

  if (dog.heartTimer > 0) {
    dog.heartTimer = Math.max(0, dog.heartTimer - dt);
  }

  if (state.dialogueOpen && dog.mode !== "rush") {
    dog.moving = false;
    return;
  }

  if (dog.mode === "rush") {
    const sideOffset = cfg.key === "siopao" ? 24 : -24;
    const goalX = Math.max(CONFIG.room.left + 8, Math.min(CONFIG.room.right - 8, player.x + sideOffset));
    const goalY = Math.max(CONFIG.room.top + 8, Math.min(CONFIG.room.bottom - 6, player.y + 12));
    const arrived = moveToward(dog, goalX, goalY, cfg.rushSpeed, dt, true);
    if (arrived) {
      dog.mode = "greet";
      dog.heartTimer = cfg.key === "achi" ? 4.5 : 3.2;
      dog.waitTimer = cfg.key === "achi" ? 2.0 : 3.6;
      facePlayer(dog);
    }
    return;
  }

  if (dog.mode === "greet") {
    dog.moving = false;
    dog.waitTimer -= dt;
    if (dog.waitTimer <= 0) {
      dog.heartTimer = 0;
      if (cfg.key === "siopao" && Math.random() < cfg.restChance) {
        dog.mode = "to_rest";
        dog.targetX = cfg.restX;
        dog.targetY = cfg.restY;
      } else {
        dog.mode = "wander";
        pickNpcTarget(dog, cfg);
      }
    }
    return;
  }

  if (dog.mode === "resting") {
    dog.moving = false;
    dog.heartTimer = 0;
    dog.restTimer -= dt;
    if (dog.restTimer <= 0) {
      dog.mode = "wander";
      pickNpcTarget(dog, cfg);
    }
    return;
  }

  if (dog.targetX === null || dog.targetY === null) {
    dog.waitTimer -= dt;
    dog.moving = false;
    if (dog.waitTimer <= 0) {
      if (Math.random() < cfg.restChance) {
        dog.mode = "to_rest";
        dog.targetX = cfg.restX;
        dog.targetY = cfg.restY;
      } else {
        pickNpcTarget(dog, cfg);
      }
    }
    return;
  }

  if (dog.mode === "to_rest") {
    const arrived = moveToward(dog, cfg.restX, cfg.restY, cfg.speed, dt, false);
    if (arrived || Math.hypot(dog.x - cfg.restX, dog.y - cfg.restY) < 8) {
      dog.x = cfg.restX;
      dog.y = cfg.restY;
      dog.mode = "resting";
      dog.targetX = null;
      dog.targetY = null;
      dog.restTimer = cfg.restDuration;
      dog.heartTimer = 0;
    }
    return;
  }

  const dx = dog.targetX - dog.x;
  const dy = dog.targetY - dog.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 2.5) {
    dog.targetX = null;
    dog.targetY = null;
    dog.moving = false;
    dog.waitTimer = cfg.pauseMin + Math.random() * (cfg.pauseMax - cfg.pauseMin);
    return;
  }

  const vx = (dx / dist) * cfg.speed;
  const vy = (dy / dist) * cfg.speed;
  const nx = dog.x + vx * dt;
  const ny = dog.y + vy * dt;
  const clearsOther = !otherDog || Math.hypot(nx - otherDog.x, ny - otherDog.y) > 16;

  if (!collides(nx, dog.y, dog.r) && clearsOther) dog.x = nx;
  if (!collides(dog.x, ny, dog.r) && clearsOther) dog.y = ny;

  dog.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  dog.moving = true;
  dog.step += dt * (cfg.key === "achi" ? 1.8 : 0.85);
}

function findSafeLandingSpot(cat, cfg) {
  const candidates = [
    { x: cfg.exitX, y: cfg.exitY },
    { x: cfg.x, y: cfg.y },
    { x: player.x + 36, y: player.y + 20 },
    { x: player.x - 36, y: player.y + 20 },
    { x: (CONFIG.room.left + CONFIG.room.right) * 0.5, y: CONFIG.room.bottom - 18 }
  ];

  for (const pt of candidates) {
    if (pt.x == null || pt.y == null) continue;
    const x = Math.max(CONFIG.room.left + 10, Math.min(CONFIG.room.right - 10, pt.x));
    const y = Math.max(CONFIG.room.top + 10, Math.min(CONFIG.room.bottom - 10, pt.y));
    if (!collides(x, y, cat.r + 4)) return { x, y };
  }

  for (let radius = 18; radius <= 108; radius += 12) {
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const x = Math.max(CONFIG.room.left + 10, Math.min(CONFIG.room.right - 10, cat.x + Math.cos(ang) * radius));
      const y = Math.max(CONFIG.room.top + 10, Math.min(CONFIG.room.bottom - 10, cat.y + Math.sin(ang) * radius));
      if (!collides(x, y, cat.r + 4)) return { x, y };
    }
  }

  return { x: CONFIG.player.x, y: CONFIG.player.y + 24 };
}

function startCatJump(cat, targetX, targetY, duration = 0.58, height = 24) {
  cat.mode = "jumping";
  cat.moving = false;
  cat.step = 0;
  cat.jumpTimer = 0;
  cat.jumpDuration = duration;
  cat.jumpHeight = height;
  cat.jumpStartX = cat.x;
  cat.jumpStartY = cat.y;
  cat.jumpEndX = targetX;
  cat.jumpEndY = targetY;
  cat.jumpOffsetY = 0;
  cat.dir = targetX < cat.x ? "left" : "right";
}

function updateJiji(cat, cfg, dt, active = true) {
  if (!active) {
    cat.moving = false;
    cat.step = 0;
    cat.jumpOffsetY = 0;
    return;
  }

  if (cat.heartTimer > 0) {
    cat.heartTimer = Math.max(0, cat.heartTimer - dt);
  }
  if (cat.climbCooldown > 0) {
    cat.climbCooldown = Math.max(0, cat.climbCooldown - dt);
  }

  if (state.dialogueOpen && cat.mode !== "rush" && cat.mode !== "jumping") {
    cat.moving = false;
    cat.step = 0;
    cat.jumpOffsetY = 0;
    return;
  }

  if (cat.mode === "rush") {
    cat.jumpOffsetY = 0;
    const goalX = Math.max(CONFIG.room.left + 8, Math.min(CONFIG.room.right - 8, player.x));
    const goalY = Math.max(CONFIG.room.top + 8, Math.min(CONFIG.room.bottom - 6, player.y - 18));
    if (moveToward(cat, goalX, goalY, cfg.rushSpeed, dt, true)) {
      cat.mode = "greet";
      cat.moving = false;
      cat.step = 0;
      cat.heartTimer = 2.4;
      cat.waitTimer = 2.6;
      facePlayer(cat);
    }
    return;
  }

  if (cat.mode === "jumping") {
    cat.jumpTimer += dt;
    const progress = Math.min(1, cat.jumpTimer / Math.max(0.01, cat.jumpDuration));
    cat.x = cat.jumpStartX + (cat.jumpEndX - cat.jumpStartX) * progress;
    cat.y = cat.jumpStartY + (cat.jumpEndY - cat.jumpStartY) * progress;
    cat.jumpOffsetY = Math.sin(progress * Math.PI) * cat.jumpHeight;
    cat.moving = false;
    cat.step = 0;

    if (progress >= 1) {
      cat.x = cat.jumpEndX;
      cat.y = cat.jumpEndY;
      cat.jumpOffsetY = 0;
      cat.jumpTimer = 0;
      cat.climbCooldown = cfg.climbCooldown ?? 14;
      cat.mode = "wander";
      cat.targetX = null;
      cat.targetY = null;
      cat.waitTimer = 0.25;
      pickNpcTarget(cat, cfg);
    }
    return;
  }

  if (cat.mode === "greet" || cat.mode === "yawning" || cat.mode === "climbing" || cat.mode === "resting") {
    cat.jumpOffsetY = 0;
    cat.moving = false;
    cat.step = 0;
    cat.waitTimer -= dt;
    if (cat.waitTimer <= 0) {
      cat.heartTimer = 0;
      if (cat.mode === "climbing") {
        const spot = findSafeLandingSpot(cat, cfg);
        startCatJump(cat, spot.x, spot.y, 0.58, 24);
        return;
      }
      cat.mode = "wander";
      cat.targetX = null;
      cat.targetY = null;
      cat.waitTimer = 0.8;
    }
    return;
  }

  if (cat.mode === "to_tree") {
    cat.jumpOffsetY = 0;
    if (moveToward(cat, cfg.treeX, cfg.treeY, cfg.speed * 1.4, dt, true)) {
      cat.x = cfg.treeX;
      cat.y = cfg.treeY;
      cat.moving = false;
      cat.step = 0;
      cat.mode = "climbing";
      cat.waitTimer = cfg.climbDuration;
    }
    return;
  }

  cat.jumpOffsetY = 0;

  if (cat.targetX === null || cat.targetY === null) {
    cat.waitTimer -= dt;
    cat.moving = false;
    cat.step = 0;
    if (cat.waitTimer <= 0) {
      const roll = Math.random();
      if (cat.climbCooldown <= 0 && roll < cfg.climbChance) {
        cat.mode = "to_tree";
      } else if (roll < cfg.climbChance + cfg.restChance) {
        cat.mode = "resting";
        cat.waitTimer = cfg.restDuration;
      } else {
        pickNpcTarget(cat, cfg);
      }
    }
    return;
  }

  const dx = cat.targetX - cat.x;
  const dy = cat.targetY - cat.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 2.5) {
    cat.targetX = null;
    cat.targetY = null;
    cat.moving = false;
    cat.step = 0;
    if (Math.random() < cfg.yawnChance) {
      cat.mode = "yawning";
      cat.waitTimer = cfg.yawnDuration;
    } else {
      cat.waitTimer = cfg.pauseMin + Math.random() * (cfg.pauseMax - cfg.pauseMin);
    }
    return;
  }

  const vx = (dx / dist) * cfg.speed;
  const vy = (dy / dist) * cfg.speed;
  const nx = cat.x + vx * dt;
  const ny = cat.y + vy * dt;
  if (!collides(nx, cat.y, cat.r)) cat.x = nx;
  if (!collides(cat.x, ny, cat.r)) cat.y = ny;

  cat.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  cat.moving = true;
  cat.step += dt * 1.1;
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;

  if (state.giftOpened && state.reshiPop < 1) {
    state.reshiPop = Math.min(1, state.reshiPop + dt * 3.5);
  }
  if (state.drawerAnimTimer > 0) {
    state.drawerAnimTimer = Math.max(0, state.drawerAnimTimer - dt);
  }

  let dx = state.joyVector.x;
  let dy = state.joyVector.y;
  if (!state.dialogueOpen) {
    if (state.keys.has("w") || state.keys.has("arrowup")) dy -= 1;
    if (state.keys.has("s") || state.keys.has("arrowdown")) dy += 1;
    if (state.keys.has("a") || state.keys.has("arrowleft")) dx -= 1;
    if (state.keys.has("d") || state.keys.has("arrowright")) dx += 1;
  }

  if (dx || dy) {
    syncTouchControlsVisibility(true);
    const len = Math.hypot(dx, dy);
    dx /= len;
    dy /= len;
    player.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    const nx = player.x + dx * CONFIG.player.speed * dt;
    const ny = player.y + dy * CONFIG.player.speed * dt;
    if (!collides(nx, player.y)) player.x = nx;
    if (!collides(player.x, ny)) player.y = ny;
    player.moving = true;
    player.step += dt;
  } else {
    player.moving = false;
    player.step = 0;
  }

  updateNpc(npcs.santa, CONFIG.santa, state.giftOpened ? npcs.reshi : null, dt, true);
  updateNpc(npcs.reshi, CONFIG.reshi, npcs.santa, dt, state.giftOpened);
  updateDog(npcs.siopao, { ...CONFIG.siopao, key: "siopao" }, npcs.achi, dt, state.giftOpened);
  updateDog(npcs.achi, { ...CONFIG.achi, key: "achi" }, npcs.siopao, dt, state.giftOpened);
  updateJiji(npcs.jiji, CONFIG.jiji, dt, state.giftOpened);

  const followLerp = 1 - Math.exp(-8 * dt);
  camera.x += (player.x - camera.x) * followLerp;
  camera.y = 0;

  renderScene(
    ctx,
    canvas,
    sprites,
    state,
    player,
    npcs,
    camera,
    t,
    dt,
    { nearGift, nearSanta, nearReshi, nearSiopao, nearAchi, nearJiji, nearDrawer, getActivePrompt }
  );
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);