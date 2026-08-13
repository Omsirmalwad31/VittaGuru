import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { HelpCircle, X, MessageCircle, Shield, BookOpen, Accessibility } from 'lucide-react';
import { useThemeStore } from '../store/store';
import './HelpFab.css';

export default function HelpFab() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { toggleAccessibilityPanel } = useThemeStore();

  const links = [
    { to: '/chat', icon: MessageCircle, label: t('nav.chat'), desc: t('help.chat_desc') },
    { to: '/threat', icon: Shield, label: t('nav.threat'), desc: t('help.threat_desc') },
    { to: '/learn', icon: BookOpen, label: t('nav.learn'), desc: t('help.learn_desc') },
  ];

  return (
    <div className="help-fab-wrap">
      {open && (
        <div className="help-menu glass-card" role="menu">
          <p className="help-menu-title">{t('help.title')}</p>
          {links.map(({ to, icon: Icon, label, desc }) => (
            <Link key={to} to={to} className="help-menu-item" role="menuitem" onClick={() => setOpen(false)}>
              <Icon size={20} />
              <div>
                <strong>{label}</strong>
                <span>{desc}</span>
              </div>
            </Link>
          ))}
          <button type="button" className="help-menu-item" onClick={() => { toggleAccessibilityPanel(); setOpen(false); }}>
            <Accessibility size={20} />
            <div>
              <strong>{t('nav.accessibility')}</strong>
              <span>{t('help.a11y_desc')}</span>
            </div>
          </button>
        </div>
      )}
      <button
        type="button"
        className={`help-fab btn btn-primary btn-icon ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? t('common.close') : t('help.fab_label')}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <HelpCircle size={22} />}
      </button>
    </div>
  );
}
