import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Type, Eye, Volume2, BookOpen, Shield, ZapOff, Users,
} from 'lucide-react';
import { useThemeStore } from '../store/store';
import { announce } from '../lib/accessibility';
import './AccessibilityPanel.css';

export default function AccessibilityPanel() {
  const { t } = useTranslation();
  const {
    accessibilityPanelOpen,
    setAccessibilityPanelOpen,
    fontSize,
    setFontSize,
    highContrast,
    toggleHighContrast,
    voiceEnabled,
    setVoiceEnabled,
    simpleLanguage,
    toggleSimpleLanguage,
    reducedMotion,
    toggleReducedMotion,
    guardianMode,
    toggleGuardianMode,
  } = useThemeStore();

  const close = () => setAccessibilityPanelOpen(false);

  const handleFontSize = (size) => {
    setFontSize(size);
    announce(t('accessibility.font_changed', { size: t(`accessibility.size_${size}`) }));
  };

  return (
    <AnimatePresence>
      {accessibilityPanelOpen && (
        <motion.div
          className="a11y-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.aside
            className="a11y-panel glass-card"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-panel-title"
          >
            <div className="a11y-header">
              <div>
                <span className="eyebrow">{t('nav.accessibility')}</span>
                <h2 id="a11y-panel-title">{t('accessibility.title')}</h2>
                <p>{t('accessibility.subtitle')}</p>
              </div>
              <button type="button" className="btn btn-secondary btn-icon" onClick={close} aria-label={t('common.close')}>
                <X size={18} />
              </button>
            </div>

            <section className="a11y-section">
              <h3><Type size={18} /> {t('accessibility.text_size')}</h3>
              <div className="a11y-btn-group" role="group" aria-label={t('accessibility.text_size')}>
                {['normal', 'large', 'xlarge'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`a11y-option ${fontSize === size ? 'active' : ''}`}
                    onClick={() => handleFontSize(size)}
                    aria-pressed={fontSize === size}
                  >
                    {t(`accessibility.size_${size}`)}
                  </button>
                ))}
              </div>
            </section>

            <section className="a11y-section">
              <h3><BookOpen size={18} /> {t('accessibility.reading')}</h3>
              <label className="a11y-toggle">
                <input type="checkbox" checked={simpleLanguage} onChange={toggleSimpleLanguage} />
                <span>
                  <strong>{t('accessibility.simple_language')}</strong>
                  <small>{t('accessibility.simple_language_desc')}</small>
                </span>
              </label>
            </section>

            <section className="a11y-section">
              <h3><Eye size={18} /> {t('accessibility.vision')}</h3>
              <label className="a11y-toggle">
                <input type="checkbox" checked={highContrast} onChange={toggleHighContrast} />
                <span>
                  <strong>{t('accessibility.high_contrast')}</strong>
                  <small>{t('accessibility.high_contrast_desc')}</small>
                </span>
              </label>
            </section>

            <section className="a11y-section">
              <h3><Volume2 size={18} /> {t('accessibility.voice')}</h3>
              <label className="a11y-toggle">
                <input type="checkbox" checked={voiceEnabled} onChange={() => setVoiceEnabled(!voiceEnabled)} />
                <span>
                  <strong>{t('accessibility.voice_readout')}</strong>
                  <small>{t('accessibility.voice_readout_desc')}</small>
                </span>
              </label>
            </section>

            <section className="a11y-section">
              <h3><ZapOff size={18} /> {t('accessibility.motion')}</h3>
              <label className="a11y-toggle">
                <input type="checkbox" checked={reducedMotion} onChange={toggleReducedMotion} />
                <span>
                  <strong>{t('accessibility.reduced_motion')}</strong>
                  <small>{t('accessibility.reduced_motion_desc')}</small>
                </span>
              </label>
            </section>

            <section className="a11y-section">
              <h3><Users size={18} /> {t('accessibility.guardian')}</h3>
              <label className="a11y-toggle">
                <input type="checkbox" checked={guardianMode} onChange={toggleGuardianMode} />
                <span>
                  <strong>{t('accessibility.guardian_mode')}</strong>
                  <small>{t('accessibility.guardian_mode_desc')}</small>
                </span>
              </label>
              {guardianMode && (
                <div className="a11y-notice" role="note">
                  <Shield size={16} />
                  <p>{t('accessibility.guardian_notice')}</p>
                </div>
              )}
            </section>

            <p className="a11y-footer">{t('accessibility.footer')}</p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
