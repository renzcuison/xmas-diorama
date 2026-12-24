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
  if (!imgW || !imgH) return false;

  const frameW = imgW / safeCols;
  const frameH = imgH / safeRows;
  const totalFrames = safeCols * safeRows;
  const frameIdx =
    typeof fixedFrame === "number" && Number.isFinite(fixedFrame)
      ? ((Math.floor(fixedFrame) % totalFrames) + totalFrames) % totalFrames
      : Math.floor(t * (fps || 3)) % totalFrames;
  const sx = (frameIdx % safeCols) * frameW;
  const sy = Math.floor(frameIdx / safeCols) * frameH;
  ctx.drawImage(sprite, sx, sy, frameW, frameH, dx, dy, dw, dh);
  return true;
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

function drawBedsideDrawer(ctx, sprites, state, t, isNear) {
  const d = CONFIG.layout.bedsideDrawer;
  if (!d) return;

  ctx.fillStyle = "rgba(0,0,0,0.26)";
  ctx.beginPath();
  ctx.ellipse(d.x + d.w / 2, d.y + d.h - 2, d.w * 0.42, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const img = sprites.bedsideDrawer;
  if (img && (img.naturalWidth || img.width)) {
    const cols = Math.max(1, d.animCols || 3);
    const rows = Math.max(1, d.animRows || 1);
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    const fw = imgW / cols;
    const fh = imgH / rows;

    let frameIdx = 0;
    if (state.drawerAnimTimer > 0 && state.drawerAnimDuration > 0) {
      const progress = 1 - state.drawerAnimTimer / state.drawerAnimDuration;
      frameIdx = Math.min(cols - 1, Math.floor(progress * cols));
    } else if (state.drawerOpened) {
      frameIdx = cols - 1;
    }

    const sx = (frameIdx % cols) * fw;
    const sy = Math.floor(frameIdx / cols) * fh;
    ctx.drawImage(img, sx, sy, fw, fh, d.x, d.y, d.w, d.h);
  } else {
    ctx.fillStyle = "#6b442a";
    ctx.fillRect(d.x, d.y + 6, d.w, d.h - 6);
  }

  if (isNear) {
    const bob = Math.sin(t * 4.8) * 2.0;
    drawFloatingBadge(ctx, d.x + d.w / 2, d.y - 14, "[E]", bob, true);
  }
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
      ? ((Math.floor(cfg.restFrame) % totalFrames) + totalFrames) % totalFrames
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
  const isJumping = cat.mode === "jumping";
  const isResting = cat.mode === "resting";
  const isYawning = cat.mode === "yawning";
  const perchY = cat.y + (cfg.treeOffsetY || 0);
  const jumpOffsetY = isJumping ? (cat.jumpOffsetY || 0) : 0;

  if (!isClimbing) {
    const shadowScale = isJumping ? Math.max(0.45, 1 - jumpOffsetY / 42) : 1;
    ctx.fillStyle = "rgba(0,0,0,0.24)";
    ctx.beginPath();
    ctx.ellipse(
      cat.x,
      cat.y + 3,
      (isResting ? 11 : 9) * shadowScale,
      3.6 * shadowScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  const drawY = (isClimbing ? perchY : cat.y) - jumpOffsetY;

  if (isClimbing) {
    const drewClimb =
      sprites.jijiRest &&
      drawSpriteAnimFrame(
        ctx,
        sprites.jijiRest,
        cfg.restCols || 1,
        cfg.restRows || 1,
        1.5,
        t,
        cat.x - cfg.treeW / 2,
        drawY - cfg.treeH + 4,
        cfg.treeW,
        cfg.treeH,
        cfg.restFrame
      );
    if (!drewClimb) {
      drawCharacterSprite(ctx, sprites.jiji, {
        x: cat.x,
        y: drawY,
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
    const drewYawn = drawSpriteAnimFrame(
      ctx,
      sprites.jijiYawn,
      cfg.yawnCols || 1,
      cfg.yawnRows || 1,
      cfg.yawnFps || 1,
      t,
      cat.x - cfg.drawW / 2,
      drawY - cfg.drawH + 6,
      cfg.drawW,
      cfg.drawH,
      null
    );
    if (!drewYawn) {
      drawCharacterSprite(ctx, sprites.jiji, {
        x: cat.x,
        y: drawY,
        drawW: cfg.drawW,
        drawH: cfg.drawH,
        moving: false,
        step: 0,
        dir: cat.dir,
        cols: cfg.sheetCols,
        rows: cfg.sheetRows,
        fallbackCoat: "#5b6472"
      });
    }
  } else if (isResting && sprites.jijiRest) {
    const drewRest = drawSpriteAnimFrame(
      ctx,
      sprites.jijiRest,
      cfg.restCols || 1,
      cfg.restRows || 1,
      1.4,
      t,
      cat.x - cfg.restW / 2,
      drawY - cfg.restH + 4,
      cfg.restW,
      cfg.restH,
      cfg.restFrame
    );
    if (!drewRest) {
      drawCharacterSprite(ctx, sprites.jiji, {
        x: cat.x,
        y: drawY,
        drawW: cfg.drawW,
        drawH: cfg.drawH,
        moving: false,
        step: 0,
        dir: cat.dir,
        cols: cfg.sheetCols,
        rows: cfg.sheetRows,
        fallbackCoat: "#5b6472"
      });
    }
  } else {
    drawCharacterSprite(ctx, sprites.jiji, {
      x: cat.x,
      y: drawY,
      drawW: cfg.drawW,
      drawH: cfg.drawH,
      moving: isJumping ? false : cat.moving,
      step: cat.step,
      dir: cat.dir,
      cols: cfg.sheetCols,
      rows: cfg.sheetRows,
      fallbackCoat: "#5b6472"
    });
  }

  const bob = Math.sin(t * 5.0) * 2.0;
  const anchorY = drawY;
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

  if (CONFIG.layout.bedsideDrawer) {
    entities.push({
      y: CONFIG.layout.bedsideDrawer.sortY,
      draw: () => drawBedsideDrawer(ctx, sprites, state, t, activeTarget === "drawer")
    });
  }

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
