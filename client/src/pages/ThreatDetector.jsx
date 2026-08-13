import { useTranslation } from 'react-i18next';

import { ShieldCheck, Loader2, Shield, AlertTriangle } from 'lucide-react';

import { useThreatStore, useThemeStore } from '../store/store';

import { speak, announce } from '../lib/accessibility';

import PageGuide from '../components/PageGuide';
import TrustNote from '../components/TrustNote';

import api from '../lib/api';

import './ThreatDetector.css';



const EXAMPLES = {

  example_loan: 'CONGRATULATIONS! Your instant loan of Rs.50,000 is pre-approved with ZERO credit check. Limited offer — share OTP now to claim. Download our app immediately!',

  example_phishing: 'URGENT: Your SBI account will be BLOCKED today due to KYC update. Click here to verify: http://fake-bank.com — Enter your PIN and OTP to avoid suspension.',

};



export default function ThreatDetector() {

  const { t, i18n } = useTranslation();

  const { input, result, isAnalyzing, setInput, setAnalyzing, setResult, clearResult } = useThreatStore();

  const { voiceEnabled } = useThemeStore();



  const handleAnalyze = async (text = input) => {

    const toAnalyze = (text || input).trim();

    if (!toAnalyze) return;

    setInput(toAnalyze);

    setResult(null);

    setAnalyzing(true);

    try {

      const analysis = await api.analyzeThreat(toAnalyze);

      setResult(analysis);

      announce(`Trust score ${analysis.trustScore}. Verdict: ${analysis.verdict}`, 'assertive');

      if (voiceEnabled) {

        speak(`Trust score ${analysis.trustScore} out of 100. ${analysis.verdict}. ${analysis.explanation?.slice(0, 300)}`, { language: i18n.language });

      }

    } catch {

      setResult({

        trustScore: 0,

        verdict: 'suspicious',

        redFlags: [],

        explanation: t('common.error') + ' — ' + t('common.retry'),

      });

    } finally {

      setAnalyzing(false);

    }

  };



  const loadExample = (key) => {

    const text = EXAMPLES[key];

    if (text) handleAnalyze(text);

  };



  return (

    <div className="threat-page">

      <div className="container">

        <PageGuide guideKey="threat" icon={Shield} />

        <section className="threat-hero page-section">

          <div className="hero-panel glass-card">

            <div>

              <span className="eyebrow">{t('threat.title')}</span>

              <h1>{t('threat.subtitle')}</h1>

            </div>

            <Shield size={48} />

          </div>

          <TrustNote messageKey="trust.threat_note" />

        </section>



        <section className="threat-panel page-section">

          <div className="threat-grid">

            <div className="threat-input glass-card">

              <label htmlFor="threat-text" className="input-label">{t('threat.paste_label')}</label>

              <textarea

                id="threat-text"

                className="textarea-field"

                rows={6}

                value={input}

                onChange={(e) => setInput(e.target.value)}

                placeholder={t('threat.paste_placeholder')}

              />

              <div className="example-chips">

                <span className="example-label">{t('threat.try_example')}:</span>

                {['example_loan', 'example_phishing'].map((key) => (

                  <button key={key} type="button" className="example-chip" onClick={() => loadExample(key)} disabled={isAnalyzing}>

                    <AlertTriangle size={14} />

                    {t(`threat.${key}`)}

                  </button>

                ))}

              </div>

              <div className="threat-actions">

                <button className="btn btn-primary btn-lg" onClick={() => handleAnalyze()} disabled={isAnalyzing || !input.trim()}>

                  {isAnalyzing ? <Loader2 className="spin" size={18} /> : t('threat.analyze')}

                </button>

                <button className="btn btn-secondary btn-sm" onClick={clearResult} type="button">

                  {t('common.cancel')}

                </button>

              </div>

            </div>



            <div className="threat-result glass-card">

              {result ? (

                <div>

                  <div className="result-header">

                    <div>

                      <span className="eyebrow">{t('threat.trust_score')}</span>

                      <h2>{result.trustScore}%</h2>

                    </div>

                    <div className={`badge badge-${result.verdict}`}>

                      {t(`threat.${result.verdict}`)}

                    </div>

                  </div>

                  <div className="trust-gauge">

                    <div className="trust-score-gauge" style={{ '--score': result.trustScore, '--gauge-color': result.verdict === 'safe' ? 'var(--success)' : result.verdict === 'suspicious' ? 'var(--warning)' : 'var(--danger)' }}>

                      <span className="gauge-label">{result.trustScore}</span>

                    </div>

                  </div>

                  <div className="threat-details">

                    <h3>{t('threat.red_flags')}</h3>

                    {result.redFlags.length ? (

                      <ul>

                        {result.redFlags.map((flag, idx) => (

                          <li key={idx}>{flag.label}</li>

                        ))}

                      </ul>

                    ) : (

                      <p>{t('threat.safe')}</p>

                    )}

                    <h3>{t('threat.explanation')}</h3>

                    <p>{result.explanation}</p>

                  </div>

                </div>

              ) : (

                <div className="result-empty">

                  <ShieldCheck size={42} />

                  <p>{t('threat.empty_hint')}</p>

                </div>

              )}

            </div>

          </div>

        </section>

      </div>

    </div>

  );

}


