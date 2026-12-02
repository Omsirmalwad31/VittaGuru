import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home, MessageCircle, Shield, BookOpen, LayoutDashboard, Sparkles, Calculator, Landmark, WalletCards,
} from 'lucide-react';
import { useUserStore } from '../../store/store';
import './Sidebar.css';

export default function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { hasCompletedOnboarding, name } = useUserStore();

  const navItems = [
    { path: '/', icon: Home, label: t('nav.home') },
    ...(hasCompletedOnboarding ? [
      { path: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
    ] : []),
    { path: '/chat', icon: MessageCircle, label: t('nav.chat') },
    { path: '/threat', icon: Shield, label: t('nav.threat') },
    { path: '/learn', icon: BookOpen, label: t('nav.learn') },
    { path: '/tools', icon: Calculator, label: t('nav.tools') },
    { path: '/schemes', icon: Landmark, label: t('nav.schemes') },
    { path: '/expenses', icon: WalletCards, label: t('nav.expenses') },
  ];

  return (
    <aside className="sidebar" aria-label="Sidebar navigation">
      <div className="sidebar-brand">
        <Sparkles size={18} className="sidebar-brand-icon" />
        <div>
          <p className="sidebar-brand-title">{t('app.name')}</p>
          <p className="sidebar-brand-subtitle">
            {name ? `Hi, ${name}` : t('app.tagline')}
          </p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, label }) => {
          const active = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`sidebar-link ${active ? 'active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {!hasCompletedOnboarding && (
        <Link to="/onboarding" className="sidebar-cta btn btn-gold btn-sm">
          {t('landing.cta_primary')}
        </Link>
      )}
    </aside>
  );
}
