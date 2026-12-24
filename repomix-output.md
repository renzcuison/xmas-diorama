This file is a merged representation of a subset of the codebase, containing specifically included files and files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: index.html, styles.css, js/**/*.js
- Files matching these patterns are excluded: assets/**, node_modules/**, dist/**, .git/**, repomix-output.*
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
js/
  audio.js
  config.js
  main.js
  renderer.js
  sprites.js
index.html
styles.css
```

# Files

## File: js/audio.js
```javascript
let audioCtx = null;
let soundEnabled = false;

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) chime([523.25, 659.25]);
  return soundEnabled;
}

export function chime(notes = [523.25, 659.25, 783.99]) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      const t0 = audioCtx.currentTime + i * 0.08;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.06, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.24);
    });
  } catch (_) {}
}
```

## File: js/config.js
```javascript
export const TILE = 16;

export const ASSET_PATHS = {
  room: "./assets/room.png",
  rug: "./assets/rug.png",
  fireplace: "./assets/fireplace.png",
  fireplaceAnim: "./assets/fireplace-anim.png",
  tree: "./assets/tree.png",
  treeAnim: "./assets/tree-anim.png",
  table: "./assets/cocoa-table.png",
  foodTable: "./assets/food-table.png",
  parol: "./assets/parol.png",
  catTree: "./assets/cat-tree.png",
  giftClosed: "./assets/gift-closed.png",
  giftOpen: "./assets/gift-open.png",
  indicator: "./assets/indicator-gift.png",
  meyme: "./assets/meyme.png",
  meymePortrait: "./assets/meyme-portrait.png",
  santa: "./assets/santa.png",
  santaPortrait: "./assets/santa-portrait.png",
  reshi: "./assets/reshi.png",
  reshiPortrait: "./assets/reshi-portrait.png",
  siopao: "./assets/siopao.png",
  siopaoPortrait: "./assets/siopao-portrait.png",
  siopaoRest: "./assets/siopao-rest.png",
  achi: "./assets/achi.png",
  achiPortrait: "./assets/achi-portrait.png",
  achiRest: "./assets/achi-rest.png",
  jiji: "./assets/jiji.png",
  jijiPortrait: "./assets/jiji-portrait.png",
  jijiRest: "./assets/jiji-rest.png",
  jijiYawn: "./assets/jiji-yawn.png"
};

export const CONFIG = {
  room: {
    left: 34,
    right: 446,
    top: 162,
    floorTop: 148,
    bottom: 274
  },
  layout: {
    rug: { x: 164, y: 184, w: 152, h: 86 },
    fireplace: {
      x: 184,
      y: 86,
      w: 112,
      h: 74,
      sortY: 156,
      animCols: 4,
      animRows: 1,
      animFps: 6
    },
    tree: {
      x: 64,
      y: 96,
      w: 72,
      h: 96,
      sortY: 184,
      animCols: 4,
      animRows: 1,
      animFps: 3.5
    },
    parol: {
      x: 326,
      y: 74,
      w: 32,
      h: 48,
      frameW: 32,
      frameH: 48,
      animCols: 4,
      animRows: 1,
      animFps: 5
    },
    catTree: { x: 404, y: 126, w: 46, h: 68, sortY: 186 },
    table: { x: 356, y: 194, w: 72, h: 46, sortY: 224 },
    foodTable: { x: 56, y: 218, w: 72, h: 46, sortY: 256 }
  },
  gift: {
    tileX: 256,
    tileY: 224,
    w: 28,
    h: 28,
    lockedTitle: "Sealed Gift",
    lockedMessage: "Santa asked Meyme to chat with him first before opening this gift!",
    title: "Christmas Gift Opened!",
    message:
      "Inside the warm glow of the gift box, Reshi pops out—and right behind him, Siopao, Achi, and a very unimpressed Jiji come out to greet Meyme!"
  },
  player: {
    x: 224,
    y: 226,
    speed: 96,
    drawW: 32,
    drawH: 42,
    sheetCols: 4,
    sheetRows: 4
  },
  santa: {
    x: 164,
    y: 210,
    speed: 24,
    wanderRadius: 28,
    pauseMin: 1.8,
    pauseMax: 3.6,
    drawW: 32,
    drawH: 42,
    sheetCols: 4,
    sheetRows: 4,
    titleBeforeOpen: "Santa",
    messageBeforeOpen: "Ho ho ho, Meyme! Now that we've chatted, go ahead and open the gift on the rug!",
    titleAfterOpen: "Santa",
    messageAfterOpen: "Looks like Reshi, Siopao, Achi, and even Jiji all wanted to celebrate with you!"
  },
  reshi: {
    x: 286,
    y: 228,
    speed: 28,
    wanderRadius: 26,
    pauseMin: 1.4,
    pauseMax: 3.0,
    drawW: 28,
    drawH: 36,
    sheetCols: 4,
    sheetRows: 4,
    title: "Reshi",
    message: "Yip! Merry Christmas, Meyme! I'm so glad you opened the gift!"
  },
  siopao: {
    entryX: 440,
    entryY: 252,
    x: 312,
    y: 244,
    restX: 366,
    restY: 248,
    rushSpeed: 68,
    speed: 14,
    wanderRadius: 16,
    pauseMin: 3.2,
    pauseMax: 5.5,
    restChance: 0.55,
    restDuration: 8.0,
    drawW: 26,
    drawH: 26,
    restW: 26,
    restH: 22,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    sheetCols: 4,
    sheetRows: 4,
    title: "Siopao",
    message: "Woof~ sweet baby Siopao takes her time, and she's always happiest curled up near Meyme."
  },
  achi: {
    entryX: 42,
    entryY: 250,
    x: 184,
    y: 248,
    restX: 152,
    restY: 236,
    rushSpeed: 148,
    speed: 48,
    wanderRadius: 54,
    pauseMin: 0.5,
    pauseMax: 1.2,
    restChance: 0.16,
    restDuration: 3.0,
    drawW: 26,
    drawH: 26,
    restW: 26,
    restH: 22,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    sheetCols: 4,
    sheetRows: 4,
    title: "Achi",
    message: "Arf! Achi is full of zoomies for Meyme—quick nap, then right back to running!"
  },
  jiji: {
    entryX: 432,
    entryY: 220,
    x: 334,
    y: 214,
    treeX: 427,
    treeY: 136,
    treeOffsetY: 0,
    exitX: 382,
    exitY: 212,
    climbCooldown: 14.0,
    restX: 318,
    restY: 234,
    rushSpeed: 74,
    speed: 22,
    wanderRadius: 34,
    pauseMin: 1.5,
    pauseMax: 3.4,
    climbChance: 0.35,
    climbDuration: 6.5,
    restChance: 0.35,
    restDuration: 6.5,
    yawnChance: 0.4,
    yawnDuration: 1.6,
    drawW: 28,
    drawH: 30,
    treeW: 24,
    treeH: 22,
    restW: 28,
    restH: 22,
    restCols: 2,
    restRows: 1,
    restFrame: 0,
    yawnCols: 1,
    yawnRows: 1,
    yawnFrame: 0,
    yawnFps: 1,
    sheetCols: 4,
    sheetRows: 4,
    title: "Jiji",
    message:
      "Hmph! Don't get the wrong idea, Meyme—I only came out of the box because the room was freezing. ...Fine, you can scratch behind my ears. For five seconds."
  },
  decorNotes: {
    tree: {
      title: "Christmas Tree",
      message: "Warm fairy lights and ornaments glowing softly for Meyme."
    },
    fireplace: {
      title: "Fireplace",
      message: "Crackling embers keeping the whole cabin toasty."
    },
    table: {
      title: "Cocoa Table",
      message: "Two steaming mugs of hot cocoa and sweet holiday treats."
    },
    foodTable: {
      title: "Noche Buena Table",
      message: "A cozy holiday spread laid out for Meyme, Reshi, Siopao, Achi, and Jiji."
    },
    parol: {
      title: "Parol",
      message: "A glowing star parol bringing warm Pasko magic into the room."
    }
  }
};

export const COLLIDERS = [
  { x: 68, y: 152, w: 64, h: 34 },
  { x: 184, y: 136, w: 112, h: 24 },
  { x: 356, y: 204, w: 72, h: 28 },
  { x: 56, y: 228, w: 72, h: 28 },
  { x: 406, y: 162, w: 38, h: 24 }
];
```

## File: js/main.js
```javascript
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
    climbCooldown: 0
  }
};

const camera = {
  x: player.x,
  y: 0,
  active: false
};

const mobileQuery = window.matchMedia("(hover: none) and (pointer: coarse), (max-width: 768px)");
function syncCameraMode() {
  camera.active = mobileQuery.matches;
  if (camera.active) {
    camera.x = player.x;
  }
}
syncCameraMode();
mobileQuery.addEventListener("change", syncCameraMode);

const state = {
  talkedToSanta: false,
  giftOpened: false,
  reshiPop: 0,
  dialogueOpen: false,
  keys: new Set(),
  joyVector: { x: 0, y: 0 },
  sparkles: []
};

const touchControlsEl = document.getElementById("touch-controls");
let joyPointerId = null;
let touchIdleTimer = null;

function syncTouchControlsVisibility(keepAwake = false) {
  if (!touchControlsEl) return;
  touchControlsEl.classList.toggle("dialogue-open", state.dialogueOpen);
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

function getActivePrompt() {
  const candidates = [];
  if (nearSanta()) candidates.push({ key: "santa", d: distTo(npcs.santa.x, npcs.santa.y) });
  if (nearGift()) candidates.push({ key: "gift", d: distTo(CONFIG.gift.tileX, CONFIG.gift.tileY) });
  if (nearReshi()) candidates.push({ key: "reshi", d: distTo(npcs.reshi.x, npcs.reshi.y) });
  if (nearSiopao()) candidates.push({ key: "siopao", d: distTo(npcs.siopao.x, npcs.siopao.y) });
  if (nearAchi()) candidates.push({ key: "achi", d: distTo(npcs.achi.x, npcs.achi.y) });
  if (nearJiji()) candidates.push({ key: "jiji", d: distTo(npcs.jiji.x, npcs.jiji.y) });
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
const giftBadge = document.getElementById("gift-badge");

function syncGiftBadge() {
  if (!giftBadge) return;
  if (state.giftOpened) {
    giftBadge.textContent = "Gift Opened";
  } else if (state.talkedToSanta) {
    giftBadge.textContent = "Gift Ready";
  } else {
    giftBadge.textContent = "Gift Sealed";
  }
}

syncGiftBadge();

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

function openDialogue(title, text, badge = "", portraitKey = "") {
  dialogueTitle.textContent = title;
  dialogueText.textContent = text;
  if (badge) {
    giftBadge.textContent = badge;
  } else {
    syncGiftBadge();
  }

  if (dialoguePortrait) {
    const src = resolvePortraitSrc(portraitKey);
    if (src) {
      dialoguePortrait.onerror = () => {
        dialoguePortrait.onerror = null;
        dialoguePortrait.removeAttribute("src");
        dialoguePortrait.classList.remove("visible");
      };
      dialoguePortrait.alt = `${title} portrait`;
      dialoguePortrait.classList.add("visible");
      dialoguePortrait.src = src;
    } else {
      dialoguePortrait.removeAttribute("src");
      dialoguePortrait.classList.remove("visible");
    }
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
    syncGiftBadge();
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
  return openDialogue(
    CONFIG.gift.title,
    CONFIG.gift.message,
    "Reshi, Siopao, Achi & Jiji!",
    "reshiPortrait"
  );
}

function interact() {
  if (state.dialogueOpen) return closeDialogue();
  const target = getActivePrompt();

  if (target === "gift") return openGiftFlow();
  if (target === "santa") {
    state.talkedToSanta = true;
    syncGiftBadge();
    facePlayer(npcs.santa);
    npcs.santa.moving = false;
    chime([440, 554.37, 659.25]);
    return state.giftOpened
      ? openDialogue(CONFIG.santa.titleAfterOpen, CONFIG.santa.messageAfterOpen, "Gift Opened", "santaPortrait")
      : openDialogue(CONFIG.santa.titleBeforeOpen, CONFIG.santa.messageBeforeOpen, "Gift Ready!", "santaPortrait");
  }
  if (target === "reshi") {
    facePlayer(npcs.reshi);
    npcs.reshi.moving = false;
    chime([659.25, 783.99, 1046.5]);
    return openDialogue(CONFIG.reshi.title, CONFIG.reshi.message, "Inside Gift", "reshiPortrait");
  }
  if (target === "siopao") {
    facePlayer(npcs.siopao);
    npcs.siopao.mode = "greet";
    npcs.siopao.moving = false;
    npcs.siopao.waitTimer = Math.max(npcs.siopao.waitTimer, 3.2);
    npcs.siopao.heartTimer = 3.2;
    chime([587.33, 783.99, 987.77]);
    return openDialogue(CONFIG.siopao.title, CONFIG.siopao.message, "Sweet Baby Girl", "siopaoPortrait");
  }
  if (target === "achi") {
    facePlayer(npcs.achi);
    npcs.achi.mode = "greet";
    npcs.achi.moving = false;
    npcs.achi.waitTimer = Math.max(npcs.achi.waitTimer, 3.2);
    npcs.achi.heartTimer = 3.2;
    chime([659.25, 880, 1174.66]);
    return openDialogue(CONFIG.achi.title, CONFIG.achi.message, "Zoomies", "achiPortrait");
  }
  if (target === "jiji") {
    facePlayer(npcs.jiji);
    npcs.jiji.mode = "greet";
    npcs.jiji.moving = false;
    npcs.jiji.waitTimer = Math.max(npcs.jiji.waitTimer, 2.8);
    npcs.jiji.heartTimer = 2.6;
    chime([698.46, 587.33, 880]);
    return openDialogue(CONFIG.jiji.title, CONFIG.jiji.message, "Tsundere Maine Coon", "jijiPortrait");
  }

  if (distTo(100, 202) <= 46) {
    chime([440, 554.37]);
    return openDialogue(CONFIG.decorNotes.tree.title, CONFIG.decorNotes.tree.message, "Decor");
  }
  if (distTo(240, 188) <= 46) {
    chime([392, 493.88]);
    return openDialogue(CONFIG.decorNotes.fireplace.title, CONFIG.decorNotes.fireplace.message, "Decor");
  }
  if (distTo(392, 224) <= 46) {
    chime([523.25, 659.25]);
    return openDialogue(CONFIG.decorNotes.table.title, CONFIG.decorNotes.table.message, "Decor");
  }
  if (distTo(92, 246) <= 46) {
    chime([587.33, 783.99]);
    return openDialogue(CONFIG.decorNotes.foodTable.title, CONFIG.decorNotes.foodTable.message, "Decor");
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
  syncGiftBadge();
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
  if (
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

function updateJiji(cat, cfg, dt, active = true) {
  if (!active) {
    cat.moving = false;
    cat.step = 0;
    return;
  }

  if (cat.heartTimer > 0) {
    cat.heartTimer = Math.max(0, cat.heartTimer - dt);
  }
  if (cat.climbCooldown > 0) {
    cat.climbCooldown = Math.max(0, cat.climbCooldown - dt);
  }

  if (state.dialogueOpen && cat.mode !== "rush") {
    cat.moving = false;
    cat.step = 0;
    return;
  }

  if (cat.mode === "rush") {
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

  if (cat.mode === "greet" || cat.mode === "yawning" || cat.mode === "climbing" || cat.mode === "resting") {
    cat.moving = false;
    cat.step = 0;
    cat.waitTimer -= dt;
    if (cat.waitTimer <= 0) {
      cat.heartTimer = 0;
      if (cat.mode === "climbing") {
        cat.x = cfg.exitX ?? cfg.x;
        cat.y = cfg.exitY ?? cfg.y;
        cat.climbCooldown = cfg.climbCooldown ?? 14;
      }
      cat.mode = "wander";
      cat.targetX = null;
      cat.targetY = null;
      cat.waitTimer = 0.8;
    }
    return;
  }

  if (cat.mode === "to_tree") {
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
    { nearGift, nearSanta, nearReshi, nearSiopao, nearAchi, nearJiji, getActivePrompt }
  );
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
```

## File: js/renderer.js
```javascript
import { CONFIG, TILE } from "./config.js";
import { drawCharacterSprite } from "./sprites.js";

function drawRoomFallback(ctx, canvas) {
  ctx.fillStyle = "#5b3222";
  ctx.fillRect(0, 0, canvas.width, 148);
  ctx.fillStyle = "#7a442b";
  ctx.fillRect(0, 114, canvas.width, 34);
  for (let y = 148; y < canvas.height; y += 14) {
    ctx.fillStyle = (y / 14) % 2 === 0 ? "#b87c4b" : "#ad7142";
    ctx.fillRect(0, y, canvas.width, 14);
  }
}

function drawRoom(ctx, canvas, sprites) {
  if (sprites.room) ctx.drawImage(sprites.room, 0, 0, canvas.width, canvas.height);
  else drawRoomFallback(ctx, canvas);

  const rug = CONFIG.layout.rug;
  if (sprites.rug) ctx.drawImage(sprites.rug, rug.x, rug.y, rug.w, rug.h);
  else {
    ctx.fillStyle = "#7d2424";
    ctx.fillRect(rug.x, rug.y, rug.w, rug.h);
  }
}

function drawSpriteSheetFrame(
  ctx,
  sprite,
  cols,
  rows,
  fps,
  t,
  dx,
  dy,
  dw,
  dh,
  fixedFrameW = null,
  fixedFrameH = null
) {
  const safeCols = Math.max(1, cols || 1);
  const safeRows = Math.max(1, rows || 1);
  const imgW = sprite.naturalWidth || sprite.width;
  const imgH = sprite.naturalHeight || sprite.height;
  if (!imgW || !imgH) return false;

  const frameW = fixedFrameW || imgW / safeCols;
  const frameH = fixedFrameH || imgH / safeRows;
  const totalFrames = safeCols * safeRows;
  const frameIdx = Math.floor(t * (fps || 4)) % totalFrames;
  const sx = (frameIdx % safeCols) * frameW;
  const sy = Math.floor(frameIdx / safeCols) * frameH;

  ctx.drawImage(sprite, sx, sy, frameW, frameH, dx, dy, dw, dh);
  return true;
}

function drawSpriteAnimFrame(ctx, sprite, cols, rows, fps, t, dx, dy, dw, dh, fixedFrame = null) {
  const safeCols = Math.max(1, cols || 1);
  const safeRows = Math.max(1, rows || 1);
  const imgW = sprite.naturalWidth || sprite.width;
  const imgH = sprite.naturalHeight || sprite.height;
  if (!imgW || !imgH) return;

  const frameW = imgW / safeCols;
  const frameH = imgH / safeRows;
  const totalFrames = safeCols * safeRows;
  const frameIdx =
    typeof fixedFrame === "number"
      ? ((fixedFrame % totalFrames) + totalFrames) % totalFrames
      : Math.floor(t * (fps || 3)) % totalFrames;
  const sx = (frameIdx % safeCols) * frameW;
  const sy = Math.floor(frameIdx / safeCols) * frameH;
  ctx.drawImage(sprite, sx, sy, frameW, frameH, dx, dy, dw, dh);
}

function drawParol(ctx, sprites, t) {
  const p = CONFIG.layout.parol;
  if (!p || !sprites.parol) return;
  const sway = Math.sin(t * 2.2) * 1.4;
  drawSpriteSheetFrame(
    ctx,
    sprites.parol,
    p.animCols,
    p.animRows,
    p.animFps,
    t,
    p.x + sway,
    p.y,
    p.w,
    p.h,
    p.frameW,
    p.frameH
  );
}

function drawCatTree(ctx, sprites) {
  const ct = CONFIG.layout.catTree;
  if (!ct) return;
  if (sprites.catTree) {
    ctx.drawImage(sprites.catTree, ct.x, ct.y, ct.w, ct.h);
  } else {
    ctx.fillStyle = "#8d6243";
    ctx.fillRect(ct.x + 8, ct.y + 10, ct.w - 16, ct.h - 10);
  }
}

function drawFireplace(ctx, sprites, t) {
  const fp = CONFIG.layout.fireplace;
  if (
    sprites.fireplaceAnim &&
    drawSpriteSheetFrame(
      ctx,
      sprites.fireplaceAnim,
      fp.animCols,
      fp.animRows,
      fp.animFps,
      t,
      fp.x,
      fp.y,
      fp.w,
      fp.h
    )
  ) {
    return;
  }
  if (sprites.fireplace) return ctx.drawImage(sprites.fireplace, fp.x, fp.y, fp.w, fp.h);
  ctx.fillStyle = "#6e4736";
  ctx.fillRect(184, 92, 112, 68);
  const flick = 14 + Math.sin(t * 13) * 3;
  ctx.fillStyle = "#ff7b00";
  ctx.fillRect(234, 156 - flick, 12, flick);
}

function drawTree(ctx, sprites, t) {
  const tr = CONFIG.layout.tree;
  if (
    sprites.treeAnim &&
    drawSpriteSheetFrame(
      ctx,
      sprites.treeAnim,
      tr.animCols,
      tr.animRows,
      tr.animFps,
      t,
      tr.x,
      tr.y,
      tr.w,
      tr.h
    )
  ) {
    return;
  }
  if (sprites.tree) return ctx.drawImage(sprites.tree, tr.x, tr.y, tr.w, tr.h);
  ctx.fillStyle = "#1d5c36";
  ctx.fillRect(72, 108, 56, 78);
}

function drawTable(ctx, sprites) {
  const tb = CONFIG.layout.table;
  if (sprites.table) return ctx.drawImage(sprites.table, tb.x, tb.y, tb.w, tb.h);
  ctx.fillStyle = "#6e3f25";
  ctx.fillRect(tb.x, tb.y + 12, tb.w, 24);
}

function drawFoodTable(ctx, sprites) {
  const ft = CONFIG.layout.foodTable;
  if (!ft || !sprites.foodTable) return;
  ctx.drawImage(sprites.foodTable, ft.x, ft.y, ft.w, ft.h);
}

function drawFloatingBadge(ctx, x, y, text, bob, compact = false) {
  if (!ctx || typeof ctx.save !== "function") return;
  ctx.save();
  ctx.font = compact ? "bold 7px monospace" : "bold 8px monospace";
  const pad = compact ? 4 : 5;
  const w = Math.max(compact ? 16 : 18, ctx.measureText(text).width + pad * 2);
  const h = compact ? 10 : 12;
  const bx = Math.round(x - w / 2);
  const by = Math.round(y + bob);
  ctx.globalAlpha = compact ? 0.86 : 0.92;
  ctx.fillStyle = "rgba(25, 18, 14, 0.9)";
  ctx.strokeStyle = "#ffd466";
  ctx.lineWidth = 1;
  ctx.fillRect(bx, by, w, h);
  ctx.strokeRect(bx, by, w, h);
  ctx.fillStyle = "#ffd466";
  ctx.textAlign = "center";
  ctx.fillText(text, Math.round(x), by + (compact ? 7.8 : 9));
  ctx.restore();
}

function drawHeartIndicator(ctx, x, y, bob, alpha = 1) {
  if (!ctx || typeof ctx.save !== "function") return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const cx = Math.round(x);
  const cy = Math.round(y + bob);

  ctx.fillStyle = "rgba(25, 18, 14, 0.88)";
  ctx.strokeStyle = "#ff8fab";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ff4d6d";
  ctx.beginPath();
  ctx.moveTo(cx, cy + 3.8);
  ctx.bezierCurveTo(cx - 5.2, cy + 0.2, cx - 4.4, cy - 4.2, cx, cy - 1.5);
  ctx.bezierCurveTo(cx + 4.4, cy - 4.2, cx + 5.2, cy + 0.2, cx, cy + 3.8);
  ctx.fill();
  ctx.restore();
}

function drawRestSpriteFrame(ctx, sprite, cfg, x, y, t) {
  const cols = Math.max(1, cfg.restCols || 2);
  const rows = Math.max(1, cfg.restRows || 1);
  const imgW = sprite.naturalWidth || sprite.width;
  const imgH = sprite.naturalHeight || sprite.height;
  if (!imgW || !imgH) return;

  const frameW = imgW / cols;
  const frameH = imgH / rows;
  const totalFrames = cols * rows;
  const frameIdx =
    typeof cfg.restFrame === "number"
      ? ((cfg.restFrame % totalFrames) + totalFrames) % totalFrames
      : Math.floor(t * 1.4) % totalFrames;
  const sx = (frameIdx % cols) * frameW;
  const sy = Math.floor(frameIdx / cols) * frameH;

  ctx.drawImage(sprite, sx, sy, frameW, frameH, x - cfg.restW / 2, y - cfg.restH + 4, cfg.restW, cfg.restH);
}

function drawSanta(ctx, sprites, state, npc, t, isNear) {
  drawCharacterSprite(ctx, sprites.santa, {
    x: npc.x,
    y: npc.y,
    drawW: CONFIG.santa.drawW,
    drawH: CONFIG.santa.drawH,
    moving: npc.moving,
    step: npc.step,
    dir: npc.dir,
    cols: CONFIG.santa.sheetCols,
    rows: CONFIG.santa.sheetRows,
    fallbackCoat: "#c53030"
  });
  const bob = Math.sin(t * 4.5) * 2.2;
  const sx = npc.x;
  const sy = npc.y - CONFIG.santa.drawH + 2;
  if (!state.talkedToSanta && sprites.indicator) {
    ctx.drawImage(sprites.indicator, sx - 7, sy - 12 + bob, 14, 14);
  }
  if (isNear) {
    drawFloatingBadge(ctx, sx, sy - 20, "[E]", bob, true);
  }
}

function drawReshi(ctx, sprites, state, npc, t, isNear) {
  if (!state.giftOpened) return;
  const lift = (1 - state.reshiPop) * 14;
  drawCharacterSprite(ctx, sprites.reshi, {
    x: npc.x,
    y: npc.y + lift,
    drawW: CONFIG.reshi.drawW,
    drawH: CONFIG.reshi.drawH,
    moving: npc.moving,
    step: npc.step,
    dir: npc.dir,
    cols: CONFIG.reshi.sheetCols,
    rows: CONFIG.reshi.sheetRows,
    fallbackCoat: "#2b4c7e"
  });
  if (isNear) {
    const bob = Math.sin(t * 4.5) * 1.8;
    drawFloatingBadge(ctx, npc.x, npc.y - CONFIG.reshi.drawH - 8, "[E]", bob, true);
  }
}

function drawDog(ctx, sprites, cfg, dog, t, isNear) {
  const isResting = dog.mode === "resting";
  const restSprite = cfg.key === "siopao" ? sprites.siopaoRest : sprites.achiRest;
  const walkSprite = cfg.key === "siopao" ? sprites.siopao : sprites.achi;

  ctx.fillStyle = "rgba(0,0,0,0.24)";
  ctx.beginPath();
  ctx.ellipse(dog.x, dog.y + 3, isResting ? 11 : 9, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isResting && restSprite) {
    drawRestSpriteFrame(ctx, restSprite, cfg, dog.x, dog.y, t);
  } else {
    drawCharacterSprite(ctx, walkSprite, {
      x: dog.x,
      y: dog.y,
      drawW: cfg.drawW,
      drawH: cfg.drawH,
      moving: dog.moving,
      step: dog.step,
      dir: dog.dir,
      cols: cfg.sheetCols,
      rows: cfg.sheetRows,
      fallbackCoat: cfg.key === "siopao" ? "#f4e8d1" : "#c68b59"
    });
  }

  const bob = Math.sin(t * 5.2) * 2.0;
  const headY = dog.y - (isResting ? cfg.restH : cfg.drawH) - 2;
  if (dog.mode === "greet" && dog.heartTimer > 0) {
    drawHeartIndicator(ctx, dog.x, headY, bob, Math.min(1, dog.heartTimer));
  }
  if (isNear) {
    const promptY = dog.mode === "greet" && dog.heartTimer > 0 ? headY - 14 : headY - 8;
    drawFloatingBadge(ctx, dog.x, promptY, "[E]", bob, true);
  }
}

function drawJiji(ctx, sprites, cfg, cat, t, isNear) {
  const isClimbing = cat.mode === "climbing";
  const isResting = cat.mode === "resting";
  const isYawning = cat.mode === "yawning";
  const perchY = cat.y + (cfg.treeOffsetY || 0);

  if (!isClimbing) {
    ctx.fillStyle = "rgba(0,0,0,0.24)";
    ctx.beginPath();
    ctx.ellipse(cat.x, cat.y + 3, isResting ? 11 : 9, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isClimbing) {
    if (sprites.jijiRest) {
      drawSpriteAnimFrame(
        ctx,
        sprites.jijiRest,
        cfg.restCols,
        cfg.restRows,
        1.5,
        t,
        cat.x - cfg.treeW / 2,
        perchY - cfg.treeH + 4,
        cfg.treeW,
        cfg.treeH,
        cfg.restFrame
      );
    } else {
      drawCharacterSprite(ctx, sprites.jiji, {
        x: cat.x,
        y: perchY,
        drawW: cfg.treeW,
        drawH: cfg.treeH,
        moving: false,
        step: 0,
        dir: "down",
        cols: cfg.sheetCols,
        rows: cfg.sheetRows,
        fallbackCoat: "#5b6472"
      });
    }
  } else if (isYawning && sprites.jijiYawn) {
    drawSpriteAnimFrame(
      ctx,
      sprites.jijiYawn,
      cfg.yawnCols || 1,
      cfg.yawnRows || 1,
      cfg.yawnFps || 1,
      t,
      cat.x - cfg.drawW / 2,
      cat.y - cfg.drawH + 6,
      cfg.drawW,
      cfg.drawH,
      cfg.yawnFrame
    );
  } else if (isResting && sprites.jijiRest) {
    drawSpriteAnimFrame(
      ctx,
      sprites.jijiRest,
      cfg.restCols,
      cfg.restRows,
      1.4,
      t,
      cat.x - cfg.restW / 2,
      cat.y - cfg.restH + 4,
      cfg.restW,
      cfg.restH,
      cfg.restFrame
    );
  } else {
    drawCharacterSprite(ctx, sprites.jiji, {
      x: cat.x,
      y: cat.y,
      drawW: cfg.drawW,
      drawH: cfg.drawH,
      moving: cat.moving,
      step: cat.step,
      dir: cat.dir,
      cols: cfg.sheetCols,
      rows: cfg.sheetRows,
      fallbackCoat: "#5b6472"
    });
  }

  const bob = Math.sin(t * 5.0) * 2.0;
  const anchorY = isClimbing ? perchY : cat.y;
  const headY = anchorY - (isResting ? cfg.restH : isClimbing ? cfg.treeH : cfg.drawH) - 2;
  if (cat.mode === "greet" && cat.heartTimer > 0) {
    drawHeartIndicator(ctx, cat.x, headY, bob, Math.min(1, cat.heartTimer));
  }
  if (isNear) {
    const promptY = cat.mode === "greet" && cat.heartTimer > 0 ? headY - 14 : headY - 8;
    drawFloatingBadge(ctx, cat.x, promptY, "[E]", bob, true);
  }
}

function drawGift(ctx, sprites, state, player, t, isNear) {
  const x = CONFIG.gift.tileX;
  const y = CONFIG.gift.tileY;

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(x, y + 11, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const giftSprite = state.giftOpened ? sprites.giftOpen : sprites.giftClosed;
  if (giftSprite) {
    ctx.drawImage(giftSprite, x - CONFIG.gift.w / 2, y - CONFIG.gift.h / 2, CONFIG.gift.w, CONFIG.gift.h);
  } else {
    ctx.fillStyle = state.giftOpened ? "#8c3b3b" : "#d92b2b";
    ctx.fillRect(x - 11, y - 9, 22, 18);
  }

  if (!state.giftOpened && state.talkedToSanta) {
    const bob = Math.sin(t * 5) * 2.5;
    if (sprites.indicator) {
      ctx.drawImage(sprites.indicator, x - 8, y - 30 + bob, 16, 16);
    }
    if (isNear) {
      drawFloatingBadge(ctx, x, y - 42, "[E]", bob, true);
    }
  }

  if (isNear) {
    const offsets = { up: [0, -18], down: [0, 18], left: [-18, 0], right: [18, 0] };
    const [ox, oy] = offsets[player.dir] || [0, 18];
    const tx = Math.floor((player.x + ox) / TILE) * TILE;
    const ty = Math.floor((player.y + oy) / TILE) * TILE;
    ctx.strokeStyle = "#ffd466";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(tx, ty, TILE, TILE);
  }
}

function updateAndDrawSparkles(ctx, state, dt) {
  state.sparkles = state.sparkles.filter((p) => p.life > 0);
  for (const p of state.sparkles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 45 * dt;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
  }
}

export function getCameraTransform(canvas, camera) {
  if (!camera || !camera.active) {
    return { scale: 1, viewW: canvas.width, viewH: canvas.height, camX: 0, camY: 0, shiftPct: 0 };
  }

  const frame = canvas.parentElement;
  const frameRect = frame ? frame.getBoundingClientRect() : canvas.getBoundingClientRect();
  const renderedW = frameRect.height > 0 ? frameRect.height * (canvas.width / canvas.height) : canvas.width;
  const overflowW = Math.max(0, renderedW - frameRect.width);

  const playerRatio = Math.max(0, Math.min(1, camera.x / canvas.width));
  const halfVisibleRatio = renderedW > 0 ? (frameRect.width * 0.5) / renderedW : 0.5;
  const maxShiftRatio = renderedW > 0 ? (overflowW * 0.5) / renderedW : 0;
  const desiredShift = playerRatio - 0.5;
  const shiftRatio = Math.max(-maxShiftRatio, Math.min(maxShiftRatio, desiredShift));
  const shiftPct = shiftRatio * 100;

  const viewW = renderedW > 0 ? (frameRect.width / renderedW) * canvas.width : canvas.width;
  const camX = Math.max(0, Math.min(canvas.width - viewW, camera.x - viewW * halfVisibleRatio));

  return { scale: 1, viewW, viewH: canvas.height, camX, camY: 0, shiftPct };
}

export function renderScene(ctx, canvas, sprites, state, player, npcs, camera, t, dt, helpers) {
  ctx.save();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawRoom(ctx, canvas, sprites);
  drawParol(ctx, sprites, t);

  const activeTarget = helpers.getActivePrompt ? helpers.getActivePrompt() : null;

  const entities = [
    { y: CONFIG.layout.fireplace.sortY, draw: () => drawFireplace(ctx, sprites, t) },
    { y: CONFIG.layout.tree.sortY, draw: () => drawTree(ctx, sprites, t) },
    { y: CONFIG.layout.catTree.sortY, draw: () => drawCatTree(ctx, sprites) },
    { y: CONFIG.layout.table.sortY, draw: () => drawTable(ctx, sprites) },
    { y: CONFIG.layout.foodTable.sortY, draw: () => drawFoodTable(ctx, sprites) },
    {
      y: npcs.santa.y,
      draw: () => drawSanta(ctx, sprites, state, npcs.santa, t, activeTarget === "santa")
    },
    {
      y: CONFIG.gift.tileY,
      draw: () => drawGift(ctx, sprites, state, player, t, activeTarget === "gift")
    },
    {
      y: player.y,
      draw: () =>
        drawCharacterSprite(ctx, sprites.meyme, {
          x: player.x,
          y: player.y,
          drawW: CONFIG.player.drawW,
          drawH: CONFIG.player.drawH,
          moving: player.moving,
          step: player.step,
          dir: player.dir,
          cols: CONFIG.player.sheetCols,
          rows: CONFIG.player.sheetRows,
          fallbackCoat: "#e07a9f"
        })
    }
  ];

  if (state.giftOpened) {
    entities.push({
      y: npcs.reshi.y,
      draw: () => drawReshi(ctx, sprites, state, npcs.reshi, t, activeTarget === "reshi")
    });
    entities.push({
      y: npcs.siopao.y,
      draw: () =>
        drawDog(ctx, sprites, { ...CONFIG.siopao, key: "siopao" }, npcs.siopao, t, activeTarget === "siopao")
    });
    entities.push({
      y: npcs.achi.y,
      draw: () =>
        drawDog(ctx, sprites, { ...CONFIG.achi, key: "achi" }, npcs.achi, t, activeTarget === "achi")
    });
    entities.push({
      y: npcs.jiji.mode === "climbing" ? CONFIG.layout.catTree.sortY + 2 : npcs.jiji.y,
      draw: () => drawJiji(ctx, sprites, CONFIG.jiji, npcs.jiji, t, activeTarget === "jiji")
    });
  }

  entities.sort((a, b) => a.y - b.y).forEach((e) => e.draw());
  updateAndDrawSparkles(ctx, state, dt);
  ctx.restore();

  if (camera && camera.active) {
    const { shiftPct } = getCameraTransform(canvas, camera);
    canvas.style.setProperty("--cam-shift", `${shiftPct.toFixed(2)}%`);
  } else {
    canvas.style.removeProperty("--cam-shift");
  }
}
```

## File: js/sprites.js
```javascript
export function loadSprites(paths, onProgress) {
  const sprites = {};
  const entries = Object.entries(paths);
  const total = entries.length;
  let loaded = 0;

  for (const [key, src] of entries) {
    const img = new Image();
    const finish = (value) => {
      sprites[key] = value;
      loaded += 1;
      onProgress?.(loaded, total);
    };
    img.onload = () => finish(img);
    img.onerror = () => finish(null);
    img.src = src;
  }

  return sprites;
}

export function drawCharacterSprite(
  ctx,
  img,
  {
    x,
    y,
    drawW,
    drawH,
    moving = false,
    step = 0,
    dir = "down",
    cols = 4,
    rows = 4,
    fallbackCoat = "#2b4c7e"
  }
) {
  const bob = moving ? Math.sin(step * 14) * 1.8 : 0;
  const rx = Math.round(x);
  const ry = Math.round(y + bob);

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(Math.round(x), Math.round(y + 9), 8, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (img && img.naturalWidth > 0) {
    const isSheet =
      cols > 1 &&
      rows > 1 &&
      img.naturalWidth >= cols * 12 &&
      img.naturalHeight >= rows * 12 &&
      img.naturalWidth % cols === 0 &&
      img.naturalHeight % rows === 0;

    if (isSheet) {
      const fw = img.naturalWidth / cols;
      const fh = img.naturalHeight / rows;
      const dirRow = { down: 0, left: 1, right: 2, up: 3 }[dir] ?? 0;
      const frameCol = moving ? Math.floor(step * 7) % cols : 0;
      ctx.drawImage(
        img,
        frameCol * fw,
        dirRow * fh,
        fw,
        fh,
        rx - drawW / 2,
        ry - drawH + 10,
        drawW,
        drawH
      );
      return;
    }

    ctx.drawImage(img, rx - drawW / 2, ry - drawH + 10, drawW, drawH);
    return;
  }

  ctx.fillStyle = fallbackCoat;
  ctx.fillRect(rx - 7, ry - 3, 14, 11);
  ctx.fillStyle = "#ffdfb8";
  ctx.fillRect(rx - 6, ry - 15, 12, 11);
  ctx.fillStyle = "#21254a";
  ctx.fillRect(rx - 7, ry - 18, 14, 6);
}
```

## File: index.html
```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Cozy Christmas Room — Diorama</title>
  <link rel="icon" href="data:," />
  <link rel="stylesheet" href="./styles.css" />
</head>

<body>
  <div id="frame">
    <canvas id="game" width="480" height="300"></canvas>
    <div id="hud">
      <div class="pill">WASD / Arrows: Walk &nbsp;|&nbsp; E / Space / Click: Talk / Open</div>
      <div style="display:flex; gap:6px;">
        <button class="pill" id="asset-status" type="button">Sprites: Loading...</button>
        <button class="pill" id="sound-btn" type="button">Sound: OFF</button>
        <button class="pill" id="reset-btn" type="button">Reset</button>
      </div>
    </div>
    <div id="dialogue" role="dialog" aria-live="polite">
      <img id="dialogue-portrait" alt="" />
      <div id="dialogue-header">
        <span id="dialogue-title">Santa</span>
        <span id="gift-badge" style="color:#ffd466; font-size:12px;">Gift Sealed</span>
      </div>
      <p id="dialogue-text"></p>
      <div id="dialogue-footer">
        <button class="btn" id="close-btn" type="button">Close [Esc]</button>
      </div>
    </div>
    <div id="touch-controls">
      <div id="joystick-base" aria-label="Movement joystick">
        <div id="joystick-knob"></div>
      </div>
      <button id="action-btn" type="button">TALK</button>
    </div>
  </div>

  <script type="module" src="./js/main.js"></script>
</body>

</html>
```

## File: styles.css
```css
:root {
  --bg: #0b101b;
  --border: #d8c39e;
  --text: #f7f3ea;
  --gold: #ffd466;
}

* {
  box-sizing: border-box;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100dvh;
  min-height: 100vh;
  background: radial-gradient(circle at top, #1d2a44, var(--bg));
  color: var(--text);
  font-family: "Courier New", Courier, monospace;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  overscroll-behavior: none;
}

/* Desktop: full viewport without cropping the diorama */
#frame {
  position: relative;
  width: 100vw;
  height: 100dvh;
  max-width: none;
  aspect-ratio: auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
  overflow: hidden;
  background: #141a26;
}

canvas {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
}

#hud {
  position: absolute;
  top: max(10px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  right: max(10px, env(safe-area-inset-right));
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
  gap: 8px;
  flex-wrap: wrap;
  z-index: 5;
}

.pill {
  pointer-events: auto;
  background: rgba(24, 30, 44, 0.72);
  backdrop-filter: blur(4px);
  border: 2px solid rgba(235, 214, 172, 0.65);
  color: var(--text);
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

.pill:hover {
  border-color: var(--gold);
  color: var(--gold);
}

#dialogue {
  position: absolute;
  left: 50%;
  bottom: max(16px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  width: min(92%, 720px);
  min-height: 112px;
  background: rgba(34, 24, 20, 0.96);
  border: 3px solid #f0d7a7;
  outline: 3px solid #5c331c;
  border-radius: 8px;
  padding: 14px 18px;
  display: none;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 8px 14px;
  align-items: stretch;
  z-index: 25;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
}

#dialogue.open {
  display: grid;
}

#dialogue-portrait {
  grid-column: 1;
  grid-row: 1 / -1;
  width: auto;
  min-width: 84px;
  max-width: 148px;
  height: 100%;
  aspect-ratio: 1 / 1;
  align-self: stretch;
  object-fit: cover;
  object-position: top center;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  border: 2px solid #f0d7a7;
  border-radius: 6px;
  background: rgba(20, 14, 12, 0.85);
  display: none;
}

#dialogue-portrait.visible {
  display: block;
}

#dialogue-header {
  grid-column: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  color: var(--gold);
  font-size: 14px;
}

#dialogue-text {
  grid-column: 2;
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  white-space: pre-line;
}

#dialogue-footer {
  grid-column: 2;
  display: flex;
  justify-content: flex-end;
  align-self: end;
  gap: 8px;
  margin-top: 4px;
}

.btn {
  background: #7c3428;
  color: #fff6e5;
  border: 2px solid #f0d7a7;
  border-radius: 5px;
  padding: 5px 12px;
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
}

.btn:hover {
  background: #9c4232;
}

/* Mobile / touch: larger, softly blended overlay controls that fade when idle */
#touch-controls {
  display: none;
  position: absolute;
  left: max(18px, env(safe-area-inset-left));
  right: max(18px, env(safe-area-inset-right));
  bottom: max(20px, env(safe-area-inset-bottom));
  justify-content: space-between;
  align-items: flex-end;
  pointer-events: none;
  z-index: 15;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.45s ease, visibility 0.45s ease;
}

#touch-controls.active,
#touch-controls.dialogue-open {
  opacity: 0.92;
  visibility: visible;
  transition: opacity 0.14s ease, visibility 0.14s ease;
}

#joystick-base {
  position: relative;
  width: 156px;
  height: 156px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 244, 214, 0.03) 32%,
    rgba(24, 30, 44, 0.16) 78%,
    rgba(240, 215, 167, 0.14) 100%
  );
  border: 1.5px solid rgba(240, 215, 167, 0.22);
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.14);
  pointer-events: auto;
  touch-action: none;
}

#joystick-knob {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 64px;
  height: 64px;
  margin-left: -32px;
  margin-top: -32px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 30%,
    rgba(255, 228, 163, 0.36),
    rgba(216, 195, 158, 0.14)
  );
  border: 1.5px solid rgba(255, 246, 229, 0.32);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
  transform: translate(0px, 0px);
  transition: transform 0.08s ease-out;
  pointer-events: none;
}

#joystick-base.active #joystick-knob {
  transition: none;
  background: radial-gradient(
    circle at 35% 30%,
    rgba(255, 228, 163, 0.58),
    rgba(216, 195, 158, 0.24)
  );
}

#action-btn {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 24, 20, 0.14), rgba(34, 24, 20, 0.28));
  backdrop-filter: blur(2px);
  border: 1.5px solid rgba(240, 215, 167, 0.26);
  color: rgba(255, 246, 229, 0.65);
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 0.08em;
  font-family: inherit;
  cursor: pointer;
  pointer-events: auto;
  touch-action: none;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

#action-btn:active {
  background: rgba(255, 212, 102, 0.55);
  border-color: rgba(255, 246, 229, 0.7);
  color: #1b1410;
}

@media (hover: none) and (pointer: coarse), (max-width: 768px) {
  canvas {
    position: absolute;
    top: 0;
    left: 50%;
    width: auto;
    height: 100%;
    max-width: none;
    object-fit: fill;
    transform: translateX(calc(-50% - var(--cam-shift, 0%)));
    will-change: transform;
  }

  #hud .pill:first-child {
    display: none;
  }

  #touch-controls {
    display: flex;
  }

  #dialogue {
    min-height: 96px;
    padding: 12px 14px;
  }

  #dialogue-portrait {
    min-width: 72px;
    max-width: 112px;
  }
}
```
