/* ==========================================================================
   NIHONGO WRITE - FREE WRITING ACCURACY EVALUATION ENGINE
   ========================================================================== */

import { state } from './state.js';
import { CHARACTER_DATA } from './data.js';
import { samplePathPoints, getDistance } from './tracer.js';

export function evaluateDrawing(successCallback) {
  if (state.canvasStrokesHistory.length === 0) {
    alert("Vui lòng vẽ ký tự trước khi kiểm tra!");
    return;
  }
  
  const char = CHARACTER_DATA[state.currentCategory][state.selectedCharIndex];
  
  let totalDistanceSum = 0;
  let totalPointsCount = 0;
  
  // 1. Compile all reference points along the template strokes
  let templatePoints = [];
  char.strokes.forEach(stroke => {
    templatePoints.push(...samplePathPoints(stroke.path, 30));
  });
  
  // 2. Compile all drawn points in user strokes history
  let userPoints = [];
  state.canvasStrokesHistory.forEach(stroke => {
    userPoints.push(...stroke);
  });
  
  if (userPoints.length === 0) {
    successCallback(0);
    return;
  }
  
  // 3. Compare each user point to the closest template point to calculate average distance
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
  
  // 4. Translate average distance into a percentage score
  let score = Math.max(0, Math.min(100, Math.round(100 - (avgDistance * 6.25))));
  
  // 5. Apply penalty for wrong stroke counts
  const strokeCountDiff = Math.abs(char.strokes.length - state.canvasStrokesHistory.length);
  if (strokeCountDiff > 0) {
    score = Math.max(10, score - (strokeCountDiff * 15));
  }
  
  successCallback(score);
}
