/* ==========================================================================
   NIHONGO WRITE - STUDENT PROGRESS STORAGE
   ========================================================================== */

import { state } from './state.js';
import { CHARACTER_DATA } from './data.js';

export function initProgress() {
  const saved = localStorage.getItem("nihongo_write_progress");
  if (saved) {
    try {
      state.userProgress = JSON.parse(saved);
    } catch(e) {
      state.userProgress = {};
    }
  } else {
    state.userProgress = {};
  }
  updateProgressStats();
}

export function saveProgress(progressKey, stars) {
  const prevStars = state.userProgress[progressKey] || 0;
  if (stars > prevStars) {
    state.userProgress[progressKey] = stars;
    localStorage.setItem("nihongo_write_progress", JSON.stringify(state.userProgress));
    updateProgressStats();
    updateCharacterItemUI(progressKey, stars);
  }
}

export function updateProgressStats() {
  let totalCount = 0;
  Object.keys(CHARACTER_DATA).forEach(cat => {
    totalCount += CHARACTER_DATA[cat].length;
  });
  
  let learnedCount = 0;
  let starSum = 0;
  
  Object.keys(state.userProgress).forEach(key => {
    const stars = state.userProgress[key];
    if (stars > 0) {
      learnedCount++;
      starSum += stars;
    }
  });
  
  // Update UI stats elements
  const learnedEl = document.getElementById("stats-learned");
  const starsEl = document.getElementById("stats-stars");
  if (learnedEl) learnedEl.innerText = `${learnedCount}/${totalCount}`;
  if (starsEl) starsEl.innerText = `⭐ ${starSum}`;
}

export function updateCharacterItemUI(progressKey, stars) {
  const parts = progressKey.split('-');
  if (parts.length < 2) return;
  const category = parts[0];
  const charVal = parts[1];
  
  if (category !== state.currentCategory) return;
  
  const index = CHARACTER_DATA[category].findIndex(c => c.char === charVal);
  if (index === -1) return;
  
  const charItems = document.querySelectorAll(".char-item");
  if (charItems[index]) {
    let badge = charItems[index].querySelector(".char-item-badge");
    if (!badge) {
      badge = document.createElement("div");
      badge.classList.add("char-item-badge");
      charItems[index].appendChild(badge);
    }
    badge.innerText = "⭐".repeat(stars);
  }
}
