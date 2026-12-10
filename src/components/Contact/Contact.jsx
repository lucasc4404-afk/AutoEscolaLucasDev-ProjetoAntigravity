import { useRef } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../Icons/Icons';
import './Contact.css';

export function Contact() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  const waUrl = buildWhatsAppUrl();

  return (
    <section className="contact-strip" id="contato" ref={sectionRef}>
      <div className="container">
        <div className="contact-card reveal">
          <div>
            <span className="section-eyebrow">Contato</span>
            <h2>Fale diretamente com nossa equipe</h2>
            <p>
              Tire suas dúvidas sobre valores, documentos e etapas da
              habilitação com atendimento rápido pelo WhatsApp.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span>
                  <strong>WhatsApp:</strong> {SITE_CONFIG.whatsapp.displayPhone}
                </span>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span>
                  <strong>E-mail:</strong>{' '}
                  <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                    {SITE_CONFIG.contact.email}
                  </a>
                </span>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <span>
                  <strong>Endereço:</strong> {SITE_CONFIG.contact.address}
                </span>
              </div>
            </div>
          </div>

          <div className="contact-action-box">
            <h3>Solicite seu orçamento agora</h3>
            <p>
              Clique no botão abaixo para iniciar seu atendimento com mensagem
              automática no WhatsApp.
            </p>
            <a
              href={waUrl}
              className="btn btn--whatsapp btn--lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
