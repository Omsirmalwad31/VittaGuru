import express from 'express';
import { educationModules } from '../data/education.js';

const router = express.Router();

router.get('/modules', (req, res) => {
  res.json({ modules: educationModules });
});

router.get('/', (req, res) => {
  res.json({ modules: educationModules });
});

router.get('/:id', (req, res) => {
  const module = educationModules.find((mod) => mod.id === req.params.id);
  if (!module) {
    return res.status(404).json({ message: 'Module not found.' });
  }
  res.json(module);
});

router.post('/quiz', (req, res) => {
  const { moduleId, answers } = req.body;
  if (!moduleId || !Array.isArray(answers)) {
    return res.status(400).json({ message: 'moduleId and answers are required.' });
  }

  const module = educationModules.find((mod) => mod.id === moduleId);
  if (!module) {
    return res.status(404).json({ message: 'Module not found.' });
  }

  const total = module.quiz?.questions?.length || 0;
  let correct = 0;
  if (total) {
    correct = answers.reduce((count, answer, index) => {
      const expected = module.quiz.questions[index]?.answer;
      return count + (answer === expected ? 1 : 0);
    }, 0);
  }

  const score = total ? Math.round((correct / total) * 100) : 0;
  res.json({ success: true, score, correct, total });
});

export default router;
