import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Mic, Loader2, Sparkles, Brain, BookOpen,
  Shield, TrendingUp, Bell, UserCircle, Bot, User,
  AlertTriangle, ArrowRight, MessageCircle,
} from 'lucide-react';
import { useChatStore, useUserStore, useThemeStore } from '../store/store';
import PageGuide from '../components/PageGuide';
import TrustNote from '../components/TrustNote';
import api from '../lib/api';
import { speak, stopSpeaking, createSpeechRecognizer, isSpeechRecognitionSupported, announce } from '../lib/accessibility';
import './Chat.css';

const agentIcons = {
  Coordinator: Brain,
  'Financial Educator': BookOpen,
  'Threat Detector': Shield,
  'Decision Advisor': TrendingUp,
  'Nudge Agent': Bell,
  'Context Profiler': UserCircle,
};

const agentColors = {
  Coordinator: '#8b5cf6',
  'Financial Educator': '#3b82f6',
  'Threat Detector': '#ef4444',
  'Decision Advisor': '#10b981',
  'Nudge Agent': '#ec4899',
  'Context Profiler': '#f59e0b',
};

export default function Chat() {
  const { t, i18n } = useTranslation();
  const { messages, addMessage, setLoading, isLoading } = useChatStore();
  const { financialMirror, name, persona } = useUserStore();
  const { voiceEnabled, simpleLanguage, guardianMode } = useThemeStore();
  const location = useLocation();
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const recognizerRef = useRef(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized && messages.length === 0) {
      addMessage({
        sender: 'agent',
        text: `Namaste${name ? `, ${name}` : ''}! 🙏 I'm your VittGuru Coordinator — your personal AI financial team lead.\n\nI can connect you with the right expert for any financial question:\n\n🛡️ **Threat Detector** — Scan suspicious messages for scams\n📚 **Financial Educator** — Learn about budgeting, loans, insurance\n📊 **Decision Advisor** — Compare financial options\n🪞 **Financial Mirror** — Understand your money personality\n\nWhat would you like help with today?`,
        agent: 'Coordinator',
        agentEmoji: '🧠',
        agentColor: '#8b5cf6',
        suggestions: ['Teach me about budgeting', 'Is this loan offer safe?', 'Help me save more money'],
      });
      setInitialized(true);
    }
  }, [initialized, messages.length, addMessage, name]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    addMessage({ sender: 'user', text: msgText });
    setInput('');
    setLoading(true);

    try {
      const profile = {
        ...financialMirror,
        persona,
        simpleLanguage,
        guardianMode,
        language: i18n.language,
      };
      const response = await api.chat(msgText, profile, messages.slice(-10));
      const replyText = typeof response.reply === 'string'
        ? response.reply
        : response.reply?.reply || 'Sorry, I could not process that response.';
      addMessage({
        sender: 'agent',
        text: replyText,
        agent: response.agent || 'Coordinator',
        agentEmoji: response.agentEmoji || '🧠',
        agentColor: response.agentColor || '#8b5cf6',
        suggestions: response.suggestions || [],
      });
      if (voiceEnabled) {
        speak(replyText, { language: i18n.language });
      }
      announce(`${response.agent || 'Coordinator'} replied`, 'polite');
    } catch (err) {
      addMessage({
        sender: 'agent',
        text: t('chat.error_friendly'),
        agent: 'Coordinator',
        agentEmoji: '🧠',
        agentColor: '#8b5cf6',
        suggestions: [t('chat.error_retry'), 'Check Threat Detector', 'Learn about scams'],
      });
    }

    setLoading(false);
    inputRef.current?.focus();
  };

  const handleVoiceInput = () => {
    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      announce(t('chat.voice_unsupported'));
      return;
    }
    stopSpeaking();
    const recognition = createSpeechRecognizer({
      language: i18n.language,
      onResult: (transcript) => {
        setInput(transcript);
        handleSend(transcript);
      },
      onError: () => setIsListening(false),
      onEnd: () => setIsListening(false),
    });
    if (!recognition) return;
    recognizerRef.current = recognition;
    setIsListening(true);
    announce(t('chat.voice_listening'));
    recognition.start();
  };

  useEffect(() => () => {
    recognizerRef.current?.stop();
    stopSpeaking();
  }, []);

  useEffect(() => {
    const prompt = location.state?.prompt;
    if (prompt) {
      handleSend(prompt);
      window.history.replaceState({}, document.title);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSuggestion = (text) => {
    handleSend(text);
  };
  const renderText = (text) => {
    if (!text) return '';
    return text
      .split('\n')
      .map((line, i) => {
        // Bold
        let html = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        // Italic
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        // Headings
        if (html.startsWith('## ')) html = `<h3 style="margin:12px 0 6px;font-size:1.05rem">${html.slice(3)}</h3>`;
        else if (html.startsWith('### ')) html = `<h4 style="margin:10px 0 4px;font-size:0.95rem">${html.slice(4)}</h4>`;
        // List items
        else if (html.startsWith('• ') || html.startsWith('- ')) html = `<div style="padding-left:16px;margin:2px 0">• ${html.slice(2)}</div>`;
        else if (html.startsWith('  • ') || html.startsWith('  - ')) html = `<div style="padding-left:28px;margin:2px 0">◦ ${html.slice(4)}</div>`;
        // Numbered items
        else if (/^\d+[\.\)]\s/.test(html)) html = `<div style="padding-left:16px;margin:3px 0">${html}</div>`;
        // Horizontal rule
        else if (html === '---') html = '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:12px 0" />';
        // Table rows
        else if (html.includes('|') && html.trim().startsWith('|')) {
          const cells = html.split('|').filter(Boolean).map((c) => c.trim());
          if (cells.every((c) => /^[-:]+$/.test(c))) return ''; // separator row
          html = `<div style="display:grid;grid-template-columns:repeat(${cells.length},1fr);gap:4px;font-size:0.82rem;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.05)">${cells.map((c) => `<span>${c}</span>`).join('')}</div>`;
        }
        // Blockquote
        else if (html.startsWith('> ')) html = `<blockquote style="border-left:3px solid var(--accent-emerald);padding-left:12px;margin:8px 0;color:var(--text-secondary);font-style:italic">${html.slice(2)}</blockquote>`;
        // Empty line → spacer
        else if (html.trim() === '') html = '<div style="height:8px"></div>';
        // Normal paragraph
        else html = `<div style="margin:2px 0">${html}</div>`;

        return html;
      })
      .join('');
  };

  return (
    <div className="chat-page">
      <div className="container">
        <PageGuide guideKey="chat" icon={MessageCircle} />
        <section className="chat-hero-section" aria-label="Chat header">
          <div className="chat-hero-card glass-card">
            <div className="chat-hero-info">
              <div className="chat-hero-badge">
                <Sparkles size={14} />
                <span>Multi-Agent Chat</span>
              </div>
              <h1>Chat with VittGuru</h1>
              <p>Ask anything about your finances. I'll route your question to the right expert agent.</p>
            </div>
            <div className="chat-hero-agents" aria-hidden="true">
              <div className="agent-dot" style={{ background: '#8b5cf6' }} title="Coordinator"><Brain size={16} /></div>
              <div className="agent-dot" style={{ background: '#3b82f6' }} title="Educator"><BookOpen size={16} /></div>
              <div className="agent-dot" style={{ background: '#ef4444' }} title="Threat"><Shield size={16} /></div>
              <div className="agent-dot" style={{ background: '#10b981' }} title="Advisor"><TrendingUp size={16} /></div>
              <div className="agent-dot" style={{ background: '#ec4899' }} title="Nudge"><Bell size={16} /></div>
            </div>
          </div>
        </section>

        {/* Messages */}
        <section className="chat-window" aria-label="Chat messages" role="log">
          <div className="messages-panel glass-card">
            <div className="messages-list">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`message-row ${message.sender}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Avatar */}
                    <div
                      className="message-avatar"
                      style={{
                        background: message.sender === 'user'
                          ? 'linear-gradient(135deg, #10b981, #06b6d4)'
                          : `linear-gradient(135deg, ${message.agentColor || '#8b5cf6'}, ${message.agentColor || '#8b5cf6'}aa)`,
                      }}
                    >
                      {message.sender === 'user' ? (
                        <User size={16} />
                      ) : (() => {
                        const AgentIcon = agentIcons[message.agent] || Bot;
                        return <AgentIcon size={16} />;
                      })()}
                    </div>

                    {/* Content */}
                    <div className="message-content">
                      {message.sender === 'agent' && message.agent && (
                        <div className="message-agent-label" style={{ color: message.agentColor || '#8b5cf6' }}>
                          {message.agentEmoji || '🧠'} {message.agent}
                        </div>
                      )}
                      <div
                        className={`message-bubble ${message.sender}`}
                        dangerouslySetInnerHTML={{ __html: renderText(message.text) }}
                      />

                      {/* Suggestions */}
                      {message.sender === 'agent' && message.suggestions?.length > 0 && (
                        <div className="message-suggestions">
                          {message.suggestions.map((s, idx) => (
                            <button
                              key={idx}
                              className="suggestion-chip"
                              onClick={() => handleSuggestion(s)}
                              disabled={isLoading}
                            >
                              {s}
                              <ArrowRight size={12} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  className="message-row agent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="message-avatar" style={{ background: 'linear-gradient(135deg, #8b5cf6, #8b5cf6aa)' }}>
                    <Brain size={16} />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span /><span /><span />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={scrollRef} />
            </div>

            {/* Input Bar */}
            <TrustNote messageKey="trust.chat_note" />
            <div className="chat-input-bar">
              <input
                ref={inputRef}
                type="text"
                className="input-field chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={simpleLanguage ? t('chat.placeholder_simple') : t('chat.placeholder')}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                aria-label="Chat message"
                disabled={isLoading}
                id="chat-input"
              />
              <button
                className={`btn btn-secondary mic-btn ${isListening ? 'listening' : ''} ${simpleLanguage ? 'mic-btn-large' : 'btn-icon'}`}
                onClick={handleVoiceInput}
                aria-label={isListening ? t('chat.voice_listening') : t('chat.voice')}
                disabled={isLoading}
                aria-pressed={isListening}
              >
                <Mic size={18} />
                {simpleLanguage && <span>{t('ux.speak_instead')}</span>}
              </button>
              <button
                className="btn btn-primary send-btn"
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                id="chat-send"
              >
                {isLoading ? <Loader2 className="spin" size={18} /> : <Send size={18} />}
                <span className="send-label">{t('chat.send')}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
