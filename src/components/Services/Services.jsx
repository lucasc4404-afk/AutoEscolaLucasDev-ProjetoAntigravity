import { useRef } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ArrowRightIcon, ServiceIcon } from '../Icons/Icons';
import './Services.css';

export function Services() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  const waUrl = buildWhatsAppUrl();

  return (
    <section className="section section--soft" id="servicos" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Nossos Serviços</span>
          <h2 className="section-title">
            Soluções completas para sua habilitação
          </h2>
          <p className="section-subtitle">
            Escolha a categoria ou modalidade ideal para o seu momento e receba
            atendimento personalizado.
          </p>
          <div className="road-stripe" aria-hidden="true" />
        </div>

        <div className="services-grid">
          {SITE_CONFIG.services.map((service) => (
            <article className="service-card reveal" key={service.id}>
              <div className="service-icon" aria-hidden="true">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a
                href={waUrl}
                className="service-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar orçamento
                <ArrowRightIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
