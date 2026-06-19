/* ==========================================================================
   NIHONGO WRITE - TRACING CORE ENGINE (GUIDED MODE)
   ========================================================================== */

import { state } from './state.js';
import { CHARACTER_DATA } from './data.js';

export function setupActiveStroke() {
  if (state.writingMode !== "trace") return;
  
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  const stroke = char.strokes[state.activeStrokeIndex];
  
  // Sample path coordinates for sequential detection
  state.sampledTargetPoints = samplePathPoints(stroke.path, 20);
  state.targetPointIndex = 0;
  
  // Render Start Indicator Dot & Label
  renderStrokeGuides();
}

export function samplePathPoints(pathData, numPoints = 20) {
  const svgNS = "http://www.w3.org/2000/svg";
  const pathEl = document.createElementNS(svgNS, "path");
  pathEl.setAttribute("d", pathData);
  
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

export function renderStrokeGuides() {
  const overlays = document.getElementById("stroke-overlays");
  if (!overlays) return;
  overlays.innerHTML = "";
  
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  
  char.strokes.forEach((stroke, idx) => {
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
    
    if (idx === state.activeStrokeIndex) {
      labelDiv.classList.add("active");
    } else if (idx < state.activeStrokeIndex) {
      labelDiv.style.opacity = "0.3";
    }
    
    overlays.appendChild(labelDiv);
  });
  
  // Render pulsing start node circle for active stroke
  if (state.sampledTargetPoints.length > 0) {
    const startPoint = state.sampledTargetPoints[0];
    const startDot = document.createElement("div");
    startDot.classList.add("stroke-start-node");
    startDot.style.left = `${startPoint.x}%`;
    startDot.style.top = `${startPoint.y}%`;
    startDot.innerText = state.activeStrokeIndex + 1;
    overlays.appendChild(startDot);
    state.activeGreenDot = startDot;
  }
}

export function shakeCanvas() {
  const canvasCard = document.querySelector(".canvas-card");
  if (canvasCard) {
    canvasCard.classList.add("shake-element");
    const overlays = document.getElementById("stroke-overlays");
    if (overlays) overlays.classList.add("wrong-stroke");
    
    setTimeout(() => {
      canvasCard.classList.remove("shake-element");
      if (overlays) overlays.classList.remove("wrong-stroke");
    }, 500);
  }
}

export function advanceStroke(successCallback) {
  state.activeStrokeIndex++;
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  
  if (state.activeStrokeIndex < char.strokes.length) {
    setupActiveStroke();
  } else {
    // Character fully completed!
    successCallback(100);
  }
}

export function getDistance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

export function getDistanceToPath(x, y, pathPoints) {
  let minDist = Infinity;
  for (let i = 0; i < pathPoints.length; i++) {
    const dist = getDistance(x, y, pathPoints[i].x, pathPoints[i].y);
    if (dist < minDist) {
      minDist = dist;
    }
  }
  return minDist;
}
