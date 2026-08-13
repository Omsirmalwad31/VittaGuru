import { useTranslation } from 'react-i18next';
import './PageGuide.css';

export default function PageGuide({ guideKey, icon: Icon }) {
  const { t } = useTranslation();
  return (
    <div className="page-guide glass-card" role="note">
      {Icon && <Icon size={22} className="page-guide-icon" aria-hidden="true" />}
      <div>
        <strong>{t(`ux.guides.${guideKey}.title`)}</strong>
        <p>{t(`ux.guides.${guideKey}.desc`)}</p>
      </div>
    </div>
  );
}
