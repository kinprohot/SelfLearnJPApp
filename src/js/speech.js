/* ==========================================================================
   NIHONGO WRITE - SPEECH SYNTHESIS ENGINE (TTS)
   ========================================================================== */

export function speakCharacter(character) {
  if ('speechSynthesis' in window) {
    // Stop ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(character);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85; // slower for clear educational phonetics
    
    // Attempt to match native Japanese voice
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
