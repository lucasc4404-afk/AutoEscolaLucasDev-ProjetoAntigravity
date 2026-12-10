import { SITE_CONFIG } from '../../config/siteConfig';
import { SteeringWheelIcon } from '../Icons/Icons';
import './BrandLogo.css';

export function BrandLogo({ onClick }) {
  return (
    <a
      href="#inicio"
      className="brand"
      aria-label={`${SITE_CONFIG.brand.name} - Ir para o início`}
      onClick={onClick}
    >
      <span className="brand-mark" aria-hidden="true">
        <SteeringWheelIcon />
      </span>
      <span className="brand-text">
        <span className="brand-name">{SITE_CONFIG.brand.name}</span>
        <span className="brand-tagline">{SITE_CONFIG.brand.tagline}</span>
      </span>
    </a>
  );
}
