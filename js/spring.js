export function springIn(element, {
  stiffness = 0.12,
  damping = 0.75
} = {}) {
  // Respect reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.style.transform = "none";
    element.style.opacity = 1;
    return;
  }

  let y = 40;
  let scale = 0.9;
  let vy = 0;
  let vs = 0;

  function animate() {
    // Spring toward 0 offset and scale 1
    vy += (0 - y) * stiffness;
    vy *= damping;
    y += vy;

    vs += (1 - scale) * stiffness;
    vs *= damping;
    scale += vs;

    // Clamp tiny decimals (prevents iOS shimmer)
    const yClamped = Math.abs(y) < 0.01 ? 0 : y;
    const sClamped = Math.abs(scale - 1) < 0.001 ? 1 : scale;

    element.style.transform =
      `translate3d(0, ${yClamped}px, 0) scale(${sClamped})`;
    element.style.opacity = 1;

    if (Math.abs(vy) > 0.01 || Math.abs(vs) > 0.001) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}