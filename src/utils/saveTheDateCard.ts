function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function drawFiligreeDivider(ctx: CanvasRenderingContext2D, cx: number, y: number, halfWidth: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(214, 180, 119, 0.72)';
  ctx.fillStyle = 'rgba(214, 180, 119, 0.85)';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(cx - halfWidth, y);
  ctx.lineTo(cx - 28, y);
  ctx.moveTo(cx + 28, y);
  ctx.lineTo(cx + halfWidth, y);
  ctx.stroke();

  // Central diamond crest
  ctx.beginPath();
  ctx.moveTo(cx, y - 10);
  ctx.lineTo(cx + 10, y);
  ctx.lineTo(cx, y + 10);
  ctx.lineTo(cx - 10, y);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx - 38, y, 3, 0, Math.PI * 2);
  ctx.arc(cx + 38, y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Generates a high-resolution 1080x1920 portrait PNG Save-the-Date card
 * suitable for WhatsApp and mobile sharing, free of browser UI or margins.
 */
export async function generateSaveTheDateBlob(): Promise<Blob> {
  const WIDTH = 1080;
  const HEIGHT = 1920;

  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Deep burgundy base
  ctx.fillStyle = '#15080D';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Portrait palace backdrop (1530x2720 -> exact 9:16 fit)
  try {
    const bg = await loadImage('/assets/backdrops/palace-hero-mobile.png');
    const scale = Math.max(WIDTH / bg.width, HEIGHT / bg.height);
    const drawW = bg.width * scale;
    const drawH = bg.height * scale;
    ctx.drawImage(bg, (WIDTH - drawW) / 2, (HEIGHT - drawH) / 2, drawW, drawH);
  } catch {
    // Fallback gradient already painted
  }

  // Luxury burgundy-obsidian vignette for crisp typography contrast
  const scrim = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  scrim.addColorStop(0, 'rgba(20, 5, 11, 0.72)');
  scrim.addColorStop(0.35, 'rgba(20, 5, 11, 0.42)');
  scrim.addColorStop(0.68, 'rgba(20, 5, 11, 0.56)');
  scrim.addColorStop(1, 'rgba(20, 5, 11, 0.88)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Central subtle burgundy card plate behind text
  const plateGrad = ctx.createRadialGradient(WIDTH / 2, HEIGHT * 0.54, 80, WIDTH / 2, HEIGHT * 0.54, 640);
  plateGrad.addColorStop(0, 'rgba(36, 6, 17, 0.82)');
  plateGrad.addColorStop(0.7, 'rgba(36, 6, 17, 0.48)');
  plateGrad.addColorStop(1, 'rgba(36, 6, 17, 0)');
  ctx.fillStyle = plateGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Double hairline champagne-gold foil frame
  ctx.strokeStyle = 'rgba(214, 180, 119, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(48, 48, WIDTH - 96, HEIGHT - 96);
  ctx.strokeStyle = 'rgba(214, 180, 119, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 66, WIDTH - 132, HEIGHT - 132);

  // Four-corner floral garlands
  try {
    const corner = await loadImage('/assets/decor/hf-01-floral-corner.png');
    const cSize = 180;
    const pad = 52;
    ctx.drawImage(corner, pad, pad, cSize, cSize);

    ctx.save();
    ctx.translate(WIDTH - pad, pad);
    ctx.scale(-1, 1);
    ctx.drawImage(corner, 0, 0, cSize, cSize);
    ctx.restore();

    ctx.save();
    ctx.translate(pad, HEIGHT - pad);
    ctx.scale(1, -1);
    ctx.drawImage(corner, 0, 0, cSize, cSize);
    ctx.restore();

    ctx.save();
    ctx.translate(WIDTH - pad, HEIGHT - pad);
    ctx.scale(-1, -1);
    ctx.drawImage(corner, 0, 0, cSize, cSize);
    ctx.restore();
  } catch {
    // Non-fatal if corner asset fails
  }

  // R&A Monogram Crest
  const crestY = 470;
  ctx.save();
  ctx.beginPath();
  ctx.arc(WIDTH / 2, crestY, 64, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(36, 6, 17, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(214, 180, 119, 0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFF8ED';
  ctx.font = '400 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('R & A', WIDTH / 2, crestY + 2);
  ctx.restore();

  // Typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#D6B477';
  ctx.font = '600 22px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText('THE WEDDING CELEBRATION', WIDTH / 2, 620);

  ctx.fillStyle = '#FFF8ED';
  ctx.font = '400 124px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Rishiraj', WIDTH / 2, 775);

  ctx.fillStyle = '#D6B477';
  ctx.font = 'italic 400 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('&', WIDTH / 2, 868);

  ctx.fillStyle = '#FFF8ED';
  ctx.font = '400 124px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Ayushi', WIDTH / 2, 985);

  ctx.fillStyle = '#EED4A4';
  ctx.font = 'italic 400 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Two Hearts, One Forever.', WIDTH / 2, 1088);

  drawFiligreeDivider(ctx, WIDTH / 2, 1160, 220);

  ctx.fillStyle = '#D6B477';
  ctx.font = '600 22px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText('SAVE THE DATE', WIDTH / 2, 1255);

  ctx.fillStyle = '#FFF8ED';
  ctx.font = '500 56px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('12–14 February 2027', WIDTH / 2, 1335);

  ctx.fillStyle = '#F7EBD9';
  ctx.font = '400 32px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.fillText('Ahmedabad, Gujarat', WIDTH / 2, 1405);

  ctx.fillStyle = 'rgba(238, 212, 164, 0.85)';
  ctx.font = 'italic 400 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Formal invitation & celebration details on our wedding website', WIDTH / 2, 1640);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to export PNG'));
      },
      'image/png',
      1.0
    );
  });
}
