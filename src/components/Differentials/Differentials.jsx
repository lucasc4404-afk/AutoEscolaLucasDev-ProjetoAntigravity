import { useRef } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { DifferentialIcon } from '../Icons/Icons';
import './Differentials.css';

export function Differentials() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section className="section" id="diferenciais" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Diferenciais</span>
          <h2 className="section-title">Por que escolher nossa autoescola?</h2>
          <p className="section-subtitle">
            Estrutura pensada para oferecer tranquilidade, organização e preparo
            real para o trânsito.
          </p>
          <div className="road-stripe" aria-hidden="true" />
        </div>

        <div className="differentials-grid">
          {SITE_CONFIG.differentials.map((item) => (
            <div className="differential-card reveal" key={item.id}>
              <div className="differential-icon" aria-hidden="true">
                <DifferentialIcon name={item.icon} />
              </div>
              <div>
                <h3 className="differential-title">{item.title}</h3>
                <p className="differential-text">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
