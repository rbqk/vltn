export function launchConfetti(canvas, origin, imageSrc) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  canvas.width = vw * dpr;
  canvas.height = vh * dpr;
  ctx.scale(dpr, dpr);

  const img = new Image();
  img.src = imageSrc;

  const pieces = [];

  img.onload = () => {
    for (let i = 0; i < 80; i++) {
      pieces.push({
        x: origin.x,
        y: origin.y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 1.2) * 10,
        r: Math.random() * 20 + 16,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        life: 1
      });
    }

    requestAnimationFrame(frame);
  };

  function frame() {
    ctx.clearRect(0, 0, vw, vh);

    pieces.forEach(p => {
      p.vy += 0.35; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 0.015;

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(img, -p.r / 2, -p.r / 2, p.r, p.r);
      ctx.restore();
    });

    if (pieces.some(p => p.life > 0)) {
      requestAnimationFrame(frame);
    }
  }
}