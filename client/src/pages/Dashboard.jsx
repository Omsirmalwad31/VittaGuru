import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useUserStore, useChatStore, useThemeStore } from '../store/store';
import PageGuide from '../components/PageGuide';
import TrustStrip from '../components/TrustStrip';
import { getPersonaConfig, QUICK_ACTION_PROMPTS } from '../lib/personas';
import {
  Sparkles, MessageCircle, Shield, BookOpen, LayoutDashboard,
  Clock3, CheckCircle, ArrowRight, User,
} from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { name, financialMirror, hasCompletedOnboarding, persona } = useUserStore();
  const { guardianMode } = useThemeStore();
  const { messages } = useChatStore();
  const personaConfig = getPersonaConfig(persona);

  useEffect(() => {
    if (!hasCompletedOnboarding) navigate('/onboarding');
  }, [hasCompletedOnboarding, navigate]);

  const recentNotes = messages.slice(-3).reverse();
  const totalMessages = messages.length;
  const lastInteraction = recentNotes[0]?.text;
  const personaRole = persona ? t(`personas.${persona}.role`) : '';

  const goToChat = (prompt) => {
    navigate('/chat', { state: { prompt } });
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <PageGuide guideKey="dashboard" icon={LayoutDashboard} />
        {guardianMode && (
          <div className="guardian-banner" role="note">
            <Shield size={18} />
            <span>{t('accessibility.guardian_notice')}</span>
          </div>
        )}

        <TrustStrip compact />

        <section className="dashboard-hero page-section">
          <div className="dashboard-welcome glass-card">
            <div>
              <span className="eyebrow">{t('dashboard.welcome')}</span>
              <h1>{name || 'Friend'}, {t('dashboard.welcome').toLowerCase()}</h1>
              <p>
                {personaRole
                  ? t('dashboard.persona_welcome', { role: personaRole })
                  : 'Your personalised financial cockpit — mirror, quick actions, and recent chats.'}
              </p>
            </div>
            <div className="hero-icon" aria-hidden="true">
              <span className="hero-persona-emoji">{personaConfig.emoji}</span>
            </div>
          </div>
        </section>

        <section className="dashboard-stats page-section">
          <div className="stats-grid">
            <article className="stat-card glass-card">
              <span className="eyebrow">{t('dashboard.stats_messages')}</span>
              <h3>{totalMessages}</h3>
              <p>{totalMessages > 1 ? `${totalMessages} messages` : t('dashboard.no_chat')}</p>
            </article>
            <article className="stat-card glass-card">
              <span className="eyebrow">{t('dashboard.stats_insight')}</span>
              <p className="stat-text">{lastInteraction?.slice(0, 80) || t('dashboard.no_chat')}</p>
            </article>
            <article className="stat-card glass-card">
              <span className="eyebrow">{t('dashboard.stats_mirror')}</span>
              <p>{financialMirror ? t('dashboard.mirror_ready') : t('dashboard.mirror_pending')}</p>
            </article>
          </div>
        </section>

        {persona && (
          <section className="persona-actions page-section">
            <div className="section-header-inline">
              <span className="eyebrow">{t('dashboard.for_you')}</span>
              <h2>{personaRole}</h2>
            </div>
            <div className="big-action-grid">
              {personaConfig.quickActions.map((actionKey) => (
                <button
                  key={actionKey}
                  type="button"
                  className="big-action-card glass-card"
                  onClick={() => goToChat(QUICK_ACTION_PROMPTS[actionKey])}
                >
                  <MessageCircle size={28} />
                  <span>{t(`quick.${actionKey}`, { defaultValue: actionKey.replace(/_/g, ' ') })}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="dashboard-grid page-section">
          <motion.article className="mirror-panel glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="panel-header">
              <div>
                <span className="eyebrow">{t('dashboard.mirror_label')}</span>
                <h2>{financialMirror ? `${name}'s Financial Mirror` : t('dashboard.mirror_label')}</h2>
              </div>
              <LayoutDashboard size={22} />
            </div>
            {financialMirror ? (
              <div className="mirror-panel-body">
                <p className="mirror-narrative">"{financialMirror.narrative}"</p>
                <div className="mirror-traits">
                  {[financialMirror.emotionalPattern, financialMirror.vulnerability, financialMirror.learningStyle, financialMirror.trustProfile].map((trait) => (
                    <span key={trait} className="trait">{trait}</span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mirror-empty">
                <p>{t('dashboard.mirror_pending')}</p>
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/onboarding')}>
                  {t('landing.cta_primary')}
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.article>

          <motion.article className="quick-actions-panel glass-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="panel-header">
              <div>
                <span className="eyebrow">{t('dashboard.quick_actions')}</span>
                <h2>{t('dashboard.quick_actions')}</h2>
              </div>
              <Clock3 size={22} />
            </div>
            <div className="action-grid">
              <button type="button" className="action-card" onClick={() => navigate('/chat')}>
                <MessageCircle size={24} />
                <div><h3>{t('dashboard.chat_action')}</h3><p>{t('dashboard.chat_action')}</p></div>
              </button>
              <button type="button" className="action-card" onClick={() => navigate('/threat')}>
                <Shield size={24} />
                <div><h3>{t('dashboard.scan_action')}</h3><p>{t('dashboard.scan_action')}</p></div>
              </button>
              <button type="button" className="action-card" onClick={() => navigate('/learn')}>
                <BookOpen size={24} />
                <div><h3>{t('dashboard.learn_action')}</h3><p>{t('dashboard.learn_action')}</p></div>
              </button>
            </div>
          </motion.article>
        </section>

        <section className="recent-section page-section">
          <div className="section-header">
            <span className="eyebrow">{t('dashboard.recent')}</span>
            <h2>{t('dashboard.recent_title', { defaultValue: 'Recent interactions' })}</h2>
          </div>
          <div className="recent-list">
            {recentNotes.length ? recentNotes.map((message) => (
              <div key={message.id} className={`recent-item ${message.sender}`}>
                <div className="recent-avatar">{message.sender === 'user' ? <User size={18} /> : <Sparkles size={18} />}</div>
                <div>
                  <p className="recent-text">{message.text}</p>
                  <span className="recent-meta">{new Date(message.timestamp).toLocaleString()}</span>
                </div>
              </div>
            )) : (
              <div className="recent-empty">
                <CheckCircle size={24} />
                <p>{t('dashboard.recent_empty', { defaultValue: t('dashboard.no_chat') })}</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
