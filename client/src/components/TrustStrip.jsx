import { useTranslation } from 'react-i18next';
import { Lock, ShieldOff, GraduationCap, Smartphone } from 'lucide-react';
import './TrustStrip.css';

const items = [
  { key: 'private', icon: Lock },
  { key: 'no_otp', icon: ShieldOff },
  { key: 'education', icon: GraduationCap },
  { key: 'free', icon: Smartphone },
];

export default function TrustStrip({ compact = false }) {
  const { t } = useTranslation();

  return (
    <div className={`trust-strip ${compact ? 'trust-strip-compact' : ''}`} role="list" aria-label={t('trust.strip_label')}>
      {items.map(({ key, icon: Icon }) => (
        <div key={key} className="trust-pill" role="listitem">
          <Icon size={16} aria-hidden="true" />
          <span>{t(`trust.pills.${key}`)}</span>
        </div>
      ))}
    </div>
  );
}
