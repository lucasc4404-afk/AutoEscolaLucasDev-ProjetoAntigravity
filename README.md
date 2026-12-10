# Auto Escola Lucas Dev — Projeto em HTML5, CSS3 e JavaScript Puro

Site institucional comercial responsivo desenvolvido exclusivamente com **HTML5**, **CSS3** e **JavaScript puro (Vanilla JS)**, pronto para abrir diretamente no navegador ou publicar em qualquer hospedagem estática.

## Estrutura do Projeto

- `index.html` — Estrutura semântica HTML5 e acessibilidade (Cabeçalho fixo, Hero, Sobre Nós, Serviços, Diferenciais, CTA de Orçamento, Depoimentos demonstrativos, Contato e Rodapé).
- `style.css` — Design completo em CSS3 com variáveis de marca (`:root`), animações, hover effects e responsividade via CSS Media Queries.
- `script.js` — Configuração centralizada (`SITE_CONFIG`) e interações em Vanilla JS (menu hambúrguer mobile, destaque da seção ativa no scroll, reveal ao rolar e links do WhatsApp).
- `assets/` — Pasta de recursos visuais (`assets/images/hero-car.jpg` e `assets/images/about-instructor.jpg`).

## Como Personalizar para um Novo Cliente

1. **Cores e Tipografia**: Edite as variáveis no topo de `style.css` (`--color-primary`, `--color-primary-dark`, `--color-accent`, etc.).
2. **Nome, WhatsApp, Contato e Depoimentos**: Edite o objeto `SITE_CONFIG` no topo de `script.js`.
3. **Logotipo e Fotos**: Substitua o SVG `.brand-mark` no `index.html` pelo logotipo do cliente e troque as imagens em `assets/images/`.
4. **Textos e Serviços**: Ajuste diretamente as seções comentadas em `index.html`.
