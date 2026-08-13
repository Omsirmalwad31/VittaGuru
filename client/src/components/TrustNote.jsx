import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './TrustNote.css';

export default function TrustNote({ messageKey = 'trust.note_short' }) {
  const { t } = useTranslation();
  return (
    <p className="trust-note" role="note">
      <ShieldCheck size={16} aria-hidden="true" />
      <span>{t(messageKey)}</span>
    </p>
  );
}
