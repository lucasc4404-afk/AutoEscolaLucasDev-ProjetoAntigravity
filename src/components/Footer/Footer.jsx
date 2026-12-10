import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { ClockIcon, PhoneIcon, WhatsAppIcon } from '../Icons/Icons';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo />
            <p className="footer-description">{SITE_CONFIG.brand.description}</p>
          </div>

          <div>
            <h3 className="footer-heading">Links Rápidos</h3>
            <ul className="footer-links">
              {SITE_CONFIG.quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contato</h3>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <PhoneIcon />
                <span>{SITE_CONFIG.whatsapp.displayPhone}</span>
              </div>
              <div className="footer-contact-item">
                <ClockIcon />
                <span>{SITE_CONFIG.contact.hours}</span>
              </div>
            </div>

            <a
              href={waUrl}
              className="btn btn--whatsapp btn--sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brand.name}. Todos os direitos
            reservados.
          </p>
          <p>Modelo demonstrativo personalizável para autoescolas.</p>
        </div>
      </div>
    </footer>
  );
}
