// Simple retro sound engine using the Web Audio API
class SoundManager {
  private ctx: AudioContext | null = null;
  private heartbeatInterval: any = null;
  private isMuted: boolean = false;
  private heartbeatActive: boolean = false;

  constructor() {
    // Lazy loaded on user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    // Resume context if suspended (browser autoplay security)
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(m: boolean) {
    this.isMuted = m;
    if (m) {
      this.stopHeartbeat();
    }
  }

  getMuted() {
    return this.isMuted;
  }

  // Play a simple coin/chime sound (for positive responses)
  playChime() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    
    // First high note
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.setValueAtTime(659.25, now + 0.1); // E5
    osc1.frequency.setValueAtTime(783.99, now + 0.2); // G5
    osc1.frequency.setValueAtTime(1046.50, now + 0.3); // C6
    
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    
    osc1.start(now);
    osc1.stop(now + 0.6);
  }

  // Play a negative/buzz sound (for failed responses)
  playBuzzer() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(120, now);
    osc2.frequency.setValueAtTime(123, now); // Slightly detuned for buzz

    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.linearRampToValueAtTime(0.001, now + 0.4);

    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  }

  // Play knife throw swoosh
  playThrow() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  // Play hit / pain sound
  playHit() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    
    // Low rumble oscillator
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.linearRampToValueAtTime(40, now + 0.35);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    // High snap noise
    const noiseOsc = this.ctx.createOscillator();
    const noiseGain = this.ctx.createGain();
    noiseOsc.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noiseOsc.type = 'sine';
    noiseOsc.frequency.setValueAtTime(300, now);
    noiseOsc.frequency.linearRampToValueAtTime(1200, now + 0.08);

    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.start(now);
    osc.stop(now + 0.4);
    noiseOsc.start(now);
    noiseOsc.stop(now + 0.08);
  }

  // Play menu click
  playClick() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(1000, now + 0.04);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  // Play game over music chord
  playGameOverEnd() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [110, 138, 165, 196]; // A minor-ish vibe (pitch Hz)
    
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.05);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08, now + i * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      
      osc.start(now);
      osc.stop(now + 1.5);
    });
  }

  // Play success music chord
  playClearMusic() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    
    // Joyful major arpeggio
    const chord = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C major
    chord.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
      
      osc.start(now);
      osc.stop(now + 2.0);
    });
  }

  // Heartbeat loop - frequency accelerates with difficulty/madness
  startHeartbeat(madness: number = 1) {
    this.initContext();
    if (this.isMuted || !this.ctx) return;
    
    if (this.heartbeatActive) {
      this.stopHeartbeat();
    }
    this.heartbeatActive = true;

    // Madness goes from 1 to 5.
    // Interval ranges from 1200ms (calm) down to 350ms (extremely frantic)
    const interval = Math.max(350, 1200 * Math.pow(0.75, madness - 1));

    const beat = () => {
      this.playSingleHeartbeat();
      this.heartbeatInterval = setTimeout(beat, interval);
    };

    beat();
  }

  private playSingleHeartbeat() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    // Heart is a double beat: THUMP-thump
    
    // First beat
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65, now);
    osc1.frequency.exponentialRampToValueAtTime(10, now + 0.12);
    
    gain1.gain.setValueAtTime(0.35, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    
    osc1.start(now);
    osc1.stop(now + 0.12);

    // Second beat (slightly delayed and softer)
    const delay = 0.15;
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(60, now + delay);
    osc2.frequency.exponentialRampToValueAtTime(10, now + delay + 0.1);
    
    gain2.gain.setValueAtTime(0.25, now + delay);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.1);
    
    osc2.start(now + delay);
    osc2.stop(now + delay + 0.1);
  }

  stopHeartbeat() {
    this.heartbeatActive = false;
    if (this.heartbeatInterval) {
      clearTimeout(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }
}

export const sound = new SoundManager();
