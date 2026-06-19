/* ==========================================================================
   NIHONGO WRITE - CORE APPLICATION LOGIC
   ========================================================================== */

// 1. Character Dataset (Coordinates are mapped to a 100x100 virtual grid)
const CHARACTER_DATA = {
  hiragana: [
    {
      char: "あ",
      romaji: "a",
      meaning: "Phát âm giống chữ 'a' trong tiếng Việt (như trong 'ba')",
      type: "Hiragana",
      strokes: [
        {
          path: "M 25 35 Q 50 33 75 30",
          label: { x: 18, y: 35, text: "1", angle: -5 }
        },
        {
          path: "M 50 15 Q 48 50 45 80",
          label: { x: 50, y: 10, text: "2", angle: 90 }
        },
        {
          path: "M 42 45 C 10 70 30 90 52 85 C 75 80 82 52 52 52 C 32 52 30 68 38 72",
          label: { x: 34, y: 44, text: "3", angle: 135 }
        }
      ],
      examples: [
        { jp: "あさ (asa)", en: "Buổi sáng" },
        { jp: "あめ (ame)", en: "Cơn mưa / Kẹo" }
      ]
    },
    {
      char: "い",
      romaji: "i",
      meaning: "Phát âm giống chữ 'i' trong tiếng Việt (như trong 'đi')",
      type: "Hiragana",
      strokes: [
        {
          path: "M 30 25 C 22 55 28 80 38 75 C 42 73 44 63 38 55",
          label: { x: 20, y: 25, text: "1", angle: 100 }
        },
        {
          path: "M 70 30 C 72 45 70 62 64 68",
          label: { x: 80, y: 30, text: "2", angle: 110 }
        }
      ],
      examples: [
        { jp: "いぬ (inu)", en: "Con chó" },
        { jp: "いち (ichi)", en: "Số một" }
      ]
    },
    {
      char: "う",
      romaji: "u",
      meaning: "Phát âm lai giữa chữ 'u' và 'ư' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 40 20 Q 55 18 68 25",
          label: { x: 32, y: 20, text: "1", angle: 30 }
        },
        {
          path: "M 30 45 C 65 42 75 75 42 85",
          label: { x: 22, y: 45, text: "2", angle: 90 }
        }
      ],
      examples: [
        { jp: "うみ (umi)", en: "Biển" },
        { jp: "うた (uta)", en: "Bài hát" }
      ]
    },
    {
      char: "え",
      romaji: "e",
      meaning: "Phát âm giống chữ 'ê' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 40 18 Q 55 20 62 25",
          label: { x: 32, y: 18, text: "1", angle: 30 }
        },
        {
          path: "M 32 45 L 68 45 L 32 80 C 52 75 60 62 76 80",
          label: { x: 22, y: 45, text: "2", angle: 45 }
        }
      ],
      examples: [
        { jp: "えき (eki)", en: "Nhà ga" },
        { jp: "えんぴつ (enpitsu)", en: "Bút chì" }
      ]
    },
    {
      char: "お",
      romaji: "o",
      meaning: "Phát âm giống chữ 'ô' trong tiếng Việt",
      type: "Hiragana",
      strokes: [
        {
          path: "M 25 35 L 75 35",
          label: { x: 18, y: 35, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 62 C 50 82 28 82 28 62 C 28 45 55 42 75 65",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 72 25 Q 76 35 80 42",
          label: { x: 80, y: 20, text: "3", angle: 45 }
        }
      ],
      examples: [
        { jp: "お茶 (ocha)", en: "Trà xanh" },
        { jp: "おいしい (oishii)", en: "Ngon miệng" }
      ]
    }
  ],
  katakana: [
    {
      char: "ア",
      romaji: "a",
      meaning: "Phát âm 'a' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 25 30 L 75 30 L 60 55",
          label: { x: 16, y: 30, text: "1", angle: 0 }
        },
        {
          path: "M 48 48 C 42 65 30 80 18 85",
          label: { x: 56, y: 48, text: "2", angle: 120 }
        }
      ],
      examples: [
        { jp: "アメリカ (amerika)", en: "Nước Mỹ" },
        { jp: "アイス (aisu)", en: "Kem (Ice cream)" }
      ]
    },
    {
      char: "イ",
      romaji: "i",
      meaning: "Phát âm 'i' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 70 20 C 55 40 40 60 25 75",
          label: { x: 76, y: 18, text: "1", angle: 135 }
        },
        {
          path: "M 47 42 L 47 85",
          label: { x: 47, y: 35, text: "2", angle: 90 }
        }
      ],
      examples: [
        { jp: "イギリス (igirisu)", en: "Nước Anh" },
        { jp: "インク (inku)", en: "Mực viết" }
      ]
    },
    {
      char: "ウ",
      romaji: "u",
      meaning: "Phát âm 'u' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 50 15 L 50 30",
          label: { x: 50, y: 8, text: "1", angle: 90 }
        },
        {
          path: "M 25 38 L 35 38",
          label: { x: 18, y: 38, text: "2", angle: 90 }
        },
        {
          path: "M 25 38 L 75 38 L 60 85",
          label: { x: 20, y: 48, text: "3", angle: 0 }
        }
      ],
      examples: [
        { jp: "ウサギ (usagi)", en: "Con thỏ" },
        { jp: "ウイスキー (uisukii)", en: "Rượu Whisky" }
      ]
    },
    {
      char: "エ",
      romaji: "e",
      meaning: "Phát âm 'e' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 30 25 L 70 25",
          label: { x: 22, y: 25, text: "1", angle: 0 }
        },
        {
          path: "M 50 25 L 50 75",
          label: { x: 43, y: 45, text: "2", angle: 90 }
        },
        {
          path: "M 20 75 L 80 75",
          label: { x: 12, y: 75, text: "3", angle: 0 }
        }
      ],
      examples: [
        { jp: "エアコン (eakon)", en: "Máy điều hòa" },
        { jp: "エレベーター (erebeetaa)", en: "Thang máy" }
      ]
    },
    {
      char: "オ",
      romaji: "o",
      meaning: "Phát âm 'o' (bảng chữ cứng Katakana)",
      type: "Katakana",
      strokes: [
        {
          path: "M 20 35 L 80 35",
          label: { x: 12, y: 35, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 75 C 50 82 45 82 40 82",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 35 50 C 25 65 15 75 10 80",
          label: { x: 38, y: 44, text: "3", angle: 135 }
        }
      ],
      examples: [
        { jp: "オレンジ (orenji)", en: "Quả cam / Màu cam" },
        { jp: "オフィス (ofisu)", en: "Văn phòng" }
      ]
    }
  ],
  kanji: [
    {
      char: "寺",
      romaji: "tera / ji",
      meaning: "Ngôi chùa (Chữ Tự). Xuất hiện trong 'Otera' (Chùa) hoặc 'Jiin' (Tự viện)",
      type: "Kanji",
      strokes: [
        {
          path: "M 30 28 L 70 28",
          label: { x: 22, y: 28, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 40",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 20 40 L 80 40",
          label: { x: 12, y: 40, text: "3", angle: 0 }
        },
        {
          path: "M 25 55 L 75 55",
          label: { x: 17, y: 55, text: "4", angle: 0 }
        },
        {
          path: "M 52 40 L 52 80 C 52 88 47 88 40 85",
          label: { x: 60, y: 46, text: "5", angle: 90 }
        },
        {
          path: "M 33 67 C 35 69 38 72 40 75",
          label: { x: 26, y: 65, text: "6", angle: 45 }
        }
      ],
      examples: [
        { jp: "お寺 (otera)", en: "Ngôi chùa" },
        { jp: "東大寺 (toudaiji)", en: "Chùa Todai-ji (Nara)" }
      ]
    },
    {
      char: "川",
      romaji: "kawa / sen",
      meaning: "Con sông (Chữ Xuyên). Ví dụ: 'Kawa' (Sông) hoặc 'Kagawa' (Tỉnh Kagawa)",
      type: "Kanji",
      strokes: [
        {
          path: "M 30 20 C 30 45 28 65 20 80",
          label: { x: 30, y: 12, text: "1", angle: 110 }
        },
        {
          path: "M 50 25 L 50 75",
          label: { x: 50, y: 18, text: "2", angle: 90 }
        },
        {
          path: "M 70 20 L 70 85",
          label: { x: 70, y: 12, text: "3", angle: 90 }
        }
      ],
      examples: [
        { jp: "川 (kawa)", en: "Con sông" },
        { jp: "川上 (kawakami)", en: "Thượng nguồn sông" }
      ]
    },
    {
      char: "山",
      romaji: "yama / san",
      meaning: "Ngọn núi (Chữ Sơn). Ví dụ: 'Yama' (Núi) hoặc 'Fujisan' (Núi Phú Sĩ)",
      type: "Kanji",
      strokes: [
        {
          path: "M 50 15 L 50 85",
          label: { x: 50, y: 8, text: "1", angle: 90 }
        },
        {
          path: "M 25 45 L 25 80 L 75 80",
          label: { x: 17, y: 45, text: "2", angle: 90 }
        },
        {
          path: "M 75 45 L 75 80",
          label: { x: 83, y: 45, text: "3", angle: 90 }
        }
      ],
      examples: [
        { jp: "山 (yama)", en: "Ngọn núi" },
        { jp: "富士山 (fujisan)", en: "Núi Phú Sĩ" }
      ]
    },
    {
      char: "木",
      romaji: "ki / moku",
      meaning: "Cái cây (Chữ Mộc). Ví dụ: 'Ki' (Cây) hoặc 'Mokuyoubi' (Thứ Năm)",
      type: "Kanji",
      strokes: [
        {
          path: "M 20 38 L 80 38",
          label: { x: 12, y: 38, text: "1", angle: 0 }
        },
        {
          path: "M 50 15 L 50 85",
          label: { x: 50, y: 8, text: "2", angle: 90 }
        },
        {
          path: "M 50 38 C 45 52 30 70 15 80",
          label: { x: 42, y: 48, text: "3", angle: 135 }
        },
        {
          path: "M 50 38 C 55 52 70 70 85 80",
          label: { x: 58, y: 48, text: "4", angle: 45 }
        }
      ],
      examples: [
        { jp: "木 (ki)", en: "Cây cối" },
        { jp: "木曜日 (mokuyoubi)", en: "Thứ Năm" }
      ]
    }
  ]
};

// 2. Application State Variables
let currentCategory = "hiragana";
let selectedCharIndex = 0;
let writingMode = "trace"; // 'trace' or 'free'
let isDrawing = false;
let canvasGridVisible = true;
let canvasGuideVisible = true;

// Active Stroke tracing variables (for Tracing Mode)
let activeStrokeIndex = 0;
let sampledTargetPoints = []; // Target points of the active stroke (sampled along SVG path)
let targetPointIndex = 0; // Current index of targetPoint the user must reach next
let currentStrokePath = []; // Accumulated coordinates drawn by user for current stroke
let canvasStrokesHistory = []; // Already completed strokes to keep drawing them on redrawing

// UI elements
let canvas, ctx;
let pencilCursor;
let activeGreenDot = null;

// Progress Tracking (Stars and learned count in LocalStorage)
let userProgress = {}; // format: { 'hiragana-あ': 3, 'kanji-寺': 2 }

// Audio Context for sound synthesis
let audioCtx = null;

// 3. Document Initialization
document.addEventListener("DOMContentLoaded", () => {
  initSakura();
  initProgress();
  initCanvas();
  initAudio();
  
  // Load initial category & character
  switchCategory("hiragana", false);
  
  // Track window resizing to adapt canvas resolution
  window.addEventListener("resize", () => resizeCanvas());
  
  // Setup cursor elements pointer events
  const canvasWrapper = document.getElementById("canvas-wrapper");
  pencilCursor = document.getElementById("pencil-cursor");
  
  // Custom pencil tracking
  canvasWrapper.addEventListener("mouseenter", () => {
    pencilCursor.classList.add("active");
  });
  
  canvasWrapper.addEventListener("mouseleave", () => {
    pencilCursor.classList.remove("active");
    stopDrawing();
  });
  
  canvasWrapper.addEventListener("mousemove", (e) => {
    updatePencilPosition(e.clientX, e.clientY);
  });

  // Setup Touch Events support
  canvasWrapper.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      e.preventDefault();
      const touch = e.touches[0];
      updatePencilPosition(touch.clientX, touch.clientY);
      pencilCursor.classList.add("active");
      startDrawing(touch.clientX, touch.clientY);
    }
  });

  canvasWrapper.addEventListener("touchmove", (e) => {
    if (e.touches.length === 1) {
      e.preventDefault();
      const touch = e.touches[0];
      updatePencilPosition(touch.clientX, touch.clientY);
      draw(touch.clientX, touch.clientY);
    }
  });

  canvasWrapper.addEventListener("touchend", (e) => {
    e.preventDefault();
    pencilCursor.classList.remove("active");
    stopDrawing();
  });

  // Setup Mouse Drawing Events
  canvas.addEventListener("mousedown", (e) => {
    startDrawing(e.clientX, e.clientY);
  });

  canvas.addEventListener("mousemove", (e) => {
    if (isDrawing) {
      draw(e.clientX, e.clientY);
    }
  });

  window.addEventListener("mouseup", () => {
    stopDrawing();
  });
});

// 4. Sakura Petals Background Generator
function initSakura() {
  const container = document.getElementById("sakura-container");
  const petalCount = 15;
  
  for (let i = 0; i < petalCount; i++) {
    createPetal(container);
  }
}

function createPetal(container) {
  const petal = document.createElement("div");
  petal.classList.add("sakura-petal");
  
  const size = Math.random() * 8 + 6; // 6px to 14px
  petal.style.width = `${size}px`;
  petal.style.height = `${size * 1.2}px`;
  
  petal.style.left = `${Math.random() * 100}vw`;
  
  const duration = Math.random() * 10 + 8; // 8s to 18s
  const delay = Math.random() * -15; // start instantly at offset
  petal.style.animationDuration = `${duration}s, ${duration * 0.4}s`;
  petal.style.animationDelay = `${delay}s, ${Math.random() * -5}s`;
  
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;
  
  container.appendChild(petal);
  
  // Recycle petal when it goes off screen
  petal.addEventListener("animationiteration", () => {
    petal.style.left = `${Math.random() * 100}vw`;
  });
}

// 5. Canvas Operations
function initCanvas() {
  canvas = document.getElementById("writing-canvas");
  ctx = canvas.getContext("2d");
  resizeCanvas();
}

function resizeCanvas() {
  const wrapper = document.getElementById("canvas-wrapper");
  const size = wrapper.clientWidth;
  
  // Set display size
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  
  // Support high DPI screens (retina display)
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  
  // Scale ctx to match high resolution
  ctx.scale(dpr, dpr);
  
  // Redraw previous content since resize clears canvas
  redrawCanvas();
}

function getRelativeCoords(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  
  // Normalized percentage coordinate (0 to 100) inside grid bounding box
  const normalizedX = (x / rect.width) * 100;
  const normalizedY = (y / rect.height) * 100;
  
  return { pxX: x, pxY: y, normX: normalizedX, normY: normalizedY };
}

function updatePencilPosition(clientX, clientY) {
  const wrapperRect = document.getElementById("canvas-wrapper").getBoundingClientRect();
  const x = clientX - wrapperRect.left;
  const y = clientY - wrapperRect.top;
  
  pencilCursor.style.left = `${x}px`;
  pencilCursor.style.top = `${y}px`;
}

// Redraw everything written so far
function redrawCanvas() {
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  
  // Canvas configuration
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  
  // Draw completed strokes
  ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--text-primary').trim();
  
  canvasStrokesHistory.forEach(stroke => {
    if (stroke.length < 2) return;
    ctx.beginPath();
    // Translate relative points (0-100) back to actual canvas pixels
    const startPt = relativeToPx(stroke[0].x, stroke[0].y, rect.width);
    ctx.moveTo(startPt.x, startPt.y);
    
    for (let i = 1; i < stroke.length; i++) {
      const pt = relativeToPx(stroke[i].x, stroke[i].y, rect.width);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  });
  
  // Draw active stroke being drawn in progress
  if (currentStrokePath.length > 1) {
    ctx.beginPath();
    ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--accent-pink').trim();
    const startPt = relativeToPx(currentStrokePath[0].x, currentStrokePath[0].y, rect.width);
    ctx.moveTo(startPt.x, startPt.y);
    
    for (let i = 1; i < currentStrokePath.length; i++) {
      const pt = relativeToPx(currentStrokePath[i].x, currentStrokePath[i].y, rect.width);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }
}

function relativeToPx(normX, normY, canvasSize) {
  return {
    x: (normX / 100) * canvasSize,
    y: (normY / 100) * canvasSize
  };
}

// 6. Audio Context sound synthesis (No external asset loading)
function initAudio() {
  // Synthesized sound effects engine
  audioCtx = null;
}

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSound(type) {
  try {
    const ctxAud = getAudioContext();
    if (ctxAud.state === 'suspended') {
      ctxAud.resume();
    }
    
    const osc = ctxAud.createOscillator();
    const gain = ctxAud.createGain();
    osc.connect(gain);
    gain.connect(ctxAud.destination);
    
    const now = ctxAud.currentTime;
    
    if (type === "success_stroke") {
      // Clean high-pitched chime
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === "success_all") {
      // Arpeggio celebrating success
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const oscNote = ctxAud.createOscillator();
        const gainNote = ctxAud.createGain();
        oscNote.connect(gainNote);
        gainNote.connect(ctxAud.destination);
        
        oscNote.type = "triangle";
        oscNote.frequency.setValueAtTime(freq, now + idx * 0.08);
        
        gainNote.gain.setValueAtTime(0.12, now + idx * 0.08);
        gainNote.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.08 + 0.3);
        
        oscNote.start(now + idx * 0.08);
        oscNote.stop(now + idx * 0.08 + 0.3);
      });
    } else if (type === "fail_stroke") {
      // Soft low buzzer
      osc.type = "triangle";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.25);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {
    console.error("Audio playback error:", e);
  }
}

// 7. Core Tracing Mechanics
function startDrawing(clientX, clientY) {
  const coords = getRelativeCoords(clientX, clientY);
  isDrawing = true;
  
  // Custom Pencil Animation Tilt
  pencilCursor.style.transform = `translate(-20px, -5px) rotate(15deg) scale(0.95)`;
  
  currentStrokePath = [{ x: coords.normX, y: coords.normY }];
  redrawCanvas();
}

function draw(clientX, clientY) {
  if (!isDrawing) return;
  
  const coords = getRelativeCoords(clientX, clientY);
  currentStrokePath.push({ x: coords.normX, y: coords.normY });
  
  // Pencil writing vibration micro-jitter
  const jitter = (Math.random() - 0.5) * 1.5;
  pencilCursor.style.transform = `translate(${jitter - 20}px, ${jitter - 5}px) rotate(10deg) scale(0.95)`;
  
  redrawCanvas();
}

function stopDrawing() {
  if (!isDrawing) return;
  isDrawing = false;
  
  pencilCursor.style.transform = `translate(-20px, -5px) rotate(35deg) scale(1)`;
  
  if (currentStrokePath.length > 1) {
    canvasStrokesHistory.push([...currentStrokePath]);
  }
  currentStrokePath = [];
  redrawCanvas();
}

// Tracing Algorithm Helpers
function getDistance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

function getDistanceToPath(x, y, pathPoints) {
  // Find minimum distance from (x, y) to any point in the target path
  let minDist = Infinity;
  for (let i = 0; i < pathPoints.length; i++) {
    const dist = getDistance(x, y, pathPoints[i].x, pathPoints[i].y);
    if (dist < minDist) {
      minDist = dist;
    }
  }
  return minDist;
}

function shakeCanvas() {
  const canvasCard = document.querySelector(".canvas-card");
  canvasCard.classList.add("shake-element");
  
  // Highlight active stroke guides in red temporarily
  const overlays = document.getElementById("stroke-overlays");
  overlays.classList.add("wrong-stroke");
  
  setTimeout(() => {
    canvasCard.classList.remove("shake-element");
    overlays.classList.remove("wrong-stroke");
  }, 500);
}

// 8. Tracing Mode State Advancer
function advanceStroke() {
  activeStrokeIndex++;
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  if (activeStrokeIndex < char.strokes.length) {
    // Setup next stroke
    setupActiveStroke();
  } else {
    // Entire Character Drawn Successfully!
    displaySuccess(100);
  }
}

function setupActiveStroke() {
  if (writingMode !== "trace") return;
  
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  const stroke = char.strokes[activeStrokeIndex];
  
  // Sample path coordinates for sequential detection
  sampledTargetPoints = samplePathPoints(stroke.path, 20);
  targetPointIndex = 0;
  
  // Render Start Indicator Dot & Label
  renderStrokeGuides();
}

function samplePathPoints(pathData, numPoints = 20) {
  const svgNS = "http://www.w3.org/2000/svg";
  const pathEl = document.createElementNS(svgNS, "path");
  pathEl.setAttribute("d", pathData);
  
  // Wait, in order to get length, SVG element must be appended to document, or we can use standard approximate lengths
  // Or we can construct temporary SVG element and measure it!
  const measureSvg = document.getElementById("char-guide-svg");
  measureSvg.appendChild(pathEl);
  const length = pathEl.getTotalLength();
  
  const points = [];
  for (let i = 0; i <= numPoints; i++) {
    const distance = (i / numPoints) * length;
    const pt = pathEl.getPointAtLength(distance);
    points.push({ x: pt.x, y: pt.y });
  }
  
  measureSvg.removeChild(pathEl);
  return points;
}

// Render dynamic guides like active pulsing circle & numbers with directions
function renderStrokeGuides() {
  const overlays = document.getElementById("stroke-overlays");
  overlays.innerHTML = "";
  
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  char.strokes.forEach((stroke, idx) => {
    // Show all labels as clean references
    const label = stroke.label;
    const labelDiv = document.createElement("div");
    labelDiv.classList.add("stroke-label-guide");
    labelDiv.style.left = `${label.x}%`;
    labelDiv.style.top = `${label.y}%`;
    
    // Add appropriate rotation arrow matching direction angle
    let arrowClass = "arrow-right";
    const angle = label.angle;
    if (angle > 70 && angle < 110) arrowClass = "arrow-down";
    else if (angle >= 25 && angle <= 70) arrowClass = "arrow-down-right";
    else if (angle < 0 && angle > -70) arrowClass = "arrow-up-right";
    
    labelDiv.classList.add(arrowClass);
    labelDiv.innerHTML = `<span class="step-num">${label.text}</span>`;
    
    overlays.appendChild(labelDiv);
  });
}

// 9. Free Writing Evaluation Engine
function evaluateDrawing() {
  if (canvasStrokesHistory.length === 0) {
    alert("Vui lòng vẽ ký tự trước khi kiểm tra!");
    return;
  }
  
  // Custom offline Image Matching / Distance verification
  // Since we are running in the browser, we can render the template character to an off-screen canvas, 
  // and sample the user's drawing points to calculate average distance deviation from the nearest template stroke
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  // We'll calculate a score based on how close the user's drawn points are to the template paths
  let totalDistanceSum = 0;
  let totalPointsCount = 0;
  
  // Compile all sampled points from all strokes of the template character
  let templatePoints = [];
  char.strokes.forEach(stroke => {
    templatePoints.push(...samplePathPoints(stroke.path, 30));
  });
  
  // Compile all points drawn by the user
  let userPoints = [];
  canvasStrokesHistory.forEach(stroke => {
    userPoints.push(...stroke);
  });
  
  if (userPoints.length === 0) {
    displaySuccess(0);
    return;
  }
  
  // For each drawn point, find the distance to the closest template point
  userPoints.forEach(userPt => {
    let minD = Infinity;
    templatePoints.forEach(tempPt => {
      const d = getDistance(userPt.x, userPt.y, tempPt.x, tempPt.y);
      if (d < minD) minD = d;
    });
    totalDistanceSum += minD;
    totalPointsCount++;
  });
  
  const avgDistance = totalDistanceSum / totalPointsCount;
  
  // Convert average distance into a percentage score
  // Distance of 0 = 100%. Distance >= 16% of canvas size = 0%
  let score = Math.max(0, Math.min(100, Math.round(100 - (avgDistance * 6.25))));
  
  // Penalize if the user didn't draw enough strokes compared to the template character
  // E.g., temple has 6 strokes, user drew only 2.
  const strokeCountDiff = Math.abs(char.strokes.length - canvasStrokesHistory.length);
  if (strokeCountDiff > 0) {
    score = Math.max(10, score - (strokeCountDiff * 15));
  }
  
  displaySuccess(score);
}

// 10. Success modal presentation
function displaySuccess(score) {
  // Save progress & award stars
  let stars = 0;
  if (score >= 85) stars = 3;
  else if (score >= 60) stars = 2;
  else if (score >= 35) stars = 1;
  
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  const progressKey = `${currentCategory}-${char.char}`;
  
  // Update if stars are higher than previous record
  const prevStars = userProgress[progressKey] || 0;
  if (stars > prevStars) {
    userProgress[progressKey] = stars;
    localStorage.setItem("nihongo_write_progress", JSON.stringify(userProgress));
    updateProgressStats();
    updateCharacterItemUI(progressKey, stars);
  }
  
  // Play sound
  playSound("success_all");
  
  // Update Modal Content
  const modal = document.getElementById("success-modal");
  const modalJp = document.getElementById("modal-jp-title");
  const modalEn = document.getElementById("modal-en-title");
  const modalScore = document.getElementById("modal-score");
  const modalFeedback = document.getElementById("modal-feedback-text");
  const circleProgress = document.getElementById("score-circle-progress");
  const starsContainer = document.getElementById("modal-stars");
  
  modalScore.innerText = `${score}%`;
  
  // SVG progress circle animation: 100 circumference. stroke-dasharray = "score, 100"
  circleProgress.setAttribute("stroke-dasharray", `${score}, 100`);
  
  // Visual Star Rendering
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
  
  // Japanese Encouragement text based on score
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
    modalJp.innerText = "もういちど！";
    modalEn.innerText = "Làm lại nào!";
    modalFeedback.innerText = "Hình dáng chữ vẽ lệch khá nhiều so với nét mẫu. Hãy kiên trì luyện tập!";
  }
  
  modal.classList.add("active");
}

function closeModal() {
  document.getElementById("success-modal").classList.remove("active");
  clearCanvas();
}

function loadNextCharacter() {
  document.getElementById("success-modal").classList.remove("active");
  
  const charList = CHARACTER_DATA[currentCategory];
  if (selectedCharIndex < charList.length - 1) {
    selectedCharIndex++;
  } else {
    // Cycle back or switch category
    selectedCharIndex = 0;
  }
  
  loadCharacter(selectedCharIndex);
}

// 11. Navigation & State Switches
function switchCategory(category, shouldClear = true) {
  currentCategory = category;
  
  // Active state button UI
  document.getElementById("tab-hiragana").classList.toggle("active", category === "hiragana");
  document.getElementById("tab-katakana").classList.toggle("active", category === "katakana");
  document.getElementById("tab-kanji").classList.toggle("active", category === "kanji");
  
  // Populate Sidebar character list
  const listContainer = document.getElementById("character-list");
  listContainer.innerHTML = "";
  
  CHARACTER_DATA[category].forEach((char, idx) => {
    const item = document.createElement("div");
    item.classList.add("char-item");
    if (idx === 0) item.classList.add("active");
    
    item.onclick = () => {
      // Toggle active UI
      document.querySelectorAll(".char-item").forEach(c => c.classList.remove("active"));
      item.classList.add("active");
      selectedCharIndex = idx;
      loadCharacter(idx);
    };
    
    // Check progress stars
    const progressKey = `${category}-${char.char}`;
    const stars = userProgress[progressKey] || 0;
    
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
  
  selectedCharIndex = 0;
  loadCharacter(0);
}

function loadCharacter(index) {
  selectedCharIndex = index;
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  // Update UI texts
  document.getElementById("detail-char").innerText = char.char;
  document.getElementById("detail-romaji").innerText = char.romaji;
  document.getElementById("detail-meaning").innerText = char.meaning;
  document.getElementById("detail-type").innerText = char.type;
  document.getElementById("detail-stroke-count").innerText = char.strokes.length;
  
  // Highlight sidebar item
  const charItems = document.querySelectorAll(".char-item");
  charItems.forEach((item, idx) => {
    item.classList.toggle("active", idx === index);
  });
  
  // Update vocabulary list
  const vocabList = document.getElementById("vocab-list");
  vocabList.innerHTML = "";
  char.examples.forEach(ex => {
    const li = document.createElement("li");
    li.classList.add("vocab-item");
    li.innerHTML = `<span class="vocab-jp">${ex.jp}</span><span class="vocab-en">${ex.en}</span>`;
    vocabList.appendChild(li);
  });
  
  // Render SVG guide overlay
  const guideSvg = document.getElementById("char-guide-svg");
  
  // Keep defs structure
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
  
  // Reset drawing canvas history
  clearCanvas();
}

function clearCanvas() {
  canvasStrokesHistory = [];
  currentStrokePath = [];
  activeStrokeIndex = 0;
  
  if (writingMode === "trace") {
    renderStrokeGuides();
  } else {
    // Clear guide overlays in free mode
    document.getElementById("stroke-overlays").innerHTML = "";
  }
  
  redrawCanvas();
}

function setWritingMode(mode) {
  writingMode = mode;
  
  // Toggle buttons
  document.getElementById("btn-mode-trace").classList.toggle("active", mode === "trace");
  document.getElementById("btn-mode-free").classList.toggle("active", mode === "free");
  
  // Make evaluate button visible in both modes
  document.getElementById("btn-evaluate").style.display = "flex";
  
  // Show/Hide SVG templates and overlays based on mode
  const guideSvg = document.getElementById("char-guide-svg");
  const overlays = document.getElementById("stroke-overlays");
  
  if (mode === "trace") {
    guideSvg.classList.remove("hidden");
    overlays.style.display = "block";
  } else {
    guideSvg.classList.add("hidden");
    overlays.style.display = "none";
  }
  
  // Toggle guides in writing instruction card
  const guideStepsText = document.getElementById("guide-steps-text");
  if (mode === "trace") {
    guideStepsText.innerHTML = `
      <div class="guide-step">
        <span class="step-num">1</span>
        <p>Vẽ các nét chữ theo chỉ dẫn số thứ tự nét và chiều mũi tên làm gợi ý.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">2</span>
        <p>Thoải mái nhấc bút, vẽ nhiều nét hoặc vẽ không theo thứ tự cố định.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">3</span>
        <p>Khi hoàn thành, nhấn nút <strong>"Kiểm tra nét"</strong> ở dưới để xem kết quả!</p>
      </div>
    `;
  } else {
    guideStepsText.innerHTML = `
      <div class="guide-step">
        <span class="step-num">1</span>
        <p>Vẽ chữ từ trí nhớ của bạn trên bảng vẽ trống (không hiển thị nét mẫu).</p>
      </div>
      <div class="guide-step">
        <span class="step-num">2</span>
        <p>Đường kẻ ô đứt vẫn được hiển thị để giúp bạn căn tỷ lệ ký tự.</p>
      </div>
      <div class="guide-step">
        <span class="step-num">3</span>
        <p>Sau khi vẽ xong, nhấn nút <strong>"Kiểm tra nét"</strong> để đánh giá độ chính xác.</p>
      </div>
    `;
  }
  
  clearCanvas();
}

// 12. Guide & Grid Visibility togglers
function toggleGuide() {
  canvasGuideVisible = !canvasGuideVisible;
  const guideSvg = document.getElementById("char-guide-svg");
  guideSvg.classList.toggle("hidden", !canvasGuideVisible);
  
  // Toggle buttons eye icons
  const btn = document.getElementById("btn-toggle-guide");
  btn.querySelector(".eye-open").style.display = canvasGuideVisible ? "block" : "none";
  btn.querySelector(".eye-closed").style.display = canvasGuideVisible ? "none" : "block";
}

function toggleGrid() {
  canvasGridVisible = !canvasGridVisible;
  document.getElementById("canvas-grid").style.display = canvasGridVisible ? "block" : "none";
}

// 13. TTS Audio Engine (Speaking Japanese characters)
function speakCurrent() {
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speeches
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(char.char);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85; // slightly slower for educational clarity
    
    // Find Japanese voice
    const voices = window.speechSynthesis.getVoices();
    const jaVoice = voices.find(v => v.lang.includes("ja-JP") || v.lang.includes("JP"));
    if (jaVoice) {
      utterance.voice = jaVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  } else {
    alert("Speech Synthesis (Phát âm giọng nói) không được hỗ trợ bởi trình duyệt của bạn.");
  }
}

// 14. Stroke-by-stroke Animation Player
function playStrokeAnimation() {
  // Animate drawing guide strokes sequentially
  if (writingMode === "trace") {
    clearCanvas();
  }
  
  const char = CHARACTER_DATA[currentCategory][selectedCharIndex];
  
  // Set all strokes opacity to normal but overlay animation paths
  const guideSvg = document.getElementById("char-guide-svg");
  const paths = guideSvg.querySelectorAll("path");
  
  // Set all paths invisible to start
  paths.forEach(p => p.style.opacity = "0.05");
  
  let currentStroke = 0;
  
  function drawNextAnim() {
    if (currentStroke >= paths.length) {
      // Done, restore guides opacity
      setTimeout(() => {
        paths.forEach(p => p.style.opacity = "");
        if (writingMode === "trace") {
          setupActiveStroke();
        }
      }, 600);
      return;
    }
    
    const path = paths[currentStroke];
    path.style.opacity = "1";
    path.style.stroke = "var(--accent-pink)";
    
    // SVG stroke dash offset trick for drawing effect
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    
    // Trigger layout reflow
    path.getBoundingClientRect();
    
    path.style.transition = "stroke-dashoffset 0.8s ease-in-out, stroke 0.3s";
    path.style.strokeDashoffset = "0";
    
    setTimeout(() => {
      // Revert back color
      path.style.stroke = "";
      currentStroke++;
      drawNextAnim();
    }, 950);
  }
  
  drawNextAnim();
}

// 15. Progress Saving (LocalStorage)
function initProgress() {
  const saved = localStorage.getItem("nihongo_write_progress");
  if (saved) {
    try {
      userProgress = JSON.parse(saved);
    } catch(e) {
      userProgress = {};
    }
  } else {
    userProgress = {};
  }
  
  updateProgressStats();
}

function updateProgressStats() {
  // Calculate stats
  let totalCount = 0;
  Object.keys(CHARACTER_DATA).forEach(cat => {
    totalCount += CHARACTER_DATA[cat].length;
  });
  
  let learnedCount = 0;
  let starSum = 0;
  
  Object.keys(userProgress).forEach(key => {
    const stars = userProgress[key];
    if (stars > 0) {
      learnedCount++;
      starSum += stars;
    }
  });
  
  // Render
  document.getElementById("stats-learned").innerText = `${learnedCount}/${totalCount}`;
  document.getElementById("stats-stars").innerText = `⭐ ${starSum}`;
}

function updateCharacterItemUI(progressKey, stars) {
  // Finds the sidebar element corresponding to character and updates stars
  const parts = progressKey.split('-');
  if (parts.length < 2) return;
  const category = parts[0];
  const charVal = parts[1];
  
  if (category !== currentCategory) return;
  
  // Find character item index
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
