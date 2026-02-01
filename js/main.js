import { springIn } from "./spring.js";
import { tap } from "./haptics.js";
import { pressSpring } from "./pressSpring.js";
import { launchConfetti } from "./confetti.js";
import { evade } from "./animations.js";

// DOM
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");
const canvas = document.getElementById("confetti");
const popSound = document.getElementById("popSound");
const heart = document.querySelector(".heart");

// ---- Init ----

// springy entrance
springIn(card);

if (heart) {
  requestAnimationFrame(() => {
    heart.classList.add("visible");
  });
}
setTimeout(() => heart.classList.add("pulse"), 600);

// button press micro-interactions
pressSpring(yesBtn);
pressSpring(noBtn);

// ---- Interactions ----
function getCenter(el) {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

// 😈 No button evades on tap
noBtn.addEventListener("click", () => {
  tap();
  evade(noBtn);
});

// 💖 Yes button celebration
yesBtn.addEventListener("click", () => {
  tap();

//   popSound.currentTime = 0;
//   popSound.play().catch(() => {});

  if (heart) {
    // 💓 quick pulse before explosion
    heart.classList.add("pulse");
    setTimeout(() => heart.classList.remove("pulse"), 300);
  }

  const origin = heart
    ? getCenter(heart)
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  launchConfetti(canvas, origin, "assets/heart.png");

  card.innerHTML = `
    <h1>YAY 💘</h1>
    <p>Can’t wait to spend Valentine’s with you 😌</p>
  `;
});