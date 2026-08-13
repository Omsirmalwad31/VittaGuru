import config from '../config/index.js';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

export function isGeminiAvailable() {
  return !config.demoMode && Boolean(config.geminiApiKey);
}

export function isGroqAvailable() {
  return !config.demoMode && Boolean(config.groqApiKey);
}

export function isLlmAvailable() {
  return isGeminiAvailable() || isGroqAvailable();
}

async function generateWithGroq(prompt, systemInstruction = '') {
  if (!isGroqAvailable()) return null;

  try {
    const messages = [];
    if (systemInstruction) {
      messages.push({ role: 'system', content: systemInstruction });
    }
    messages.push({ role: 'user', content: prompt });

    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.groqApiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      console.warn('Groq API error:', response.status, await response.text());
      return null;
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (err) {
    console.warn('Groq request failed:', err.message);
    return null;
  }
}

export async function generateWithGemini(prompt, systemInstruction = '') {
  if (isGeminiAvailable()) {
    try {
      const body = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      };

      if (systemInstruction) {
        body.systemInstruction = { parts: [{ text: systemInstruction }] };
      }

      const response = await fetch(`${GEMINI_URL}?key=${config.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { text, source: 'gemini' };
      } else {
        console.warn('Gemini API error:', response.status, await response.text());
      }
    } catch (err) {
      console.warn('Gemini request failed:', err.message);
    }
  }

  const groqText = await generateWithGroq(prompt, systemInstruction);
  if (groqText) return { text: groqText, source: 'groq' };

  return null;
}

function buildAudienceInstruction(profile = {}) {
  const parts = [];
  if (profile.persona) {
    const personaHints = {
      student: 'a young Indian student learning money basics',
      employee: 'a salaried Indian professional',
      gig_worker: 'an Indian gig worker with irregular income',
      farmer: 'an Indian farmer who prefers very simple words and practical examples',
      visually_impaired: 'a visually impaired Indian user who needs clear spoken-style explanations',
      disabled: 'an Indian user who needs simple, accessible language and patience',
      beginner: 'an Indian user new to finance with low financial literacy — use zero jargon',
      supervised: 'a young Indian user under guardian supervision — keep advice age-appropriate and encourage family discussion for big decisions',
    };
    parts.push(`The user is ${personaHints[profile.persona] || 'an Indian user'}.`);
  }
  if (profile.simpleLanguage) {
    parts.push('Use very simple words, short sentences, and everyday examples. Avoid English financial jargon or explain it immediately.');
  }
  if (profile.guardianMode) {
    parts.push('Guardian mode is ON. Do not encourage risky actions. Encourage discussing major decisions with a trusted adult.');
  }
  if (profile.language === 'hi') parts.push('Prefer Hindi mixed with simple English where natural.');
  if (profile.language === 'mr') parts.push('Prefer Marathi mixed with simple English where natural.');
  return parts.join(' ');
}

export async function enhanceFinancialMirror(profile, name, persona) {
  const audience = buildAudienceInstruction({ persona, simpleLanguage: true });
  const prompt = `Write a warm, empathetic 2-3 sentence Financial Mirror narrative for ${name}, an Indian user with these traits:
- Emotional pattern: ${profile.emotionalPattern}
- Vulnerability: ${profile.vulnerability}
- Learning style: ${profile.learningStyle}
- Trust profile: ${profile.trustProfile}
${audience ? `\nAudience: ${audience}` : ''}

Use simple language. Do not give regulated financial advice. Return only the narrative text.`;

  const result = await generateWithGemini(
    prompt,
    'You are the Context Profiler agent for VittGuru, an AI financial education platform for Indians.',
  );

  return result?.text || null;
}

export async function enhanceChatReply(message, profile, mockReply) {
  const audience = buildAudienceInstruction(profile);
  const profileContext = profile
    ? `User profile: ${profile.emotionalPattern || ''}, ${profile.vulnerability || ''}, ${profile.learningStyle || ''}. ${audience}`
    : audience;

  const prompt = `User message: "${message}"
${profileContext}

Draft response to improve (keep the same intent and helpful tone, use markdown sparingly):
${mockReply.reply}`;

  const result = await generateWithGemini(
    prompt,
    'You are VittGuru Coordinator, routing Indian users to financial education agents. Be warm, use simple language, and never give regulated investment advice.',
  );

  if (!result?.text) return mockReply;

  return { ...mockReply, reply: result.text, source: result.source };
}
