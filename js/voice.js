/* ============================================================
   FARMCONNECT AI — VOICE.JS
   Voice input simulation (Web Speech API where available)
   ============================================================ */

const VoiceInput = {
  recognition: null,
  active: false,

  start() {
    document.getElementById('voice-modal').classList.remove('hidden');
    document.getElementById('voice-result').textContent = '';

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.lang = Lang.current === 'hi' ? 'hi-IN' : 'en-IN';
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 3;

      this.recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        document.getElementById('voice-result').textContent = transcript;
        if (e.results[0].isFinal) {
          this._applyResult(transcript);
        }
      };

      this.recognition.onerror = () => this._simulateFallback();
      this.recognition.onend   = () => {
        if (this.active) this.stop();
      };

      this.recognition.start();
      this.active = true;
    } else {
      // Simulate for demo
      this._simulateFallback();
    }
  },

  _simulateFallback() {
    const crops = ['Wheat', 'Rice', 'Tomato', 'Onion', 'Potato', 'Corn', 'Mango', 'Soybean'];
    const chosen = crops[Math.floor(Math.random() * crops.length)];
    let dots = 0;
    const resultEl = document.getElementById('voice-result');
    const interval = setInterval(() => {
      dots++;
      resultEl.textContent = '• '.repeat(dots % 4 + 1);
      if (dots > 8) {
        clearInterval(interval);
        resultEl.textContent = `"${chosen}"`;
        setTimeout(() => this._applyResult(chosen), 600);
      }
    }, 250);
  },

  _applyResult(text) {
    const select = document.getElementById('add-crop-name');
    if (select) {
      const options = Array.from(select.options);
      const match = options.find(o =>
        o.value.toLowerCase().includes(text.toLowerCase()) ||
        text.toLowerCase().includes(o.value.toLowerCase())
      );
      if (match) {
        select.value = match.value;
        showToast(`🎤 Detected: ${match.value}`);
      } else {
        showToast(`🎤 Heard: "${text}" — please select manually`);
      }
    }
    setTimeout(() => this.stop(), 800);
  },

  stop() {
    this.active = false;
    if (this.recognition) {
      try { this.recognition.stop(); } catch {}
      this.recognition = null;
    }
    document.getElementById('voice-modal').classList.add('hidden');
  }
};
