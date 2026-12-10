import { useEffect } from 'react';

/**
 * Observa todos os elementos com a classe `.reveal` dentro de um container
 * e aplica `.is-visible` suavemente quando entram na área visível da tela.
 */
export function useScrollReveal(containerRef) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return;

    const elements = root.classList.contains('reveal')
      ? [root, ...root.querySelectorAll('.reveal')]
      : Array.from(root.querySelectorAll('.reveal'));

    if (!elements.length) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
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

    return () => observer.disconnect();
  }, [containerRef]);
}
