import heroCarImg from '../../assets/images/hero-car.jpg';
import { buildWhatsAppUrl } from '../../config/siteConfig';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '../Icons/Icons';
import './Hero.css';

export function Hero() {
  const waUrl = buildWhatsAppUrl();

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" aria-hidden="true">
        <img
          src={heroCarImg}
          alt="Carro moderno de autoescola estacionado em avenida arborizada"
          width="1600"
          height="900"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheckIcon />
            Formação de Condutores • Categorias A e B
          </div>

          <h1 className="hero-title">
            Sua liberdade começa com a <span>primeira marcha!</span>
          </h1>

          <p className="hero-subtitle">
            Conquiste sua CNH com confiança, segurança e o acompanhamento de
            profissionais preparados para ajudar você em cada etapa.
          </p>

          <div className="hero-actions">
            <a href="#servicos" className="btn btn--accent btn--lg">
              Quero tirar minha CNH
              <ArrowRightIcon />
            </a>

            <a
              href={waUrl}
              className="btn btn--whatsapp btn--lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Fale conosco pelo WhatsApp
            </a>
          </div>

          <div className="hero-highlights">
            <div className="hero-highlight-item">
              <CheckCircleIcon />
              <span>Aulas teóricas e práticas</span>
            </div>
            <div className="hero-highlight-item">
              <CheckCircleIcon />
              <span>Instrutores preparados</span>
            </div>
            <div className="hero-highlight-item">
              <CheckCircleIcon />
              <span>Atendimento ágil via WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
