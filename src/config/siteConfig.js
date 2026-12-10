/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRALIZADA — AUTO ESCOLA LUCAS DEV (PROJETO DEMONSTRATIVO)
 * ============================================================================
 * Edite este arquivo para adaptar nome, telefone, WhatsApp, e-mail, endereço,
 * serviços, diferenciais e depoimentos para qualquer nova autoescola cliente.
 */

export const SITE_CONFIG = {
  brand: {
    name: 'Auto Escola Lucas Dev',
    tagline: 'Formação de Condutores',
    description:
      'Projeto demonstrativo criado para apresentar uma experiência digital moderna, confiável e orientada à conversão de novos alunos para autoescolas.',
  },

  whatsapp: {
    displayPhone: '(11) 91749-9362',
    rawPhone: '5511917499362',
    defaultMessage: 'Olá! Gostaria de fazer um orçamento para tirar minha CNH.',
  },

  contact: {
    email: 'correa.lucasdeveloper@gmail.com',
    address: 'Seu endereço by LucasDev',
    hours: 'Horário de atendimento (campo editável)',
  },

  navLinks: [
    { id: 'inicio', label: 'Início', href: '#inicio' },
    { id: 'sobre', label: 'Sobre Nós', href: '#sobre' },
    { id: 'servicos', label: 'Serviços', href: '#servicos' },
    { id: 'diferenciais', label: 'Diferenciais', href: '#diferenciais' },
    { id: 'contato', label: 'Contato', href: '#contato' },
  ],

  quickLinks: [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ],

  services: [
    {
      id: 'primeira-habilitacao',
      icon: 'id-card',
      title: 'Primeira Habilitação',
      description: 'Prepare-se para conquistar sua primeira CNH.',
    },
    {
      id: 'categoria-a',
      icon: 'motorcycle',
      title: 'Categoria A',
      description: 'Aprenda a pilotar motocicletas com segurança.',
    },
    {
      id: 'categoria-b',
      icon: 'car',
      title: 'Categoria B',
      description: 'Aprenda a dirigir carros e conquiste sua independência.',
    },
    {
      id: 'adicao-categoria',
      icon: 'plus-circle',
      title: 'Adição de Categoria',
      description: 'Amplie suas possibilidades com uma nova categoria.',
    },
    {
      id: 'aulas-praticas',
      icon: 'steering-wheel',
      title: 'Aulas Práticas',
      description: 'Aprimore suas habilidades ao volante.',
    },
    {
      id: 'reciclagem',
      icon: 'refresh',
      title: 'Reciclagem',
      description: 'Atualize seus conhecimentos e sua responsabilidade no trânsito.',
    },
  ],

  differentials: [
    {
      id: 'instrutores',
      icon: 'instructor',
      title: 'Instrutores qualificados',
      description:
        'Profissionais preparados para ensinar com paciência, clareza e didática.',
    },
    {
      id: 'atendimento',
      icon: 'chat',
      title: 'Atendimento personalizado',
      description:
        'Suporte próximo e transparente para tirar dúvidas em cada fase do processo.',
    },
    {
      id: 'acompanhamento',
      icon: 'shield-check',
      title: 'Aulas práticas com acompanhamento',
      description:
        'Evolução progressiva ao volante com atenção constante ao desempenho do aluno.',
    },
    {
      id: 'seguranca',
      icon: 'safety',
      title: 'Compromisso com a segurança',
      description:
        'Formação voltada à direção defensiva, postura responsável e respeito às leis.',
    },
    {
      id: 'flexibilidade',
      icon: 'clock',
      title: 'Flexibilidade de atendimento',
      description:
        'Organização pensada para conciliar seus horários com a rotina de estudos e trabalho.',
    },
    {
      id: 'preparacao',
      icon: 'pulse',
      title: 'Foco na preparação dos alunos',
      description:
        'Treinamento direcionado para que você chegue seguro aos exames e ao trânsito real.',
    },
  ],

  /**
   * Depoimentos fictícios demonstrativos.
   * Substitua pelos depoimentos reais autorizados pelo cliente quando publicar.
   */
  testimonials: [
    {
      id: 'mariana-silva',
      name: 'Mariana Silva',
      initials: 'MS',
      role: 'Primeira Habilitação • Cat. B',
      quote:
        'Atendimento atencioso desde o primeiro contato pelo WhatsApp. As aulas práticas me deram muita segurança para dirigir com tranquilidade.',
    },
    {
      id: 'rafael-oliveira',
      name: 'Rafael Oliveira',
      initials: 'RO',
      role: 'Habilitação • Cat. A e B',
      quote:
        'Instrutores pacientes e didáticos. Cada etapa do processo foi explicada com clareza, o que tornou tudo mais leve e organizado.',
    },
    {
      id: 'camila-santos',
      name: 'Camila Santos',
      initials: 'CS',
      role: 'Aulas Práticas',
      quote:
        'Eu tinha receio de pegar o trânsito sozinha, mas o acompanhamento personalizado fez toda a diferença para eu ganhar confiança ao volante.',
    },
  ],
};

export function buildWhatsAppUrl(customMessage) {
  const phone = SITE_CONFIG.whatsapp.rawPhone || '5511917499362';
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsapp.defaultMessage
  );
  return `https://wa.me/${phone}?text=${text}`;
}
