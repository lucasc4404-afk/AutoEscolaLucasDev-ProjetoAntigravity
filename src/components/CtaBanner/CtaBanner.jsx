import { useRef } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { WhatsAppIcon } from '../Icons/Icons';
import './CtaBanner.css';

export function CtaBanner() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  const waUrl = buildWhatsAppUrl();

  return (
    <section
      className="section section--dark cta-section"
      id="orcamento"
      ref={sectionRef}
    >
      <div className="container">
        <div className="cta-box reveal">
          <div className="cta-pill">Atendimento rápido pelo WhatsApp</div>
          <h2 className="cta-title">Está pronto para conquistar sua CNH?</h2>
          <p className="cta-text">
            Não deixe seu sonho para depois! Entre em contato agora mesmo e
            solicite seu orçamento.
          </p>

          <a
            href={waUrl}
            className="btn btn--accent btn--lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            CLIQUE AQUI E FAÇA SEU ORÇAMENTO
          </a>

          <p className="cta-phone-note">
            WhatsApp oficial de atendimento:{' '}
            <strong>{SITE_CONFIG.whatsapp.displayPhone}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
