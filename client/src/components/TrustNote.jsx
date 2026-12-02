import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './TrustNote.css';

export default function TrustNote({ messageKey = 'trust.note_short', dismissible = false }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <p className="trust-note" role="note">
      <ShieldCheck size={16} aria-hidden="true" />
      <span>{t(messageKey)}</span>
      {dismissible && (
        <button
          type="button"
          className="trust-note-dismiss"
          onClick={() => setVisible(false)}
          aria-label="Remove notice"
          title="Remove notice"
        >
          <X size={15} aria-hidden="true" />
        </button>
      )}
    </p>
  );
}
