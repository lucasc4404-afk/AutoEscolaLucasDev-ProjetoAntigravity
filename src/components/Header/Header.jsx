import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/siteConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { CloseIcon, MenuIcon, WhatsAppIcon } from '../Icons/Icons';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  const waUrl = buildWhatsAppUrl();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);

      const sections = Array.from(
        document.querySelectorAll('main section[id]')
      );
      if (!sections.length) return;

      const scrollPos = window.scrollY + 130;
      let currentId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          currentId = section.id;
        }
      }

      setActiveSection(currentId);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header${isScrolled ? ' is-scrolled' : ''}`}
      id="site-header"
    >
      <div className="container header-inner">
        <BrandLogo onClick={() => setMenuOpen(false)} />

        <nav className="nav-desktop" aria-label="Navegação principal">
          <ul className="nav-links">
            {SITE_CONFIG.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link${activeSection === link.id ? ' is-active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={waUrl}
            className="btn btn--accent btn--sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Faça seu orçamento
          </a>
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          className="menu-toggle"
          id="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-mobile"
          aria-label={
            menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
          }
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        className={`nav-mobile${menuOpen ? ' is-open' : ''}`}
        id="nav-mobile"
        aria-label="Menu móvel"
      >
        {SITE_CONFIG.navLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={`nav-link${activeSection === link.id ? ' is-active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}

        <a
          href={waUrl}
          className="btn btn--accent"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Faça seu orçamento
        </a>
      </nav>
    </header>
  );
}
