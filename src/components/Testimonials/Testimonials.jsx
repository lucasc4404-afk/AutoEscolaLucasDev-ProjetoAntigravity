import { useRef } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { StarIcon } from '../Icons/Icons';
import './Testimonials.css';

export function Testimonials() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      className="section section--soft"
      id="depoimentos"
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Depoimentos</span>
          <h2 className="section-title">Experiências que geram confiança</h2>
          <p className="section-subtitle">
            Veja como os depoimentos de alunos fortalecem a credibilidade da sua
            autoescola na página.
          </p>
          <div className="demo-badge-note">
            Conteúdo fictício demonstrativo • Facilmente editável em
            src/config/siteConfig.js
          </div>
        </div>

        <div className="testimonials-grid" id="testimonials-grid">
          {SITE_CONFIG.testimonials.map((item, index) => (
            <article
              className="testimonial-card reveal"
              key={item.id}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div>
                <div
                  className="testimonial-stars"
                  aria-label="Avaliação demonstrativa de 5 estrelas"
                >
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="testimonial-author">
                <div className="testimonial-author-info">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {item.initials}
                  </div>
                  <div>
                    <div className="testimonial-name">{item.name}</div>
                    <div className="testimonial-role">{item.role}</div>
                  </div>
                </div>
                <span className="testimonial-demo-tag">Exemplo</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
