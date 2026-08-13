import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'react-i18next';

import { motion, AnimatePresence } from 'framer-motion';

import { BookOpen, Play, CheckCircle, X, MessageCircle } from 'lucide-react';

import PageGuide from '../components/PageGuide';
import api from '../lib/api';

import './Education.css';



export default function Education() {

  const { t } = useTranslation();

  const navigate = useNavigate();

  const [modules, setModules] = useState([]);

  const [loading, setLoading] = useState(true);

  const [activeModule, setActiveModule] = useState(null);



  useEffect(() => {

    api.getModules()

      .then((data) => setModules(data.modules || []))

      .catch(() => setModules([

        { id: 'budgeting', title: 'Smart Budgeting', description: 'Build a budget that matches your income rhythm.', duration: '6 min', status: 'not-started' },

        { id: 'emergency', title: 'Emergency Fund', description: 'Why a safety buffer is the most powerful financial habit.', duration: '5 min', status: 'not-started' },

        { id: 'insurance', title: 'Insurance Basics', description: 'Understand how insurance protects your family.', duration: '5 min', status: 'not-started' },

        { id: 'loans', title: 'Loan Awareness', description: 'Learn to spot predatory loan terms.', duration: '6 min', status: 'not-started' },

        { id: 'investing', title: 'Investment 101', description: 'Simple rules for growing money safely.', duration: '7 min', status: 'not-started' },

      ]))

      .finally(() => setLoading(false));

  }, []);



  const openModule = async (moduleId) => {

    try {

      const detail = await api.getModule(moduleId);

      setActiveModule(detail);

    } catch {

      const fallback = modules.find((m) => m.id === moduleId);

      if (fallback) setActiveModule(fallback);

    }

  };



  const askInChat = (module) => {

    navigate('/chat', { state: { prompt: `Teach me about ${module.title.toLowerCase()}` } });

  };



  return (

    <div className="education-page">

      <div className="container">

        <PageGuide guideKey="learn" icon={BookOpen} />

        <section className="education-hero page-section">

          <div className="education-header glass-card">

            <div>

              <span className="eyebrow">{t('education.title')}</span>

              <h1>{t('education.subtitle')}</h1>

            </div>

            <BookOpen size={48} />

          </div>

        </section>



        <section className="education-grid page-section">

          {loading ? (

            <div className="loading-state glass-card">

              <p>{t('common.loading')}</p>

            </div>

          ) : (

            <div className="modules-grid">

              {modules.map((module, index) => (

                <motion.article

                  key={module.id}

                  className="module-card glass-card"

                  initial={{ opacity: 0, y: 20 }}

                  animate={{ opacity: 1, y: 0 }}

                  transition={{ duration: 0.4, delay: index * 0.05 }}

                >

                  <div className="module-icon">

                    <Play size={20} />

                  </div>

                  <h3>{t(`education.modules.${module.id}`) || module.title}</h3>

                  <p>{module.description}</p>

                  <div className="module-meta">

                    <span>{module.duration}</span>

                    <button

                      type="button"

                      className="btn btn-gold btn-sm"

                      onClick={() => openModule(module.id)}

                    >

                      {module.status === 'completed' ? <><CheckCircle size={16} /> Completed</> : t('education.start_lesson')}

                    </button>

                  </div>

                </motion.article>

              ))}

            </div>

          )}

        </section>

      </div>



      <AnimatePresence>

        {activeModule && (

          <motion.div

            className="module-modal-backdrop"

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            onClick={() => setActiveModule(null)}

          >

            <motion.div

              className="module-modal glass-card"

              initial={{ opacity: 0, y: 40, scale: 0.96 }}

              animate={{ opacity: 1, y: 0, scale: 1 }}

              exit={{ opacity: 0, y: 20, scale: 0.98 }}

              onClick={(e) => e.stopPropagation()}

              role="dialog"

              aria-modal="true"

              aria-labelledby="module-modal-title"

            >

              <button type="button" className="module-modal-close btn btn-secondary btn-icon" onClick={() => setActiveModule(null)} aria-label="Close">

                <X size={18} />

              </button>

              <span className="eyebrow">{activeModule.duration}</span>

              <h2 id="module-modal-title">{activeModule.title}</h2>

              <p className="module-modal-desc">{activeModule.description}</p>



              <div className="module-modal-body">

                <h3>What you'll learn</h3>

                <ul>

                  <li>Core concepts explained in simple, everyday language</li>

                  <li>Real Indian examples you can relate to</li>

                  <li>Action steps you can take today</li>

                </ul>

                {activeModule.quiz?.questions?.length > 0 && (

                  <p className="module-quiz-note">

                    Includes a quick {activeModule.quiz.questions.length}-question check to reinforce learning.

                  </p>

                )}

              </div>



              <div className="module-modal-actions">

                <button type="button" className="btn btn-primary" onClick={() => askInChat(activeModule)}>

                  <MessageCircle size={18} />

                  Learn with AI Educator

                </button>

                <button type="button" className="btn btn-secondary" onClick={() => setActiveModule(null)}>

                  Close

                </button>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );

}


