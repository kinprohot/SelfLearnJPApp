/* ==========================================================================
   NIHONGO WRITE - CANVAS OPERATIONS & MOUSE COORDINATES
   ========================================================================== */

import { state } from './state.js';

export function initCanvas() {
  state.canvas = document.getElementById("writing-canvas");
  state.ctx = state.canvas.getContext("2d");
  state.pencilCursor = document.getElementById("pencil-cursor");
  resizeCanvas();
}

export function resizeCanvas() {
  if (!state.canvas) return;
  const wrapper = document.getElementById("canvas-wrapper");
  const size = wrapper.clientWidth;
  
  // Set display size
  state.canvas.style.width = `${size}px`;
  state.canvas.style.height = `${size}px`;
  
  // Account for High-DPI screens
  const dpr = window.devicePixelRatio || 1;
  state.canvas.width = size * dpr;
  state.canvas.height = size * dpr;
  
  state.ctx.scale(dpr, dpr);
  
  redrawCanvas();
}

export function getRelativeCoords(clientX, clientY) {
  const rect = state.canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  
  // Normalize coordinates between 0 and 100 on virtual grid
  const normalizedX = (x / rect.width) * 100;
  const normalizedY = (y / rect.height) * 100;
  
  return { pxX: x, pxY: y, normX: normalizedX, normY: normalizedY };
}

export function updatePencilPosition(clientX, clientY) {
  if (!state.pencilCursor) return;
  const wrapperRect = document.getElementById("canvas-wrapper").getBoundingClientRect();
  const x = clientX - wrapperRect.left;
  const y = clientY - wrapperRect.top;
  
  state.pencilCursor.style.left = `${x}px`;
  state.pencilCursor.style.top = `${y}px`;
}

export function relativeToPx(normX, normY, canvasSize) {
  return {
    x: (normX / 100) * canvasSize,
    y: (normY / 100) * canvasSize
  };
}

export function redrawCanvas() {
  if (!state.ctx) return;
  const rect = state.canvas.getBoundingClientRect();
  state.ctx.clearRect(0, 0, rect.width, rect.height);
  
  // Base canvas drawing configuration
  state.ctx.lineWidth = 12;
  state.ctx.lineCap = "round";
  state.ctx.lineJoin = "round";
  
  // Draw all completed strokes stored in history
  state.ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--text-primary').trim();
  state.canvasStrokesHistory.forEach(stroke => {
    if (stroke.length < 2) return;
    state.ctx.beginPath();
    const startPt = relativeToPx(stroke[0].x, stroke[0].y, rect.width);
    state.ctx.moveTo(startPt.x, startPt.y);
    
    for (let i = 1; i < stroke.length; i++) {
      const pt = relativeToPx(stroke[i].x, stroke[i].y, rect.width);
      state.ctx.lineTo(pt.x, pt.y);
    }
    state.ctx.stroke();
  });
  
  // Draw active stroke currently being drawn
  if (state.currentStrokePath.length > 1) {
    state.ctx.beginPath();
    state.ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--accent-pink').trim();
    const startPt = relativeToPx(state.currentStrokePath[0].x, state.currentStrokePath[0].y, rect.width);
    state.ctx.moveTo(startPt.x, startPt.y);
    
    for (let i = 1; i < state.currentStrokePath.length; i++) {
      const pt = relativeToPx(state.currentStrokePath[i].x, state.currentStrokePath[i].y, rect.width);
      state.ctx.lineTo(pt.x, pt.y);
    }
    state.ctx.stroke();
  }
}

export function clearCanvas() {
  state.canvasStrokesHistory = [];
  state.currentStrokePath = [];
  state.activeStrokeIndex = 0;
}
