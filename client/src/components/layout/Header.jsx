import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useThemeStore, useUserStore } from '../../store/store';
import api from '../../lib/api';
import {
  Home, MessageCircle, Shield, BookOpen, LayoutDashboard,
  Globe, Eye, Menu, X, Sun, Volume2, VolumeX, Accessibility
} from 'lucide-react';
import './Header.css';

const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' },
  { code: 'mr', label: 'मराठी', short: 'MR' },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { highContrast, toggleHighContrast, voiceEnabled, toggleVoice, setLanguage, toggleAccessibilityPanel } = useThemeStore();
  const { hasCompletedOnboarding } = useUserStore();
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    api.health()
      .then((data) => setApiStatus(data.llm ? 'live' : data.demoMode ? 'demo' : 'online'))
      .catch(() => setApiStatus('offline'));
  }, []);

  const navItems = [
    { path: '/', icon: Home, label: t('nav.home') },
    ...(hasCompletedOnboarding ? [
      { path: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
    ] : []),
    { path: '/chat', icon: MessageCircle, label: t('nav.chat') },
    { path: '/threat', icon: Shield, label: t('nav.threat') },
    { path: '/learn', icon: BookOpen, label: t('nav.learn') },
  ];

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setLanguage(code);
    setLangDropdownOpen(false);
  };

  return (
    <header className="header" role="banner">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo" aria-label="VittGuru Home">
          <div className="logo-icon">
            <span className="logo-emoji">🛡️</span>
          </div>
          <div className="logo-text">
            <span className="logo-name">{t('app.name')}</span>
            <span className="logo-tagline">{t('app.tagline')}</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="header-nav desktop-only" role="navigation" aria-label="Main navigation">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
              aria-current={location.pathname === path ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="header-controls">
          <span
            className={`api-status api-status-${apiStatus}`}
            title={
              apiStatus === 'live' ? 'Live AI connected'
                : apiStatus === 'demo' ? 'Demo mode (mock responses)'
                  : apiStatus === 'online' ? 'Server online'
                    : 'Server offline'
            }
          >
            <span className="pulse-dot" />
            {apiStatus === 'live' ? 'AI Live' : apiStatus === 'demo' ? 'Demo' : apiStatus === 'online' ? 'Online' : 'Offline'}
          </span>

          {/* Language Switcher */}
          <div className="lang-switcher">
            <button
              className="btn-icon control-btn"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              aria-label={`${t('nav.language')}: ${currentLang.label}`}
              aria-expanded={langDropdownOpen}
            >
              <Globe size={18} />
              <span className="lang-code">{currentLang.short}</span>
            </button>
            {langDropdownOpen && (
              <div className="lang-dropdown" role="menu">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    className={`lang-option ${i18n.language === lang.code ? 'active' : ''}`}
                    onClick={() => handleLanguageChange(lang.code)}
                    role="menuitem"
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Accessibility Panel */}
          <button
            className="btn-icon control-btn"
            onClick={toggleAccessibilityPanel}
            aria-label={t('nav.accessibility')}
          >
            <Accessibility size={18} />
          </button>

          {/* Voice Toggle */}
          <button
            className="btn-icon control-btn"
            onClick={toggleVoice}
            aria-label={voiceEnabled ? 'Disable voice' : 'Enable voice'}
          >
            {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* High Contrast Toggle */}
          <button
            className="btn-icon control-btn"
            onClick={toggleHighContrast}
            aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
            aria-pressed={highContrast}
          >
            {highContrast ? <Sun size={18} /> : <Eye size={18} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="btn-icon control-btn mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <nav className="mobile-nav" role="navigation" aria-label="Mobile navigation">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`mobile-nav-link ${location.pathname === path ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
