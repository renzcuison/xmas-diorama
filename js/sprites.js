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
    jumpOffsetY = 0,
    fallbackCoat = "#2b4c7e"
  }
) {
  const bob = moving ? Math.sin(step * 14) * 1.8 : 0;
  const rx = Math.round(x);
  const ry = Math.round(y + bob - jumpOffsetY);
  const shadowScale = jumpOffsetY > 0 ? Math.max(0.45, 1 - jumpOffsetY / 42) : 1;

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(Math.round(x), Math.round(y + 9), 8 * shadowScale, 3.5 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (img && img.naturalWidth > 0) {
    const safeCols = Math.max(1, cols || 1);
    const safeRows = Math.max(1, rows || 1);
    const isSheet =
      (safeCols > 1 || safeRows > 1) &&
      img.naturalWidth >= safeCols * 8 &&
      img.naturalHeight >= safeRows * 8;

    if (isSheet) {
      const fw = Math.floor(img.naturalWidth / safeCols);
      const fh = Math.floor(img.naturalHeight / safeRows);
      const dirRow = { down: 0, left: 1, right: 2, up: 3 }[dir] ?? 0;
      const clampedRow = Math.min(dirRow, safeRows - 1);
      const frameCol = moving ? Math.floor(step * 7) % safeCols : 0;
      ctx.drawImage(
        img,
        frameCol * fw,
        clampedRow * fh,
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