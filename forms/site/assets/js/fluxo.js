// Definição declarativa do formulário: perguntas, ramos, validação e score.
// Fonte única: o navegador monta as telas a partir daqui e a API (api/lead.js)
// importa o mesmo arquivo para validar as respostas e calcular o score.
// Para mudar uma pergunta, uma opção ou um peso do score, mude só aqui.

export const INTERESSES = {
  landing_page: 'Landing page',
  site: 'Site',
  sistema: 'Sistema',
  app: 'App',
};

// Sistema e app têm faixas de investimento e perguntas próprias.
const ehProjetoGrande = (interesse) => interesse === 'sistema' || interesse === 'app';

const INICIO = [
  { value: 'Agora', score: 3 },
  { value: 'Em até 30 dias', score: 2 },
  { value: 'Em 1 a 3 meses', score: 1 },
  { value: 'Só estou pesquisando', score: 0 },
];

// Tipos: text, email, tel, textarea, cards (escolha única em cartão),
// chips (escolha única em chip) e chips-multi (várias escolhas).
export const PERGUNTAS = {
  nome: {
    label: 'Nome',
    type: 'text',
    placeholder: 'Como posso te chamar?',
    autocomplete: 'name',
    max: 80,
  },
  whatsapp: {
    label: 'WhatsApp',
    type: 'tel',
    placeholder: '(00) 0 0000-0000',
    autocomplete: 'tel-national',
    max: 20,
  },
  email: {
    label: 'E-mail',
    type: 'email',
    placeholder: 'seu@email.com.br',
    autocomplete: 'email',
    max: 120,
  },
  interesse: {
    label: 'O que você quer construir?',
    type: 'cards',
    cols: 2,
    options: Object.entries(INTERESSES).map(([value, label]) => ({ value, label })),
  },

  tipo_site: {
    label: 'Tipo de site',
    type: 'cards',
    cols: 2,
    options: ['Institucional', 'Venda', 'Apresentação', 'Portfólio', 'E-commerce', 'Link da bio', 'Catálogo fixo', 'Outro'].map((value) => ({ value })),
  },
  oferta: {
    label: 'O que você vende ou oferece?',
    type: 'text',
    placeholder: 'Ex.: moda feminina, vendo pelo Instagram',
    max: 160,
  },
  tem_site: {
    label: 'Você já tem site?',
    type: 'cards',
    options: [
      { value: 'Sim, já tenho', score: 1 },
      { value: 'Tenho, mas está parado', score: 1 },
      { value: 'Ainda não tenho', score: 0 },
    ],
  },
  objetivo_site: {
    label: 'Principal objetivo do site',
    type: 'chips',
    options: [
      { value: 'Receber contatos', score: 1 },
      { value: 'Vender online', score: 1 },
      { value: 'Apresentar a empresa', score: 1 },
      { value: 'Outro', score: 0 },
    ],
  },
  publico: {
    label: 'Qual é o público-alvo?',
    type: 'text',
    placeholder: 'Ex.: mulheres de 25 a 45 anos em Fortaleza',
    max: 160,
  },
  investimento_site: {
    label: 'Qual valor pretende investir no seu site?',
    type: 'cards',
    cols: 2,
    options: [
      { value: 'Até R$ 1.000', score: 0 },
      { value: 'R$ 1.000 a 3.000', score: 2 },
      { value: 'R$ 3.000 a 5.000', score: 3 },
      { value: 'Acima de R$ 5.000', score: 4 },
      { value: 'Ainda não sei', score: 0 },
    ],
  },

  tipo_sistema: {
    label: 'Que tipo de sistema?',
    type: 'cards',
    cols: 2,
    options: [
      { value: 'Painel de gestão', score: 1 },
      { value: 'Área do cliente', score: 1 },
      { value: 'Agendamento ou reservas', score: 1 },
      { value: 'Controle interno', score: 1 },
      { value: 'Plataforma com login', score: 1 },
      { value: 'Outro', score: 0 },
    ],
  },
  tipo_app: {
    label: 'Que tipo de app?',
    type: 'cards',
    cols: 2,
    options: [
      { value: 'Para os meus clientes', score: 1 },
      { value: 'Para a minha equipe', score: 1 },
      { value: 'Loja ou delivery', score: 1 },
      { value: 'Agendamento ou reservas', score: 1 },
      { value: 'Outro', score: 0 },
    ],
  },
  descricao: {
    label: 'O que o sistema precisa fazer?',
    type: 'text',
    placeholder: 'Ex.: controlar agenda, clientes e pagamentos da clínica',
    max: 200,
  },
  usuarios: {
    label: 'Quem vai usar?',
    type: 'chips',
    options: ['Só eu', 'Minha equipe', 'Meus clientes', 'Equipe e clientes'].map((value) => ({ value })),
  },
  plataforma_app: {
    label: 'Onde o app precisa funcionar?',
    type: 'chips',
    options: ['Android e iPhone', 'Só Android', 'Só iPhone', 'Ainda não sei'].map((value) => ({ value })),
  },
  hoje_usa: {
    label: 'Como você resolve isso hoje?',
    type: 'cards',
    options: [
      { value: 'Planilha, papel ou WhatsApp', score: 1 },
      { value: 'Uso outro sistema', score: 1 },
      { value: 'Ainda não resolvo', score: 0 },
    ],
  },
  investimento_sistema: {
    label: 'Qual valor pretende investir no projeto?',
    type: 'cards',
    cols: 2,
    options: [
      { value: 'Até R$ 5.000', score: 0 },
      { value: 'R$ 5.000 a 15.000', score: 2 },
      { value: 'R$ 15.000 a 30.000', score: 3 },
      { value: 'Acima de R$ 30.000', score: 4 },
      { value: 'Ainda não sei', score: 0 },
    ],
  },
  inicio: {
    label: 'Quando você quer começar?',
    type: 'cards',
    options: INICIO,
  },
  extra: {
    label: 'Tem algo mais que eu deva saber?',
    type: 'textarea',
    optional: true,
    placeholder: 'Ex.: já tenho logo e fotos, só falta organizar os textos.',
    max: 600,
  },
};

// Ajustes de texto por ramo, sem duplicar a pergunta.
const em = (id, extra) => ({ id, ...extra });

export const ETAPA_CONTATO = {
  id: 'contato',
  nome: 'contato',
  titulo: ['Me conta quem é ', 'você', '.'],
  sub: 'Leva uns 2 minutos. Eu leio tudo com calma antes de te chamar.',
  campos: [em('nome'), em('whatsapp'), em('email'), em('interesse')],
};

const ULTIMA = (placeholder) => ({
  nome: 'início e envio',
  titulo: ['Quando a gente ', 'começa', '?'],
  sub: 'Última etapa. Depois disso eu te chamo no WhatsApp.',
  campos: [em('inicio'), em('extra', placeholder ? { placeholder } : {})],
});

export const RAMOS = {
  landing_page: [
    {
      id: 'lp_oferta',
      nome: 'oferta',
      titulo: ['O que a página vai ', 'oferecer', '?'],
      sub: 'Uma landing page faz uma coisa só, e faz bem. Me conta qual.',
      campos: [em('oferta', { label: 'O que você quer divulgar na página?', placeholder: 'Ex.: avaliação gratuita na clínica' }), em('tem_site')],
    },
    {
      id: 'lp_objetivo',
      nome: 'objetivo e público',
      titulo: ['Pra quem é a ', 'página', '?'],
      sub: 'Isso define a ordem do que o seu cliente vai ler.',
      campos: [
        em('objetivo_site', { label: 'Principal objetivo da página' }),
        em('publico'),
        em('investimento_site', { label: 'Qual valor pretende investir na landing page?' }),
      ],
    },
    { id: 'lp_inicio', ...ULTIMA('Ex.: já tenho os textos e as fotos do produto.') },
  ],

  site: [
    {
      id: 'site_tipo',
      nome: 'tipo e oferta',
      titulo: ['Que tipo de ', 'site', '?'],
      sub: 'Escolha o que mais se parece com o que você imagina.',
      campos: [em('tipo_site'), em('oferta'), em('tem_site')],
    },
    {
      id: 'site_objetivo',
      nome: 'objetivo e público',
      titulo: ['Pra que o site vai ', 'servir', '?'],
      sub: 'Isso define a ordem do que o seu cliente vai ler.',
      campos: [em('objetivo_site', { label: 'Principal objetivo' }), em('publico'), em('investimento_site')],
    },
    { id: 'site_inicio', ...ULTIMA() },
  ],

  sistema: [
    {
      id: 'sistema_tipo',
      nome: 'tipo e função',
      titulo: ['Que tipo de ', 'sistema', '?'],
      sub: 'Escolha o que mais se parece com o que você imagina.',
      campos: [em('tipo_sistema'), em('descricao'), em('usuarios')],
    },
    {
      id: 'sistema_hoje',
      nome: 'negócio e investimento',
      titulo: ['Como funciona ', 'hoje', '?'],
      sub: 'Entender a rotina atual me ajuda a desenhar o sistema certo.',
      campos: [
        em('oferta', { label: 'Qual é o seu negócio?', placeholder: 'Ex.: clínica de estética com 3 profissionais' }),
        em('hoje_usa'),
        em('investimento_sistema'),
      ],
    },
    { id: 'sistema_inicio', ...ULTIMA('Ex.: hoje controlo tudo numa planilha e perco horários.') },
  ],

  app: [
    {
      id: 'app_tipo',
      nome: 'tipo e função',
      titulo: ['Que tipo de ', 'app', '?'],
      sub: 'Escolha o que mais se parece com o que você imagina.',
      campos: [
        em('tipo_app'),
        em('descricao', { label: 'O que o app precisa fazer?', placeholder: 'Ex.: o cliente agenda horário e recebe lembrete' }),
        em('plataforma_app'),
      ],
    },
    {
      id: 'app_hoje',
      nome: 'negócio e investimento',
      titulo: ['Como funciona ', 'hoje', '?'],
      sub: 'Entender a rotina atual me ajuda a desenhar o app certo.',
      campos: [
        em('oferta', { label: 'Qual é o seu negócio?', placeholder: 'Ex.: delivery de marmitas no centro' }),
        em('hoje_usa'),
        em('investimento_sistema'),
      ],
    },
    { id: 'app_inicio', ...ULTIMA('Ex.: já tenho a identidade visual e uma ideia das telas.') },
  ],
};

export const isInteresse = (value) => Object.hasOwn(INTERESSES, value);

// Etapas completas do ramo (a etapa de contato é sempre a primeira).
export function etapas(interesse) {
  return [ETAPA_CONTATO, ...(RAMOS[interesse] || [])];
}

// Antes da escolha o contador mostra o ramo do foco (site, 4 etapas), como nas telas.
export const totalEtapas = (interesse) => etapas(isInteresse(interesse) ? interesse : 'site').length;

// Pergunta com os ajustes da etapa aplicados.
export const pergunta = (campo) => ({ ...PERGUNTAS[campo.id], ...campo });

// Campos de resposta (sem os de contato) que valem para o ramo.
export function camposDoRamo(interesse) {
  const ids = new Set();
  (RAMOS[interesse] || []).forEach((etapa) => etapa.campos.forEach((campo) => ids.add(campo.id)));
  return [...ids];
}

// --------------------------------------------------------------------------
// Validação (mesmas mensagens no navegador e no servidor)
// --------------------------------------------------------------------------

export const soDigitos = (value) => String(value || '').replace(/\D/g, '');

// Aceita celular (11 dígitos, começando com 9) e fixo (10 dígitos, começando de 2 a 5), com DDD válido.
const ehFixo = (digits) => digits.length === 10 && /[2-5]/.test(digits[2]);

export function whatsappValido(value) {
  const digits = soDigitos(value);
  if (Number(digits.slice(0, 2)) < 11) return false;
  return ehFixo(digits) || (digits.length === 11 && digits[2] === '9');
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MENSAGENS = {
  nome: 'Me conta como posso te chamar.',
  whatsapp: 'Faltou um número no WhatsApp, confere pra mim?',
  whatsappInvalido: 'Esse WhatsApp parece incompleto, confere o DDD pra mim?',
  email: 'Faltou o seu e-mail, confere pra mim?',
  emailInvalido: 'Esse e-mail parece incompleto, confere pra mim?',
  escolha: 'Escolhe uma opção pra eu seguir.',
  multi: 'Marca pelo menos uma opção.',
  texto: 'Conta rapidinho, uma frase já ajuda.',
  longo: 'Esse texto passou do tamanho, dá pra resumir?',
  consentimento: 'Pra enviar, preciso que você concorde com o contato.',
};

// Retorna a mensagem de erro do campo ou '' se estiver tudo certo.
export function validarCampo(id, value) {
  const q = PERGUNTAS[id];
  if (!q) return MENSAGENS.escolha;

  if (q.type === 'chips-multi') {
    if (!Array.isArray(value) || !value.length) return MENSAGENS.multi;
    const allowed = new Set(q.options.map((o) => o.value));
    return value.every((v) => allowed.has(v)) ? '' : MENSAGENS.multi;
  }

  if (q.options) {
    return q.options.some((o) => o.value === value) ? '' : MENSAGENS.escolha;
  }

  const text = typeof value === 'string' ? value.trim() : '';
  if (text.length > q.max) return MENSAGENS.longo;

  if (id === 'whatsapp') {
    const digits = soDigitos(text);
    if (!digits) return MENSAGENS.whatsapp;
    // Celular com 10 dígitos: faltou um número (é o caso da tela de erro).
    if (digits.length < 10 || (digits.length === 10 && !ehFixo(digits))) return MENSAGENS.whatsapp;
    return whatsappValido(digits) ? '' : MENSAGENS.whatsappInvalido;
  }
  if (id === 'email') {
    if (!text) return MENSAGENS.email;
    return EMAIL.test(text) ? '' : MENSAGENS.emailInvalido;
  }
  if (q.optional) return '';
  if (text.length < 2) return id === 'nome' ? MENSAGENS.nome : MENSAGENS.texto;
  return '';
}

// --------------------------------------------------------------------------
// Score (0 a 9), calculado no servidor
// --------------------------------------------------------------------------
// Investimento: valor pretendido (faixas de LP e site, ou de sistema e app), 0 a 4.
// Início: 0 a 3. Já tem site ou já resolve de algum jeito: +1. Objetivo ou tipo claro (fora "Outro"): +1.
// 5 ou mais: chamar no mesmo dia.

const pontos = (id, value) => {
  const option = PERGUNTAS[id].options.find((o) => o.value === value);
  return option && option.score ? option.score : 0;
};

// Campo que define o objetivo do lead em cada ramo (também vai para a coluna "objetivo").
export const campoObjetivo = (interesse) => ({ sistema: 'tipo_sistema', app: 'tipo_app' })[interesse] || 'objetivo_site';

export function calcularScore(interesse, respostas) {
  const r = respostas || {};
  const grande = ehProjetoGrande(interesse);
  let score = 0;

  score += grande ? pontos('investimento_sistema', r.investimento_sistema) : pontos('investimento_site', r.investimento_site);
  score += pontos('inicio', r.inicio);
  score += grande ? pontos('hoje_usa', r.hoje_usa) : pontos('tem_site', r.tem_site);
  score += pontos(campoObjetivo(interesse), r[campoObjetivo(interesse)]);

  return Math.min(9, score);
}
