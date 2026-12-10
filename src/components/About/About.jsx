import { useRef } from 'react';
import aboutInstructorImg from '../../assets/images/about-instructor.jpg';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ArrowRightIcon, CheckIcon, SteeringWheelIcon } from '../Icons/Icons';
import './About.css';

const ABOUT_PILLARS = [
  'Ensino claro e didático desde a primeira aula',
  'Orientação completa sobre documentação e etapas da CNH',
  'Foco total em segurança e tranquilidade ao volante',
];

export function About() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section className="section" id="sobre" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-media reveal">
            <div className="about-image-frame">
              <img
                src={aboutInstructorImg}
                alt="Instrutor orientando aluno ao volante durante aula prática de direção"
                width="1200"
                height="900"
                loading="lazy"
              />
            </div>

            <div className="about-floating-card">
              <div className="about-floating-icon" aria-hidden="true">
                <SteeringWheelIcon />
              </div>
              <div>
                <strong>Direção com Confiança</strong>
                <span>Acompanhamento em cada etapa</span>
              </div>
            </div>
          </div>

          <div className="about-content reveal">
            <span className="section-eyebrow">Sobre Nós</span>
            <h2 className="section-title">
              Muito mais que ensinar a dirigir, preparamos você para a vida!
            </h2>
            <p className="about-text">
              Na Auto Escola Lucas Dev, acreditamos que conquistar a habilitação é
              o primeiro passo para novas oportunidades. Nosso compromisso é
              oferecer uma experiência de aprendizado segura, eficiente e
              tranquila, preparando nossos alunos para enfrentar o trânsito com
              responsabilidade e confiança.
            </p>

            <div className="about-pillars">
              {ABOUT_PILLARS.map((pillar) => (
                <div className="about-pillar" key={pillar}>
                  <span className="about-pillar-icon" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <a href="#servicos" className="btn btn--accent">
              Conhecer nossos serviços
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
