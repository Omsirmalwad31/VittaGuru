import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, MessageCircle, Shield, LayoutDashboard, WalletCards } from 'lucide-react';
import { useUserStore } from '../../store/store';
import './MobileBottomNav.css';

export default function MobileBottomNav() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { hasCompletedOnboarding } = useUserStore();

  const items = [
    { path: '/', icon: Home, label: t('nav.home_short') },
    ...(hasCompletedOnboarding ? [{ path: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard_short') }] : []),
    { path: '/chat', icon: MessageCircle, label: t('nav.chat_short') },
    { path: '/threat', icon: Shield, label: t('nav.threat_short') },
    { path: '/expenses', icon: WalletCards, label: t('nav.expenses_short') },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label={t('nav.mobile_label')}>
      {items.map(({ path, icon: Icon, label }) => {
        const active = pathname === path;
        return (
          <Link
            key={path}
            to={path}
            className={`bottom-nav-item ${active ? 'active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 2} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
