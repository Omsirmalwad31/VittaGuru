import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Rocket, MessageCircle, Shield, Calculator } from 'lucide-react';
import './QuickLaunchHub.css';

const tiles = [
  { key: 'start', path: '/onboarding', icon: Rocket, variant: 'gold' },
  { key: 'chat', path: '/chat', icon: MessageCircle, variant: 'primary' },
  { key: 'scan', path: '/threat', icon: Shield, variant: 'danger' },
  { key: 'tools', path: '/tools', icon: Calculator, variant: 'info' },
];

export default function QuickLaunchHub() {
  const { t } = useTranslation();

  return (
    <section className="quick-launch" aria-label={t('ux.quick_launch_title')}>
      <h2 className="quick-launch-title">{t('ux.quick_launch_title')}</h2>
      <p className="quick-launch-sub">{t('ux.quick_launch_sub')}</p>
      <div className="quick-launch-grid">
        {tiles.map(({ key, path, icon: Icon, variant }) => (
          <Link key={key} to={path} className={`quick-tile quick-tile-${variant}`}>
            <span className="quick-tile-icon" aria-hidden="true">
              <Icon size={28} />
            </span>
            <strong>{t(`ux.tiles.${key}.title`)}</strong>
            <span>{t(`ux.tiles.${key}.desc`)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
