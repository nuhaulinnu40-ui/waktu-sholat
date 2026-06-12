/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;
let chimeInterval: any = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays a gorgeous, meditative masjid bell/chime using synthesized sine waves.
 * This does not rely on any external assets and works 100% offline.
 */
export function playPrayerChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Harmonic frequencies for a rich, resonant chime
    const baseFreq = 261.63; // C4
    const harmonics = [1, 1.5, 2, 2.5, 3]; // Beautiful major/fifth overtones

    harmonics.forEach((h, index) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.value = baseFreq * h;

      // Desynchronize start slightly for extra richness
      const onset = now + index * 0.02;

      // Envelope: Instant attack, slow exponential decay
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.15 / harmonics.length, onset);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(onset);
      osc.stop(now + 4.5);
    });
  } catch (error) {
    console.warn("AudioContext failed to start or play sound:", error);
  }
}

/**
 * Synthesizes the custom "he Mbahh solat Mbah" speech phrase.
 * Integrates natural Indonesian pronunciation with reliable fallback support.
 */
export function playMbahSpeech() {
  try {
    // Play a delightful background chime first
    playPrayerChime();

    // Trigger Indonesian Text-To-Speech
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // immediately stop any active chatter

      const text = "He Mbah! Sholat, Mbah!";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 1.0;
      utterance.pitch = 0.9; // warmer, slightly deeper custom resonant pitch for senior "Mbah" respect

      // Asynchronously load and assign the Indonesian speech engine if present
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.toLowerCase().includes("id"));
      if (idVoice) {
        utterance.voice = idVoice;
      }

      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    console.warn("Speech synthesis trigger failed:", err);
  }
}

/**
 * Synthesizes President Jokowi style "Saya akan lawan" speech reminder.
 */
export function playJokowiSpeech() {
  try {
    // Play the serene masjid chime first for extra polish
    playPrayerChime();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // immediately cut off any overlapping chatter

      const text = "Saya akan lawan!";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 0.8; // Deliberate, calm, and slow pacing characteristic of Jokowi
      utterance.pitch = 0.95; // Authoritative yet gentle pitch

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.toLowerCase().includes("id"));
      if (idVoice) {
        utterance.voice = idVoice;
      }

      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    console.warn("Jokowi speech trigger failed:", err);
  }
}

/**
 * Synthesizes a beautiful spiritual Tarhim & Sholawat reminder.
 * Plays high-fidelity real online MP3 stream with automatic SpeechSynthesis backup.
 */
let activeAudio: HTMLAudioElement | null = null;

export function stopAllPlayback() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch (e) {
      console.warn("Error stopping active audio:", e);
    }
    activeAudio = null;
  }
}

export function playTarhimSpeech() {
  stopAllPlayback();
  try {
    playPrayerChime();

    // High quality Sholawat Tarhim MP3 stream options
    const urls = [
      "https://archive.org/download/SholawatTarhim/SholawatTarhim.mp3",
      "https://archive.org/download/sholawat-tarhim_202110/Sholawat%20Tarhim.mp3"
    ];

    let currentAttempt = 0;

    const playWithFallback = () => {
      if (currentAttempt >= urls.length) {
        console.warn("All Tarhim MP3 streams failed, playing TTS fallback");
        playTarhimSpeechFallback();
        return;
      }

      const audio = new Audio(urls[currentAttempt]);
      activeAudio = audio;
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn(`Tarhim MP3 attempt ${currentAttempt} failed:`, error);
          currentAttempt++;
          playWithFallback();
        });
      }
    };

    playWithFallback();
  } catch (err) {
    console.warn("Tarhim speech MP3 initial fail:", err);
    playTarhimSpeechFallback();
  }
}

function playTarhimSpeechFallback() {
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const text = "Shollu 'alaa khoiril anaam. Ash-shalaatu was-salaamu 'alaik, yaa Rasuulallaah. Tarhim imsaak telah berkumandang, mari bersiap puasa.";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 0.85; // highly spiritual, serene and slow tempo
      utterance.pitch = 1.0;
      
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.toLowerCase().includes("id"));
      if (idVoice) utterance.voice = idVoice;
      
      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    console.warn("Tarhim speech fallback failed:", err);
  }
}

/**
 * Synthesizes or streams a beautiful Adzan (Call to Prayer) notification announcement.
 */
export function playAdzanSpeech(prayerName: string = "Sholat") {
  stopAllPlayback();
  try {
    playPrayerChime();

    // High quality Adzan MP3 stream options
    const urls = [
      "https://www.islamcan.com/audio/adhan/layan.mp3",
      "https://www.islamcan.com/audio/adhan/makkah.mp3",
      "https://www.islamcan.com/audio/adhan/madina.mp3"
    ];

    let currentAttempt = 0;

    const playWithFallback = () => {
      if (currentAttempt >= urls.length) {
        console.warn("All Adzan MP3 streams failed, playing TTS fallback");
        playAdzanSpeechFallback(prayerName);
        return;
      }

      const audio = new Audio(urls[currentAttempt]);
      activeAudio = audio;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn(`Adzan MP3 attempt ${currentAttempt} failed:`, error);
          currentAttempt++;
          playWithFallback();
        });
      }
    };

    playWithFallback();
  } catch (err) {
    console.warn("Adzan speech MP3 initial fail:", err);
    playAdzanSpeechFallback(prayerName);
  }
}

function playAdzanSpeechFallback(prayerName: string) {
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const text = `Allaahu Akbar, Allaahu Akbar. Asyhadu allaa ilaaha illallaah. Wayahe sholat ${prayerName} wis teko kang, mari bergegas ke masjid!`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.toLowerCase().includes("id"));
      if (idVoice) utterance.voice = idVoice;
      
      window.speechSynthesis.speak(utterance);
    }
  } catch (err) {
    console.warn("Adzan speech fallback failed:", err);
  }
}

/**
 * Continuous alarm that plays the custom Indonesia phrase repeating sequence.
 */
export function startAlarmLoop() {
  stopAlarmLoop(); // Ensure clean start
  playMbahSpeech();
  chimeInterval = setInterval(() => {
    playMbahSpeech();
  }, 4000); // repeats every 4 seconds
}

/**
 * Continuous alarm that plays President Jokowi's custom firm quote.
 */
export function startJokowiAlarmLoop() {
  stopAlarmLoop(); // Ensure clean start
  playJokowiSpeech();
  chimeInterval = setInterval(() => {
    playJokowiSpeech();
  }, 4000); // repeats every 4 seconds
}

export function stopAlarmLoop() {
  if (chimeInterval) {
    clearInterval(chimeInterval);
    chimeInterval = null;
  }
  stopAllPlayback();
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // silence any ongoing speaking immediately
    }
  } catch (e) {
    console.warn("Cancel speech failed:", e);
  }
}

