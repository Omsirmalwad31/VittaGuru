import { useTranslation } from 'react-i18next';
import { Shield, X } from 'lucide-react';
import { useThemeStore } from '../store/store';
import './PrivacyBanner.css';

export default function PrivacyBanner() {
  const { t } = useTranslation();
  const { privacyAcknowledged, acknowledgePrivacy } = useThemeStore();

  if (privacyAcknowledged) return null;

  return (
    <div className="privacy-banner" role="dialog" aria-labelledby="privacy-banner-title">
      <div className="privacy-banner-inner">
        <Shield size={22} className="privacy-icon" aria-hidden="true" />
        <div className="privacy-copy">
          <strong id="privacy-banner-title">{t('trust.privacy_title')}</strong>
          <p>{t('trust.privacy_body')}</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={acknowledgePrivacy}>
          {t('trust.privacy_accept')}
        </button>
        <button type="button" className="privacy-close btn btn-secondary btn-icon" onClick={acknowledgePrivacy} aria-label={t('common.close')}>
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
