import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { WhatsAppIcon } from '../Icons/Icons';
import './WhatsAppFloat.css';

export function WhatsAppFloat() {
  const waUrl = buildWhatsAppUrl();

  return (
    <div className="whatsapp-float">
      <span className="whatsapp-float-tooltip">
        Faça seu orçamento pelo WhatsApp
      </span>
      <a
        href={waUrl}
        className="whatsapp-float-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar pelo WhatsApp com a ${SITE_CONFIG.brand.name}`}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
