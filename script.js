/**
 * ============================================================================
 * SCRIPT PRINCIPAL — AUTO ESCOLA LUCAS DEV (VANILLA JAVASCRIPT)
 * ============================================================================
 * 1. SITE_CONFIG: Centraliza marca, WhatsApp, contato e depoimentos editáveis.
 * 2. Interações: Menu hambúrguer mobile, destaque da seção ativa no scroll,
 *    animações de entrada (IntersectionObserver) e geração dos links de WhatsApp.
 */

'use strict';

/* ==========================================================================
   1. CONFIGURAÇÃO CENTRALIZADA (FÁCIL DE EDITAR PARA NOVOS CLIENTES)
   ========================================================================== */
const SITE_CONFIG = {
  brand: {
    name: 'Auto Escola Lucas Dev',
    tagline: 'Formação de Condutores',
    description:
      'Projeto demonstrativo criado para apresentar uma experiência digital moderna, confiável e orientada à conversão de novos alunos para autoescolas.',
  },

  whatsapp: {
    displayPhone: '(11) 91749-9362',
    rawPhone: '5511917499362',
    defaultMessage:
      'Olá! Gostaria de fazer um orçamento para tirar minha CNH.',
  },

  contact: {
    emailPlaceholder: 'correa.lucasdeveloper@gmail.com',
    addressPlaceholder: 'Seu endereço by LucasDev',
    hoursPlaceholder: 'Horário de atendimento (campo editável)',
  },

  /**
   * Depoimentos fictícios demonstrativos.
   * Substitua pelos depoimentos reais autorizados pelo cliente quando publicar.
   */
  testimonials: [
    {
      name: 'Mariana Silva',
      initials: 'MS',
      role: 'Primeira Habilitação • Cat. B',
      quote:
        'Atendimento atencioso desde o primeiro contato pelo WhatsApp. As aulas práticas me deram muita segurança para dirigir com tranquilidade.',
    },
    {
      name: 'Rafael Oliveira',
      initials: 'RO',
      role: 'Habilitação • Cat. A e B',
      quote:
        'Instrutores pacientes e didáticos. Cada etapa do processo foi explicada com clareza, o que tornou tudo mais leve e organizado.',
    },
    {
      name: 'Camila Santos',
      initials: 'CS',
      role: 'Aulas Práticas',
      quote:
        'Eu tinha receio de pegar o trânsito sozinha, mas o acompanhamento personalizado fez toda a diferença para eu ganhar confiança ao volante.',
    },
  ],
};

/* ==========================================================================
   2. FUNÇÕES AUXILIARES E INICIALIZAÇÃO
   ========================================================================== */
(function () {
  function buildWhatsAppUrl() {
    const phone = SITE_CONFIG.whatsapp?.rawPhone || '5511917499362';
    const text = encodeURIComponent(
      SITE_CONFIG.whatsapp?.defaultMessage ||
        'Olá! Gostaria de fazer um orçamento para tirar minha CNH.'
    );
    return `https://wa.me/${phone}?text=${text}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Aplica os dados de SITE_CONFIG nos elementos marcados do HTML.
   */
  function applySiteConfig() {
    const waUrl = buildWhatsAppUrl();

    document.querySelectorAll('[data-wa-link]').forEach((el) => {
      el.setAttribute('href', waUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    const textBindings = [
      ['phone', SITE_CONFIG.whatsapp?.displayPhone],
      ['brand-name', SITE_CONFIG.brand?.name],
      ['brand-tagline', SITE_CONFIG.brand?.tagline],
      ['brand-description', SITE_CONFIG.brand?.description],
      ['email', SITE_CONFIG.contact?.emailPlaceholder],
      ['address', SITE_CONFIG.contact?.addressPlaceholder],
      ['hours', SITE_CONFIG.contact?.hoursPlaceholder],
    ];

    textBindings.forEach(([key, value]) => {
      if (!value) return;
      document.querySelectorAll(`[data-config="${key}"]`).forEach((el) => {
        el.textContent = value;
        if (key === 'email' && el.tagName === 'A') {
          el.setAttribute('href', `mailto:${value}`);
        }
      });
    });

    const testimonialsContainer = document.getElementById('testimonials-grid');
    if (testimonialsContainer && Array.isArray(SITE_CONFIG.testimonials)) {
      const starSvg =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

      testimonialsContainer.innerHTML = SITE_CONFIG.testimonials
        .map(
          (item, index) => `
          <article class="testimonial-card reveal" style="transition-delay: ${index * 80}ms;">
            <div>
              <div class="testimonial-stars" aria-label="Avaliação demonstrativa de 5 estrelas">
                ${starSvg.repeat(5)}
              </div>
              <p class="testimonial-quote">"${escapeHtml(item.quote)}"</p>
            </div>
            <div class="testimonial-author">
              <div class="testimonial-author-info">
                <div class="testimonial-avatar" aria-hidden="true">${escapeHtml(item.initials)}</div>
                <div>
                  <div class="testimonial-name">${escapeHtml(item.name)}</div>
                  <div class="testimonial-role">${escapeHtml(item.role)}</div>
                </div>
              </div>
              <span class="testimonial-demo-tag">Exemplo</span>
            </div>
          </article>
        `
        )
        .join('');
    }
  }

  /**
   * Controla abertura e fechamento do menu hambúrguer em dispositivos móveis.
   */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('nav-mobile');
    if (!toggleBtn || !mobileNav) return;

    const iconMenu = toggleBtn.querySelector('[data-icon="menu"]');
    const iconClose = toggleBtn.querySelector('[data-icon="close"]');

    function setOpen(isOpen) {
      mobileNav.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
      if (iconMenu && iconClose) {
        iconMenu.style.display = isOpen ? 'none' : 'block';
        iconClose.style.display = isOpen ? 'block' : 'none';
      }
    }

    toggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const currentlyOpen = mobileNav.classList.contains('is-open');
      setOpen(!currentlyOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        mobileNav.classList.contains('is-open') &&
        !mobileNav.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /**
   * Destaca o cabeçalho e o link da seção visível durante a rolagem.
   */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);

      const scrollPos = window.scrollY + 130;
      let activeId = sections[0]?.id || '';

      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          activeId = section.id;
        }
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${activeId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /**
   * Animações suaves de entrada ao rolar a página.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /**
   * Atualiza automaticamente o ano exibido no rodapé.
   */
  function updateCopyrightYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applySiteConfig();
    initMobileMenu();
    initHeaderScroll();
    initScrollReveal();
    updateCopyrightYear();
  });
})();
