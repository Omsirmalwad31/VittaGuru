import express from 'express';
import { buildFinancialMirror } from '../services/agents/profile.js';
import { createChatReply } from '../services/agents/coordinator.js';
import { enhanceFinancialMirror, enhanceChatReply } from '../services/gemini.js';

const router = express.Router();

router.post('/profile', async (req, res, next) => {
  try {
    const { answers, name, persona } = req.body;
    if (!Array.isArray(answers) || !answers.length || !name) {
      return res.status(400).json({ message: 'Name and answers are required.' });
    }

    const profile = buildFinancialMirror(answers, name, persona);
    const enhancedNarrative = await enhanceFinancialMirror(profile, name, persona);
    if (enhancedNarrative) {
      profile.narrative = enhancedNarrative;
      profile.source = 'gemini';
    }

    res.json(profile);
  } catch (err) {
    next(err);
  }
});

router.post('/chat', async (req, res, next) => {
  try {
    const { message, profile, history, simpleLanguage, guardianMode, language, persona } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'Message is required.' });
    }

    const enrichedProfile = {
      ...(profile || {}),
      persona: persona || profile?.persona,
      simpleLanguage: simpleLanguage ?? profile?.simpleLanguage,
      guardianMode: guardianMode ?? profile?.guardianMode,
      language: language || profile?.language || 'en',
    };

    const mockReply = createChatReply(message, enrichedProfile, history || []);
    const reply = await enhanceChatReply(message, enrichedProfile, mockReply);
    res.json(reply);
  } catch (err) {
    next(err);
  }
});

export default router;
