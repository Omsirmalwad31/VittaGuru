import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { useUserStore } from '../store/store';
import { PERSONA_LIST } from '../lib/personas';
import PageGuide from '../components/PageGuide';
import TrustNote from '../components/TrustNote';
import api from '../lib/api';
import './Onboarding.css';

export default function Onboarding() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setFinancialMirror, setOnboardingAnswer, onboardingAnswers, setName, setPersona, name, persona } = useUserStore();
  const [step, setStep] = useState(0); // 0 = name, 1-5 = questions, 6 = generating, 7 = mirror
  const [isGenerating, setIsGenerating] = useState(false);
  const [userName, setUserName] = useState(name || '');
  const [mirrorData, setMirrorData] = useState(null);

  const questions = [
    {
      key: 'q1',
      options: [
        { key: 'q1_a', value: 'save_immediately' },
        { key: 'q1_b', value: 'balance_spend_save' },
        { key: 'q1_c', value: 'bills_first' },
        { key: 'q1_d', value: 'celebrate' },
      ],
    },
    {
      key: 'q2',
      options: [
        { key: 'q2_a', value: 'can_i_afford' },
        { key: 'q2_b', value: 'will_they_repay' },
        { key: 'q2_c', value: 'relationships_first' },
        { key: 'q2_d', value: 'help_find_solution' },
      ],
    },
    {
      key: 'q3',
      options: [
        { key: 'q3_a', value: 'not_enough_saved' },
        { key: 'q3_b', value: 'hidden_fees' },
        { key: 'q3_c', value: 'dont_understand' },
        { key: 'q3_d', value: 'irregular_income' },
      ],
    },
    {
      key: 'q4',
      options: [
        { key: 'q4_a', value: 'narrative' },
        { key: 'q4_b', value: 'numeric' },
        { key: 'q4_c', value: 'step_by_step' },
        { key: 'q4_d', value: 'audio' },
      ],
    },
    {
      key: 'q5',
      options: [
        { key: 'q5_a', value: 'fixed_deposit' },
        { key: 'q5_b', value: 'invest_grow' },
        { key: 'q5_c', value: 'pay_dues' },
        { key: 'q5_d', value: 'split_fun_save' },
      ],
    },
  ];

  const handleNameSubmit = () => {
    if (userName.trim()) {
      setName(userName.trim());
      setStep(1);
    }
  };

  const handlePersonaSelect = (personaId) => {
    setPersona(personaId);
    setStep(2);
  };

  const handleAnswer = (questionIndex, value) => {
    const answers = [...onboardingAnswers];
    answers[questionIndex] = value;
    setOnboardingAnswer(questionIndex, value);

    if (questionIndex < 4) {
      setStep(step + 1);
    } else {
      generateMirror(answers);
    }
  };

  const generateMirror = async (answers = onboardingAnswers) => {
    setStep(7);
    setIsGenerating(true);

    try {
      const result = await api.generateMirror(answers, userName, persona);
      setMirrorData(result);
      setFinancialMirror(result);
    } catch (err) {
      // Fallback: generate a demo mirror
      const demoMirror = generateDemoMirror(userName, answers);
      setMirrorData(demoMirror);
      setFinancialMirror(demoMirror);
    }

    setIsGenerating(false);
    setStep(8);
  };

  const generateDemoMirror = (name, answers) => {
    const profiles = {
      save_immediately: { emotional: 'Cautious Guardian', emoji: '🛡️' },
      balance_spend_save: { emotional: 'Balanced Navigator', emoji: '⚖️' },
      bills_first: { emotional: 'Responsible Planner', emoji: '📋' },
      celebrate: { emotional: 'Optimistic Adventurer', emoji: '🎉' },
    };

    const vulnerabilities = {
      not_enough_saved: 'Emergency Fund Gap',
      hidden_fees: 'Predatory Products',
      dont_understand: 'Financial Literacy',
      irregular_income: 'Income Volatility',
    };

    const learningStyles = {
      narrative: 'Storyteller',
      numeric: 'Data Analyst',
      step_by_step: 'Action Taker',
      audio: 'Active Listener',
    };

    const profile = profiles[answers[0]] || profiles.balance_spend_save;
    const vulnerability = vulnerabilities[answers[2]] || 'Financial Literacy';
    const learning = learningStyles[answers[3]] || 'Storyteller';

    const trustMap = {
      can_i_afford: 'Analytical Assessor',
      will_they_repay: 'Trust Verifier',
      relationships_first: 'Heart-First Connector',
      help_find_solution: 'Problem Solver',
    };
    const trust = trustMap[answers[1]] || 'Analytical Assessor';

    const narratives = {
      'Cautious Guardian': `You're careful with money, ${name} — and that's a superpower. You don't fall for flashy promises, and you value security above all else. Your real opportunity isn't just saving — it's making your savings work harder for you. VittGuru will help you explore safe, growth-oriented options that match your cautious wisdom.`,
      'Balanced Navigator': `You have a rare gift, ${name} — you know when to enjoy money and when to protect it. You understand that life needs both security and joy. Your balance is your strength. VittGuru will help you optimise that balance — ensuring your fun spending never compromises your financial safety net.`,
      'Responsible Planner': `You're the backbone of your family's finances, ${name}. Bills get paid, obligations are met, and you carry that responsibility with quiet strength. But sometimes, you forget to plan for yourself. VittGuru will help you build breathing room — so you're not just surviving month to month, but thriving.`,
      'Optimistic Adventurer': `Your optimism is infectious, ${name}! You believe good things are coming, and that energy attracts opportunity. But sometimes, optimism can leave you unprepared for surprises. VittGuru will help you channel that positive energy into building a safety net that protects your adventurous spirit.`,
    };

    return {
      narrative: narratives[profile.emotional] || narratives['Balanced Navigator'],
      emotionalPattern: `${profile.emoji} ${profile.emotional}`,
      vulnerability: `⚠️ ${vulnerability}`,
      learningStyle: `📖 ${learning}`,
      trustProfile: `🔒 ${trust}`,
    };
  };

  const progress = step <= 1 ? (step / 2) * 30 : step >= 2 && step <= 6 ? 30 + ((step - 1) / 5) * 70 : 100;

  return (
    <div className="onboarding-page">
      <div className="container container-narrow">
        {step >= 1 && step <= 6 && (
          <PageGuide guideKey="onboarding" icon={Sparkles} />
        )}
        {/* Progress Bar */}
        <div className="onboarding-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-track">
            <motion.div
              className="progress-fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
          {step >= 2 && step <= 6 && (
            <span className="progress-label">{t('onboarding.question_progress', { current: step - 1, total: 5 })}</span>
          )}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 0: Name */}
          {step === 0 && (
            <motion.div
              key="name"
              className="onboarding-step"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="onboarding-title">{t('onboarding.title')}</h1>
              <p className="onboarding-subtitle">{t('onboarding.subtitle')}</p>
              <TrustNote messageKey="trust.onboarding_note" />

              <div className="name-input-group">
                <label htmlFor="user-name" className="input-label">{t('onboarding.name_label')}</label>
                <input
                  id="user-name"
                  type="text"
                  className="input-field name-input"
                  placeholder={t('onboarding.name_placeholder')}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                  autoFocus
                  autoComplete="given-name"
                />
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleNameSubmit}
                  disabled={!userName.trim()}
                  id="start-onboarding"
                >
                  {t('onboarding.begin')}
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 1: Persona */}
          {step === 1 && (
            <motion.div
              key="persona"
              className="onboarding-step"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="btn btn-secondary back-btn"
                onClick={() => setStep(0)}
                aria-label={t('common.back')}
              >
                <ArrowLeft size={18} />
                {t('common.back')}
              </button>

              <h2 className="question-text">{t('onboarding.persona_title')}</h2>
              <p className="onboarding-subtitle">{t('onboarding.persona_subtitle')}</p>

              <div className="persona-picker-grid">
                {PERSONA_LIST.map((p, idx) => (
                  <motion.button
                    key={p.id}
                    type="button"
                    className={`persona-picker-card glass-card ${persona === p.id ? 'selected' : ''}`}
                    onClick={() => handlePersonaSelect(p.id)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    aria-pressed={persona === p.id}
                  >
                    <span className="persona-picker-emoji" style={{ background: p.gradient }}>{p.emoji}</span>
                    <strong>{t(`personas.${p.id}.role`)}</strong>
                    <small>{t(`personas.${p.id}.desc`)}</small>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Steps 2-6: Questions */}
          {step >= 2 && step <= 6 && (
            <motion.div
              key={`q${step}`}
              className="onboarding-step"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="btn btn-secondary back-btn"
                onClick={() => setStep(step - 1)}
                aria-label={t('common.back')}
              >
                <ArrowLeft size={18} />
                {t('common.back')}
              </button>

              <h2 className="question-text">{t(`onboarding.${questions[step - 2].key}`)}</h2>

              <div className="options-grid">
                {questions[step - 2].options.map((option, idx) => (
                  <motion.button
                    key={option.key}
                    className={`option-card glass-card ${onboardingAnswers[step - 2] === option.value ? 'selected' : ''}`}
                    onClick={() => handleAnswer(step - 2, option.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                    id={`option-${step}-${idx}`}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                    <span className="option-text">{t(`onboarding.${option.key}`)}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 7: Generating */}
          {step === 7 && (
            <motion.div
              key="generating"
              className="onboarding-step generating-step"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <div className="generating-animation">
                <motion.div
                  className="gen-circle"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles size={40} className="gold-icon" />
                </motion.div>
                <h2>{t('onboarding.generating')}</h2>
                <div className="gen-dots">
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} />
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} />
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }} />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 8: Mirror Reveal */}
          {step === 8 && mirrorData && (
            <motion.div
              key="mirror"
              className="onboarding-step mirror-reveal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="mirror-reveal-header">
                <Sparkles size={20} className="gold-icon" />
                <h2>{t('onboarding.mirror_title')}</h2>
              </div>

              <motion.div
                className="mirror-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="mirror-card-label">
                  <Sparkles size={14} className="gold-icon" />
                  <span>Financial Mirror — {userName}</span>
                </div>
                <p className="mirror-card-text">"{mirrorData.narrative}"</p>
                <div className="mirror-traits">
                  <span className="trait">{mirrorData.emotionalPattern}</span>
                  <span className="trait">{mirrorData.vulnerability}</span>
                  <span className="trait">{mirrorData.learningStyle}</span>
                  <span className="trait">{mirrorData.trustProfile}</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/dashboard')}
                  style={{ marginTop: '32px' }}
                  id="continue-to-dashboard"
                >
                  {t('onboarding.continue')}
                  <ArrowRight size={20} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
