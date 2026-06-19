/* ==========================================================================
   NIHONGO WRITE - FALLING SAKURA BACKGROUND ENGINE
   ========================================================================== */

export function initSakura() {
  const container = document.getElementById("sakura-container");
  if (!container) return;
  
  const petalCount = 15;
  for (let i = 0; i < petalCount; i++) {
    createPetal(container);
  }
}

function createPetal(container) {
  const petal = document.createElement("div");
  petal.classList.add("sakura-petal");
  
  const size = Math.random() * 8 + 6; // random sizing 6px - 14px
  petal.style.width = `${size}px`;
  petal.style.height = `${size * 1.2}px`;
  petal.style.left = `${Math.random() * 100}vw`;
  
  const duration = Math.random() * 10 + 8; // speed: 8s to 18s
  const delay = Math.random() * -15; // start offset so they fall instantly on load
  petal.style.animationDuration = `${duration}s, ${duration * 0.4}s`;
  petal.style.animationDelay = `${delay}s, ${Math.random() * -5}s`;
  
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;
  
  container.appendChild(petal);
  
  // Recycle petals loop
  petal.addEventListener("animationiteration", () => {
    petal.style.left = `${Math.random() * 100}vw`;
  });
}
