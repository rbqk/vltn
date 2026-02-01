let pos = null;

export function evade(button) {
  const padding = 16;
  const range = 500;

  const vw = window.visualViewport?.width || window.innerWidth;
  const vh = window.visualViewport?.height || window.innerHeight;

  const rect = button.getBoundingClientRect();

  // FIRST CLICK: move button to body (portal)
  if (!pos) {
    pos = {
      x: rect.left,
      y: rect.top,
      w: rect.width,
      h: rect.height
    };

    // 👇 critical fix
    document.body.appendChild(button);

    button.style.position = "fixed";
    button.style.left = `${pos.x}px`;
    button.style.top = `${pos.y}px`;
    button.style.zIndex = "9999";

    return;
  }

  const maxX = vw - pos.w - padding;
  const maxY = vh - pos.h - padding;

  pos.x = clamp(
    pos.x + (Math.random() - 0.5) * range,
    padding,
    maxX
  );

  pos.y = clamp(
    pos.y + (Math.random() - 0.5) * range,
    padding,
    maxY
  );

  button.style.left = `${pos.x}px`;
  button.style.top = `${pos.y}px`;
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}