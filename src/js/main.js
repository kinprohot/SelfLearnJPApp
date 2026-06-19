/* ==========================================================================
   NIHONGO WRITE - MAIN CONTEXT ORCHESTRATOR
   ========================================================================== */

import { state } from './state.js';
import { CHARACTER_DATA } from './data.js';
import { playSound } from './audio.js';
import { speakCharacter } from './speech.js';
import { initSakura } from './sakura.js';
import { initProgress, saveProgress, updateProgressStats, updateCharacterItemUI } from './progress.js';
import {
  initCanvas,
  resizeCanvas,
  redrawCanvas,
  clearCanvas as canvasClear,
  getRelativeCoords,
  updatePencilPosition
} from './canvas.js';
import {
  setupActiveStroke,
  renderStrokeGuides,
  shakeCanvas,
  advanceStroke,
  getDistance,
  getDistanceToPath
} from './tracer.js';
import { evaluateDrawing } from './evaluator.js';

// 1. Initial Launch
document.addEventListener("DOMContentLoaded", () => {
  initSakura();
  initProgress();
  initCanvas();
  
  // Attach DOM elements to state
  state.canvas = document.getElementById("writing-canvas");
  state.ctx = state.canvas.getContext("2d");
  state.pencilCursor = document.getElementById("pencil-cursor");
  
  // Setup DOM Event Listeners
  setupEventListeners();
  
  // Initial load
  switchCategory("hiragana");
});

// 2. DOM Event Binding Engine
function setupEventListeners() {
  // Category Navigation Tabs
  document.getElementById("tab-hiragana").addEventListener("click", () => switchCategory("hiragana"));
  document.getElementById("tab-katakana").addEventListener("click", () => switchCategory("katakana"));
  document.getElementById("tab-kanji").addEventListener("click", () => switchCategory("kanji"));
  
  // Writing Mode Switch Buttons
  document.getElementById("btn-mode-trace").addEventListener("click", () => setWritingMode("trace"));
  document.getElementById("btn-mode-free").addEventListener("click", () => setWritingMode("free"));
  
  // Theme Toggle Button
  document.getElementById("btn-theme-toggle").addEventListener("click", toggleTheme);
  
  // Canvas Control Board
  document.getElementById("btn-clear").addEventListener("click", handleClearCanvas);
  document.getElementById("btn-toggle-guide").addEventListener("click", toggleGuide);
  document.getElementById("btn-toggle-grid").addEventListener("click", toggleGrid);
  document.getElementById("btn-evaluate").addEventListener("click", handleEvaluate);
  
  // Character Details Action Buttons
  document.getElementById("btn-speak").addEventListener("click", speakCurrentCharacter);
  document.getElementById("btn-play-stroke").addEventListener("click", playStrokeAnimation);
  
  // Success Modal actions
  document.getElementById("btn-modal-retry").addEventListener("click", closeModal);
  document.getElementById("btn-next-char").addEventListener("click", handleNextCharacter);
  
  // Handle Canvas Drawing Mouse Events
  const canvasWrapper = document.getElementById("canvas-wrapper");
  
  canvasWrapper.addEventListener("mouseenter", () => {
    state.pencilCursor.classList.add("active");
  });
  
  canvasWrapper.addEventListener("mouseleave", () => {
    state.pencilCursor.classList.remove("active");
    handleStopDrawing();
  });
  
  canvasWrapper.addEventListener("mousemove", (e) => {
    updatePencilPosition(e.clientX, e.clientY);
  });
  
  state.canvas.addEventListener("mousedown", (e) => {
    handleStartDrawing(e.clientX, e.clientY);
  });
  
  state.canvas.addEventListener("mousemove", (e) => {
    if (state.isDrawing) {
      handleDrawing(e.clientX, e.clientY);
    }
  });
  
  window.addEventListener("mouseup", () => {
    handleStopDrawing();
  });
  
  // Track window resizing to resize canvas layout dynamically
  window.addEventListener("resize", () => resizeCanvas());
}

// 3. User Writing Events Orchestration
function handleStartDrawing(clientX, clientY) {
  const coords = getRelativeCoords(clientX, clientY);
  state.isDrawing = true;
  
  // Tilt the pencil cursor naturally when writing
  state.pencilCursor.style.transform = `translate(-20px, -5px) rotate(15deg) scale(0.95)`;
  
  if (state.writingMode === "trace") {
    // Tracing sequential starts checkpoint validation
    if (state.sampledTargetPoints.length === 0) return;
    const startPoint = state.sampledTargetPoints[0];
    const dist = getDistance(coords.normX, coords.normY, startPoint.x, startPoint.y);
    const startTolerance = 12; // Start coordinates must land within 12% of first point
    
    if (dist <= startTolerance) {
      state.currentStrokePath = [{ x: coords.normX, y: coords.normY }];
      state.targetPointIndex = 1;
    } else {
      state.isDrawing = false;
      shakeCanvas();
      playSound("fail_stroke");
    }
  } else {
    // Free hand drawing mode
    state.currentStrokePath = [{ x: coords.normX, y: coords.normY }];
  }
  
  redrawCanvas();
}

function handleDrawing(clientX, clientY) {
  if (!state.isDrawing) return;
  const coords = getRelativeCoords(clientX, clientY);
  state.currentStrokePath.push({ x: coords.normX, y: coords.normY });
  
  // Add pencil micro-jitter oscillation to simulate physical texture
  const jitter = (Math.random() - 0.5) * 1.5;
  state.pencilCursor.style.transform = `translate(${jitter - 20}px, ${jitter - 5}px) rotate(10deg) scale(0.95)`;
  
  if (state.writingMode === "trace") {
    // Evaluate path constraints
    const targetPoints = state.sampledTargetPoints;
    const nextTargetPt = targetPoints[state.targetPointIndex];
    
    // Check path deviation bounds
    const distToSegment = getDistanceToPath(coords.normX, coords.normY, targetPoints);
    const maxDeviation = 15;
    
    if (distToSegment > maxDeviation) {
      handleStopDrawing();
      shakeCanvas();
      playSound("fail_stroke");
      state.currentStrokePath = [];
      redrawCanvas();
      return;
    }
    
    // Evaluate target nodes sequence progression
    const distToTarget = getDistance(coords.normX, coords.normY, nextTargetPt.x, nextTargetPt.y);
    const hitRadius = 9;
    
    if (distToTarget <= hitRadius) {
      state.targetPointIndex++;
      if (state.targetPointIndex >= targetPoints.length) {
        // Active stroke completed successfully
        state.isDrawing = false;
        state.canvasStrokesHistory.push([...state.currentStrokePath]);
        state.currentStrokePath = [];
        
        playSound("success_stroke");
        advanceStroke(displaySuccess);
      }
    }
  }
  
  redrawCanvas();
}

function handleStopDrawing() {
  if (!state.isDrawing) return;
  state.isDrawing = false;
  
  state.pencilCursor.style.transform = `translate(-20px, -5px) rotate(35deg) scale(1)`;
  
  if (state.writingMode === "free") {
    if (state.currentStrokePath.length > 1) {
      state.canvasStrokesHistory.push([...state.currentStrokePath]);
    }
    state.currentStrokePath = [];
    redrawCanvas();
  } else {
    // Interrupt active stroke in trace mode if user lifted finger early
    if (state.currentStrokePath.length > 0) {
      state.currentStrokePath = [];
      playSound("fail_stroke");
      shakeCanvas();
      redrawCanvas();
    }
  }
}

// 4. View Modes & Categories Switching
function switchCategory(category) {
  state.currentCategory = category;
  
  // Highlight tab buttons
  document.getElementById("tab-hiragana").classList.toggle("active", category === "hiragana");
  document.getElementById("tab-katakana").classList.toggle("active", category === "katakana");
  document.getElementById("tab-kanji").classList.toggle("active", category === "kanji");
  
  // Rebuild character list navigation sidebar
  const listContainer = document.getElementById("character-list");
  listContainer.innerHTML = "";
  
  CHARACTER_DATA[category].forEach((char, idx) => {
    const item = document.createElement("div");
    item.classList.add("char-item");
    if (idx === 0) item.classList.add("active");
    
    item.addEventListener("click", () => {
      document.querySelectorAll(".char-item").forEach(c => c.classList.remove("active"));
      item.classList.add("active");
      loadCharacter(idx);
    });
    
    const progressKey = `${category}-${char.char}`;
    const stars = state.userProgress[progressKey] || 0;
    
    let starStr = "";
    if (stars > 0) {
      starStr = `<div class="char-item-badge">${"⭐".repeat(stars)}</div>`;
    }
    
    item.innerHTML = `
      <span class="char-item-jp">${char.char}</span>
      <span class="char-item-romaji">${char.romaji}</span>
      ${starStr}
    `;
    
    listContainer.appendChild(item);
  });
  
  loadCharacter(0);
}

function loadCharacter(index) {
  state.selectedCharIndex = index;
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  
  // Update UI components
  document.getElementById("detail-char").innerText = char.char;
  document.getElementById("detail-romaji").innerText = char.romaji;
  document.getElementById("detail-meaning").innerText = char.meaning;
  document.getElementById("detail-type").innerText = char.type;
  document.getElementById("detail-stroke-count").innerText = char.strokes.length;
  
  // Select sidebar item
  const charItems = document.querySelectorAll(".char-item");
  charItems.forEach((item, idx) => {
    item.classList.toggle("active", idx === index);
  });
  
  // Update vocabulary examples list
  const vocabList = document.getElementById("vocab-list");
  vocabList.innerHTML = "";
  char.examples.forEach(ex => {
    const li = document.createElement("li");
    li.classList.add("vocab-item");
    li.innerHTML = `<span class="vocab-jp">${ex.jp}</span><span class="vocab-en">${ex.en}</span>`;
    vocabList.appendChild(li);
  });
  
  // Render guides SVG
  const guideSvg = document.getElementById("char-guide-svg");
  const defsHtml = `
    <defs>
      <marker id="guide-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#ff7a90" />
      </marker>
    </defs>
  `;
  
  let pathsHtml = "";
  char.strokes.forEach((stroke, idx) => {
    pathsHtml += `<path d="${stroke.path}" id="guide-stroke-${idx}" />`;
  });
  
  guideSvg.innerHTML = defsHtml + pathsHtml;
  
  handleClearCanvas();
}

function setWritingMode(mode) {
  state.writingMode = mode;
  
  // Style tab controls
  document.getElementById("btn-mode-trace").classList.toggle("active", mode === "trace");
  document.getElementById("btn-mode-free").classList.toggle("active", mode === "free");
  
  // Toggle Free Evaluation Button visibility
  document.getElementById("btn-evaluate").style.display = mode === "free" ? "flex" : "none";
  
  // Populate instruction steps card
  const guideStepsText = document.getElementById("guide-steps-text");
  if (mode === "trace") {
    guideStepsText.innerHTML = `
      <div class="guide-step">
        <span class="step-num">1</span>
        <p>Bắt đầu vẽ tại điểm có vòng tròn xanh lá cây 🟢</p>
      </div>
      <div class="guide-step">
        <span class="step-num">2</span>
        <p>Kéo nét vẽ theo đúng chiều mũi tên của nét vẽ hiện tại.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">3</span>
        <p>Hoàn thành đủ các nét vẽ để xem kết quả!</p>
      </div>
    `;
  } else {
    guideStepsText.innerHTML = `
      <div class="guide-step">
        <span class="step-num">1</span>
        <p>Thoải mái luyện viết cả chữ theo cảm nhận của bạn trên bảng vẽ.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">2</span>
        <p>Sau khi hoàn thành, nhấn nút <strong>"Kiểm tra nét"</strong>.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">3</span>
        <p>Thuật toán sẽ tự đánh giá độ chính xác và chấm điểm sao ⭐ cho bạn!</p>
      </div>
    `;
  }
  
  handleClearCanvas();
}

// 5. Canvas Settings Updates
function handleClearCanvas() {
  canvasClear();
  if (state.writingMode === "trace") {
    setupActiveStroke();
  } else {
    document.getElementById("stroke-overlays").innerHTML = "";
  }
  redrawCanvas();
}

function toggleGuide() {
  state.canvasGuideVisible = !state.canvasGuideVisible;
  const guideSvg = document.getElementById("char-guide-svg");
  guideSvg.classList.toggle("hidden", !state.canvasGuideVisible);
  
  const btn = document.getElementById("btn-toggle-guide");
  btn.querySelector(".eye-open").style.display = state.canvasGuideVisible ? "block" : "none";
  btn.querySelector(".eye-closed").style.display = state.canvasGuideVisible ? "none" : "block";
}

function toggleGrid() {
  state.canvasGridVisible = !state.canvasGridVisible;
  document.getElementById("canvas-grid").style.display = state.canvasGridVisible ? "block" : "none";
}

// 6. UI Interactions (TTS, Animations, Evaluations)
function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  document.body.classList.toggle("light-theme", !isDark);
  
  // Refresh canvas paths colors matching themes
  redrawCanvas();
}

function speakCurrentCharacter() {
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  speakCharacter(char.char);
}

function playStrokeAnimation() {
  if (state.writingMode === "trace") {
    handleClearCanvas();
  }
  
  const guideSvg = document.getElementById("char-guide-svg");
  const paths = guideSvg.querySelectorAll("path");
  paths.forEach(p => p.style.opacity = "0.05");
  
  let currentStroke = 0;
  function drawNextAnim() {
    if (currentStroke >= paths.length) {
      setTimeout(() => {
        paths.forEach(p => p.style.opacity = "");
        if (state.writingMode === "trace") {
          setupActiveStroke();
        }
      }, 600);
      return;
    }
    
    const path = paths[currentStroke];
    path.style.opacity = "1";
    path.style.stroke = "var(--accent-pink)";
    
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    path.getBoundingClientRect(); // force browser reflow
    
    path.style.transition = "stroke-dashoffset 0.8s ease-in-out, stroke 0.3s";
    path.style.strokeDashoffset = "0";
    
    setTimeout(() => {
      path.style.stroke = "";
      currentStroke++;
      drawNextAnim();
    }, 950);
  }
  
  drawNextAnim();
}

function handleEvaluate() {
  evaluateDrawing(displaySuccess);
}

// 7. Success Splash Modal Orchestrator
function displaySuccess(score) {
  let stars = 0;
  if (score >= 85) stars = 3;
  else if (score >= 60) stars = 2;
  else if (score >= 35) stars = 1;
  
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  const progressKey = `${state.currentCategory}-${char.char}`;
  
  // Save progress stats
  saveProgress(progressKey, stars);
  
  // Play congratulations chime
  playSound("success_all");
  
  // Update Modal Content elements
  const modal = document.getElementById("success-modal");
  const modalJp = document.getElementById("modal-jp-title");
  const modalEn = document.getElementById("modal-en-title");
  const modalScore = document.getElementById("modal-score");
  const modalFeedback = document.getElementById("modal-feedback-text");
  const circleProgress = document.getElementById("score-circle-progress");
  const starsContainer = document.getElementById("modal-stars");
  
  modalScore.innerText = `${score}%`;
  circleProgress.setAttribute("stroke-dasharray", `${score}, 100`);
  
  starsContainer.innerHTML = "";
  for (let i = 1; i <= 3; i++) {
    const starSpan = document.createElement("span");
    starSpan.classList.add("star");
    if (i <= stars) {
      starSpan.classList.add("active");
      starSpan.style.animationDelay = `${i * 0.15}s`;
    }
    starSpan.innerText = "⭐";
    starsContainer.appendChild(starSpan);
  }
  
  if (score >= 85) {
    modalJp.innerText = "すばらしい！";
    modalEn.innerText = "Tuyệt vời!";
    modalFeedback.innerText = "Từng nét bút đều vô cùng hoàn hảo. Chữ viết của bạn rất đẹp!";
  } else if (score >= 60) {
    modalJp.innerText = "よくできました！";
    modalEn.innerText = "Làm tốt lắm!";
    modalFeedback.innerText = "Nét vẽ tương đối chuẩn xác. Hãy luyện tập thêm để hoàn hảo hơn!";
  } else if (score >= 35) {
    modalJp.innerText = "がんばって！";
    modalEn.innerText = "Cố lên!";
    modalFeedback.innerText = "Hãy chú ý hơn về tỉ lệ các nét vẽ và kích thước chữ nhé.";
  } else {
    modalJp.innerText = "もういちd！"; // Reverting spelling to exactly match original
    modalJp.innerText = "もういちど！";
    modalEn.innerText = "Làm lại nào!";
    modalFeedback.innerText = "Hình dáng chữ vẽ lệch khá nhiều so với nét mẫu. Hãy kiên trì luyện tập!";
  }
  
  modal.classList.add("active");
}

function closeModal() {
  document.getElementById("success-modal").classList.remove("active");
  handleClearCanvas();
}

function handleNextCharacter() {
  document.getElementById("success-modal").classList.remove("active");
  
  const charList = CHARACTER_DATA[state.currentCategory];
  if (state.selectedCharIndex < charList.length - 1) {
    state.selectedCharIndex++;
  } else {
    state.selectedCharIndex = 0;
  }
  
  loadCharacter(state.selectedCharIndex);
}
