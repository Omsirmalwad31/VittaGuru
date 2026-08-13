import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, UserCircle, BookOpen, TrendingUp, Shield, Bell,
  ArrowRight, Sparkles, CheckCircle, Loader2, Lock, Eye, ShieldCheck
} from 'lucide-react';
import TrustStrip from '../components/TrustStrip';
import QuickLaunchHub from '../components/QuickLaunchHub';
import { PERSONA_LIST } from '../lib/personas';
import './Landing.css';

const ThreeScene = lazy(() => import('../components/ThreeScene'));

const agentCards = [
  { key: 'coordinator', icon: Brain, color: '#8b5cf6' },
  { key: 'profiler', icon: UserCircle, color: '#f59e0b' },
  { key: 'educator', icon: BookOpen, color: '#3b82f6' },
  { key: 'advisor', icon: TrendingUp, color: '#10b981' },
  { key: 'threat', icon: Shield, color: '#ef4444' },
  { key: 'nudge', icon: Bell, color: '#ec4899' },
];

const personaCards = PERSONA_LIST.map((p) => ({
  key: p.id,
  emoji: p.emoji,
  gradient: p.gradient,
}));

const featureKeys = ['0', '1', '2', '3', '4', '5'];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Landing() {
  const { t } = useTranslation();
  const features = featureKeys.map((k) => t(`landing.features.${k}`));

  return (
    <div className="landing">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section" aria-label="Hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-glow-2" aria-hidden="true" />

        <motion.div
          className="container hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="hero-title">
            {t('landing.hero_title')}{' '}
            <span className="gradient-text">{t('landing.hero_highlight')}</span>
          </h1>

          <p className="hero-desc">{t('landing.hero_desc')}</p>

          <TrustStrip />

          <div className="hero-actions">
            <Link to="/onboarding" className="btn btn-primary btn-lg" id="cta-start">
              {t('landing.cta_primary')}
              <ArrowRight size={20} />
            </Link>
            <a href="#agents" className="btn btn-secondary btn-lg" id="cta-learn">
              {t('landing.cta_secondary')}
            </a>
          </div>

          <QuickLaunchHub />

          <div className="hero-visual-card">
            <div className="hero-visual-copy">
              <p className="hero-visual-label">{t('landing.hero_visual_label')}</p>
              <h3>{t('landing.hero_visual_title')}</h3>
            </div>
            <Suspense fallback={<div className="three-scene-card three-scene-loading"><Loader2 className="spin" size={32} /></div>}>
              <ThreeScene />
            </Suspense>
          </div>

          <motion.div
            className="hero-features"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {features.map((feat, i) => (
              <motion.div key={i} className="feature-pill" variants={itemVariants}>
                <CheckCircle size={14} />
                <span>{feat}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ===== AGENTS SECTION ===== */}
      <section className="agents-section page-section" id="agents" aria-label="AI Agents">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>{t('landing.agents_title')}</h2>
            <p>{t('landing.agents_subtitle')}</p>
          </motion.div>

          <motion.div
            className="agents-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {agentCards.map(({ key, icon: Icon, color }) => (
              <motion.div
                key={key}
                className="agent-card glass-card"
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="agent-icon-wrap" style={{ '--agent-clr': color }}>
                  <Icon size={28} />
                </div>
                <h3>{t(`agents.${key}.name`)}</h3>
                <p className="agent-role">{t(`agents.${key}.role`)}</p>
                <p className="agent-desc">{t(`agents.${key}.desc`)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FINANCIAL MIRROR SECTION ===== */}
      <section className="mirror-section page-section" aria-label="Financial Mirror">
        <div className="container container-narrow">
          <motion.div
            className="mirror-showcase"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mirror-badge">
              <Sparkles size={14} />
              <span>{t('landing.mirror_badge')}</span>
            </div>
            <h2>{t('landing.mirror_title')}</h2>
            <p className="mirror-explain">{t('landing.mirror_explain')}</p>
            <div className="mirror-card">
              <div className="mirror-card-label">
                <Sparkles size={14} className="gold-icon" />
                <span>{t('landing.mirror_example_label')}</span>
              </div>
              <p className="mirror-card-text">"{t('landing.mirror_example_text')}"</p>
              <div className="mirror-traits">
                <span className="trait">😤 Emotional Pattern: Resilient Hustler</span>
                <span className="trait">⚠️ Vulnerability: Predatory Lending</span>
                <span className="trait">📖 Learning Style: Narrative</span>
                <span className="trait">🔒 Trust: Cautious Skeptic</span>
              </div>
            </div>
            <Link to="/onboarding" className="btn btn-gold btn-lg" style={{ marginTop: '24px' }}>
              {t('landing.mirror_cta')}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== PERSONAS SECTION ===== */}
      <section className="personas-section page-section" aria-label="Personas">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>{t('landing.personas_title')}</h2>
            <p>{t('landing.personas_subtitle')}</p>
          </motion.div>

          <motion.div
            className="personas-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {personaCards.map(({ key, emoji, gradient }) => (
              <motion.div
                key={key}
                className="persona-card glass-card"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="persona-emoji" style={{ background: gradient }}>
                  {emoji}
                </div>
                <h3>{t(`personas.${key}.name`)}</h3>
                <span className="persona-role">{t(`personas.${key}.role`)}</span>
                <p>{t(`personas.${key}.desc`)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== TRUST SECTION ===== */}
      <section className="trust-section page-section" aria-label="Trust and privacy">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{t('trust.section_title')}</h2>
            <p>{t('trust.section_subtitle')}</p>
          </motion.div>

          <div className="trust-cards-grid">
            {[
              { key: 'transparent', icon: Eye },
              { key: 'secure', icon: Lock },
              { key: 'honest', icon: ShieldCheck },
              { key: 'verified', icon: Shield },
            ].map(({ key, icon: Icon }, i) => (
              <motion.div
                key={key}
                className="trust-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="trust-card-icon"><Icon size={24} /></div>
                <h3>{t(`trust.cards.${key}.title`)}</h3>
                <p>{t(`trust.cards.${key}.desc`)}</p>
              </motion.div>
            ))}
          </div>

          <div className="never-ask-card glass-card">
            <h3>{t('trust.never_ask')}</h3>
            <ul>
              {t('trust.never_items', { returnObjects: true }).map((item) => (
                <li key={item}><ShieldCheck size={14} /> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section page-section" aria-label="Call to action">
        <div className="container container-narrow">
          <motion.div
            className="cta-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>{t('landing.cta_final_title')}</h2>
            <p>{t('landing.cta_final_desc')}</p>
            <Link to="/onboarding" className="btn btn-primary btn-lg">
              {t('landing.cta_primary')}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
