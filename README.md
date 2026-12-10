# Auto Escola Lucas Dev — Projeto em React + Vite

Site institucional comercial responsivo desenvolvido com **React (JavaScript)** e **Vite**, preservando integralmente a identidade visual, responsividade e integração com WhatsApp do projeto original.

## Estrutura do Projeto

- `public/favicon.svg` — Ícone da aplicação.
- `src/assets/images/` — Imagens principais (`hero-car.jpg` e `about-instructor.jpg`).
- `src/config/siteConfig.js` — Configuração centralizada de marca, WhatsApp, contato, serviços, diferenciais e depoimentos demonstrativos.
- `src/hooks/useScrollReveal.js` — Hook de animação suave ao rolar a página (`IntersectionObserver`).
- `src/styles/variables.css` & `src/styles/global.css` — Tokens de design (azul-escuro, amarelo e branco), estilos globais e botões.
- `src/components/` — Componentes independentes por seção (`Header`, `Hero`, `About`, `Services`, `Differentials`, `CtaBanner`, `Testimonials`, `Contact`, `Footer`, `WhatsAppFloat`, `BrandLogo`, `Icons`), cada um com seu CSS dedicado.
- `src/pages/HomePage.jsx` — Composição principal da página inicial.
- `src/App.jsx` & `src/main.jsx` — Entrada da aplicação React.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Como Personalizar para um Novo Cliente

1. **Cores e Tipografia**: Edite as variáveis em `src/styles/variables.css`.
2. **Nome, WhatsApp, Contato, Serviços, Diferenciais e Depoimentos**: Edite `SITE_CONFIG` em `src/config/siteConfig.js`.
3. **Imagens**: Substitua os arquivos em `src/assets/images/`.
