// Configuração única da landing page. Para mudar contato ou destino, edite aqui.

export const CONFIG = {
  // WhatsApp com DDI + DDD, só números.
  whatsapp: '5585994249599',

  // Formulário em etapas (forms/site, projeto Vercel contatothalyta).
  // Só o botão da seção do formulário (#diagnostico) abre este endereço, com ?interesse= do card
  // marcado, as UTMs recebidas e pagina_origem=landing_page. Os outros botões levam a essa seção.
  // Vazio = o botão da seção abre o WhatsApp com a mensagem do interesse.
  formUrl: 'https://contato.thalyta.click/',

  // IDs de medição. Vazio = a tag não carrega.
  gaId: '',
  metaPixelId: '',
};

export const WHATSAPP_MESSAGES = {
  default: 'Oi, Thalyta! Vim pelo site e quero conversar sobre o meu projeto.',
  landing_page: 'Oi, Thalyta! Vim pelo site e quero meu diagnóstico para uma landing page.',
  site: 'Oi, Thalyta! Vim pelo site e quero meu diagnóstico para um site.',
  sistema: 'Oi, Thalyta! Vim pelo site e quero meu diagnóstico para um sistema.',
  app: 'Oi, Thalyta! Vim pelo site e quero meu diagnóstico para um app.',
};

export const isConfigured = (value) => Boolean(value) && !value.includes('{{');
