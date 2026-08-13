const LANG_MAP = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' };

export function announce(message, priority = 'polite') {
  const region = document.getElementById('announcements');
  if (!region) return;
  region.setAttribute('aria-live', priority);
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}

export function speak(text, { language = 'en', rate = 0.95, onEnd } = {}) {
  if (!text || !window.speechSynthesis) return null;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(stripMarkdown(text));
  utterance.lang = LANG_MAP[language] || 'en-IN';
  utterance.rate = rate;
  utterance.pitch = 1;
  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
}

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function createSpeechRecognizer({ language = 'en', onResult, onError, onEnd } = {}) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const recognition = new SpeechRecognition();
  recognition.lang = LANG_MAP[language] || 'en-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim();
    if (transcript && onResult) onResult(transcript);
  };
  recognition.onerror = (event) => onError?.(event.error);
  recognition.onend = () => onEnd?.();

  return recognition;
}

function stripMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/[#>`•\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function applyAccessibilitySettings({ fontSize, highContrast, reducedMotion, simpleLanguage }) {
  const root = document.documentElement;
  const sizes = { normal: '16px', large: '20px', xlarge: '24px' };
  root.style.fontSize = sizes[fontSize] || '16px';
  root.setAttribute('data-theme', highContrast ? 'high-contrast' : '');
  root.setAttribute('data-motion', reducedMotion ? 'reduce' : '');
  root.setAttribute('data-literacy', simpleLanguage ? 'simple' : 'standard');
}
