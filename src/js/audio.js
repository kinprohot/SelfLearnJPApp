/* ==========================================================================
   NIHONGO WRITE - SYNTH AUDIO SYSTEM (WEB AUDIO API)
   ========================================================================== */

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

export function playSound(type) {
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
      // High-pitched educational chime
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === "success_all") {
      // Pentatonic celebration arpeggio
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
      // Low buzzer
      osc.type = "triangle";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.25);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {
    console.error("Audio synthesis error:", e);
  }
}
