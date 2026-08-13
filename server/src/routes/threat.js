import express from 'express';
import { analyzeThreatText } from '../services/threat.js';

const router = express.Router();

router.post('/analyze', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ message: 'Text is required for analysis.' });
  }

  const analysis = analyzeThreatText(text);
  res.json(analysis);
});

export default router;
