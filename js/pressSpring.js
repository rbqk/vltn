export function pressSpring(el) {
  let scale = 1;
  let velocity = 0;
  const target = 0.92;

  function down() {
    velocity += (target - scale) * 0.2;
    velocity *= 0.7;
    scale += velocity;

    el.style.transform = `scale(${scale})`;

    if (Math.abs(scale - target) > 0.002) {
      requestAnimationFrame(down);
    }
  }

  function up() {
    velocity += (1 - scale) * 0.15;
    velocity *= 0.75;
    scale += velocity;

    el.style.transform = `scale(${scale})`;

    if (Math.abs(scale - 1) > 0.002) {
      requestAnimationFrame(up);
    }
  }

  el.addEventListener("touchstart", down, { passive: true });
  el.addEventListener("touchend", up);
}