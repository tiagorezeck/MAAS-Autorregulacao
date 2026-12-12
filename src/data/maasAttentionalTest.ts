import { CatalogTestMeta, LikertOption, LikertQuestion } from '../types/assessment';

export const MAAS_ATTENTIONAL_META: CatalogTestMeta = {
  id: 'maas-atencional',
  officialName: 'CONSCIÊNCIA ATENCIONAL (Base MAAS)',
  areaId: 'mentalidade',
  areaLabel: 'Mentalidade',
  presentationPhrase:
    'Perceba o quanto você mantém presença atenta no momento atual ou opera no piloto automático no dia a dia.',
  description:
    'Subescala autoral Consciência Atencional COMET, fundamentada no construto da Mindful Attention Awareness Scale (MAAS — Brown & Ryan, 2003). Avalia atenção plena cotidiana, identificação de automatismos, foco em conversas e percepção precoce de distrações e erros.',
  scopeDisclaimer:
    'Utiliza 15 itens autorais da COMET sem reproduzir itens protegidos da MAAS original e sem aplicar normas da escala original de 6 pontos. Não constitui diagnóstico clínico.',
  targetAudience: [
    'Profissionais em programas de autoconhecimento e clareza mental (área Mentalidade)',
    'Pessoas que desejam identificar padrões de piloto automático e dispersão cotidiana',
    'Complemento direto para instrumentos de Sabotadores, Mentalidade de Crescimento e Inteligência Emocional',
  ],
  questionCount: 15,
  estimatedMinutes: 5,
  dimensionsSummary: [
    'Consciência Atencional COMET — Base Conceitual MAAS (15 itens em 7 focos)',
  ],
  licenseCategory: 'C',
};

export const MAAS_LIKERT_5_OPTIONS: LikertOption[] = [
  { value: 1, label: 'Nunca' },
  { value: 2, label: 'Raramente' },
  { value: 3, label: 'Às vezes' },
  { value: 4, label: 'Frequentemente' },
  { value: 5, label: 'Quase sempre' },
];

export const MAAS_FACETS = [
  {
    id: 'atencao-atividades',
    name: 'Atenção durante atividades',
  },
  {
    id: 'momento-presente',
    name: 'Percepção do momento presente',
  },
  {
    id: 'comportamentos-automaticos',
    name: 'Redução de piloto automático',
  },
  {
    id: 'controle-dispersao',
    name: 'Percepção de distrações',
  },
  {
    id: 'percepcao-erros',
    name: 'Percepção de erros em tempo real',
  },
  {
    id: 'atencao-conversas',
    name: 'Atenção durante conversas',
  },
  {
    id: 'consciencia-acoes',
    name: 'Consciência das próprias ações',
  },
] as const;

export const MAAS_ATTENTIONAL_QUESTIONS: LikertQuestion[] = [
  {
    id: 'ar-ca-01',
    code: 'MAAS-COMET-01',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'atencao-atividades',
    contextLabel: 'Atenção durante atividades',
    prompt:
      'Ao realizar uma tarefa rotineira no trabalho, percebo que cheguei ao final sem lembrar claramente das etapas que executei.',
    reversed: true,
  },
  {
    id: 'ar-ca-02',
    code: 'MAAS-COMET-02',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'momento-presente',
    contextLabel: 'Percepção do momento presente',
    prompt:
      'Enquanto executo uma atividade que exige cuidado, minha mente permanece presa a preocupações sobre o que vem depois ou ao que já aconteceu.',
    reversed: true,
  },
  {
    id: 'ar-ca-03',
    code: 'MAAS-COMET-03',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'percepcao-erros',
    contextLabel: 'Percepção de erros',
    prompt:
      'Quando cometo um deslize operacional ou de comunicação, noto o desvio no momento em que ocorre, antes que gere retrabalho maior.',
    reversed: false,
  },
  {
    id: 'ar-ca-04',
    code: 'MAAS-COMET-04',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'comportamentos-automaticos',
    contextLabel: 'Comportamentos automáticos',
    prompt:
      'Abro mensagens, planilhas ou aplicativos por hábito automático, sem ter definido antes o que exatamente precisava verificar.',
    reversed: true,
  },
  {
    id: 'ar-ca-05',
    code: 'MAAS-COMET-05',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'controle-dispersao',
    contextLabel: 'Distração',
    prompt:
      'Durante a leitura de um documento ou instrução importante, preciso reler o mesmo trecho porque minha atenção se dispersou no meio do caminho.',
    reversed: true,
  },
  {
    id: 'ar-ca-06',
    code: 'MAAS-COMET-06',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'atencao-atividades',
    contextLabel: 'Atenção durante atividades',
    prompt:
      'Consigo acompanhar minhas tarefas passo a passo mantendo clareza sobre o que estou fazendo naquele exato instante.',
    reversed: false,
  },
  {
    id: 'ar-ca-07',
    code: 'MAAS-COMET-07',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'atencao-conversas',
    contextLabel: 'Atenção durante conversas',
    prompt:
      'Em reuniões ou conversas individuais, percebo que deixei de ouvir parte do que a outra pessoa disse porque já estava formulando minha resposta ou pensando em outra demanda.',
    reversed: true,
  },
  {
    id: 'ar-ca-08',
    code: 'MAAS-COMET-08',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'consciencia-acoes',
    contextLabel: 'Consciência das próprias ações',
    prompt:
      'Só percebo que meu tom de voz ou minha postura ficou tenso depois que a conversa ou o episódio já terminou.',
    reversed: true,
  },
  {
    id: 'ar-ca-09',
    code: 'MAAS-COMET-09',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'momento-presente',
    contextLabel: 'Percepção do momento presente',
    prompt:
      'Noto rapidamente sinais físicos ou mentais de cansaço e sobrecarga enquanto ainda estou trabalhando, antes de chegar à exaustão.',
    reversed: false,
  },
  {
    id: 'ar-ca-10',
    code: 'MAAS-COMET-10',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'controle-dispersao',
    contextLabel: 'Distração',
    prompt:
      'Começo uma atividade planejada e, minutos depois, descubro que estou envolvido em outra tarefa secundária sem ter notado a troca.',
    reversed: true,
  },
  {
    id: 'ar-ca-11',
    code: 'MAAS-COMET-11',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'atencao-atividades',
    contextLabel: 'Atenção durante atividades',
    prompt:
      'Faço deslocamentos, refeições ou pausas no dia a dia no piloto automático, mal reparando no ambiente ou nas sensações do momento.',
    reversed: true,
  },
  {
    id: 'ar-ca-12',
    code: 'MAAS-COMET-12',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'atencao-conversas',
    contextLabel: 'Atenção durante conversas',
    prompt:
      'Quando alguém expõe um ponto de vista diferente do meu, consigo escutar até o fim mantendo atenção real ao que está sendo comunicado.',
    reversed: false,
  },
  {
    id: 'ar-ca-13',
    code: 'MAAS-COMET-13',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'comportamentos-automaticos',
    contextLabel: 'Comportamentos automáticos',
    prompt:
      'Respondo a solicitações ou imprevistos seguindo padrões repetitivos de pressa, sem notar no momento que havia uma forma mais calma de conduzir.',
    reversed: true,
  },
  {
    id: 'ar-ca-14',
    code: 'MAAS-COMET-14',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'percepcao-erros',
    contextLabel: 'Percepção de erros',
    prompt:
      'Envio mensagens, e-mails ou entregas com pequenos erros de atenção que só identifico quando outra pessoa aponta ou horas depois.',
    reversed: true,
  },
  {
    id: 'ar-ca-15',
    code: 'MAAS-COMET-15',
    kind: 'likert',
    dimensionId: 'consciencia-atencional',
    indicatorId: 'consciencia-acoes',
    contextLabel: 'Consciência das próprias ações',
    prompt:
      'Antes de iniciar um bloco de trabalho ou uma conversa difícil, percebo com clareza qual é o meu estado emocional e o que pretendo alcançar.',
    reversed: false,
  },
];
