/* ==========================================================================
   NIHONGO WRITE - APPLICATION STATE
   ========================================================================== */

export const state = {
  currentCategory: "hiragana",
  selectedCharIndex: 0,
  writingMode: "trace", // 'trace' = guided tracing, 'free' = free writing
  isDrawing: false,
  canvasGridVisible: true,
  canvasGuideVisible: true,
  
  // Tracing Mode Variables
  activeStrokeIndex: 0,
  sampledTargetPoints: [], // sampled coordinates from active template stroke
  targetPointIndex: 0,     // index of target point user must draw to next
  currentStrokePath: [],   // coordinates drawn in the active stroke in progress
  canvasStrokesHistory: [], // previously drawn strokes in the current character
  
  // Progress
  userProgress: {},
  
  // DOM element references populated at runtime
  canvas: null,
  ctx: null,
  pencilCursor: null,
  activeGreenDot: null
};
