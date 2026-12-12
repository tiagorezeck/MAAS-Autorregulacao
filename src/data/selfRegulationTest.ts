import { CatalogTestMeta, LikertOption, LikertQuestion } from '../types/assessment';

export const SELF_REGULATION_META: CatalogTestMeta = {
  id: 'autorregulacao',
  officialName: 'AUTORREGULAÇÃO COMPORTAMENTAL',
  areaId: 'emocional',
  areaLabel: 'Emocional',
  presentationPhrase:
    'Entenda como você administra impulsos, sustenta sua energia, ajusta reações e mantém consistência na prática diante dos desafios.',
  description:
    'Avalia como a pessoa contém impulsos imediatos, protege o foco contra distrações, ajusta comportamentos improdutivos e sustenta persistência e consistência diante de dificuldades emocionais e exigências cotidianas.',
  scopeDisclaimer:
    'Atua de forma complementar a instrumentos emocionais (como DERS e Inteligência Emocional), traduzindo estados internos em autogestão comportamental e executiva. Não fornece diagnóstico clínico.',
  targetAudience: [
    'Profissionais em contextos de alta pressão emocional ou sobrecarga operacional',
    'Participantes em trilhas com DERS e Inteligência Emocional (área Emocional)',
    'Lideranças e especialistas que precisam sustentar autocontrole e consistência de entrega',
  ],
  questionCount: 20,
  estimatedMinutes: 7,
  dimensionsSummary: [
    'Controle de impulsos (4 itens)',
    'Persistência e disciplina (4 itens)',
    'Ajuste comportamental (4 itens)',
    'Controle de distrações (4 itens)',
    'Consistência na execução (4 itens)',
  ],
  licenseCategory: 'C',
};

export const LIKERT_5_OPTIONS: LikertOption[] = [
  { value: 1, label: 'Nunca' },
  { value: 2, label: 'Raramente' },
  { value: 3, label: 'Às vezes' },
  { value: 4, label: 'Frequentemente' },
  { value: 5, label: 'Quase sempre' },
];

export const SELF_REGULATION_INDICATORS = [
  {
    id: 'controle-impulsos',
    name: 'Controle de impulsos',
    shortName: 'Impulsos',
    description: 'Capacidade de conter reações imediatas e reconsiderar antes de agir sob pressão.',
  },
  {
    id: 'persistencia-disciplina',
    name: 'Persistência e disciplina',
    shortName: 'Persistência',
    description: 'Sustentação do esforço em tarefas complexas, longas ou pouco atrativas até a conclusão.',
  },
  {
    id: 'ajuste-comportamental',
    name: 'Ajuste comportamental',
    shortName: 'Ajuste',
    description: 'Capacidade de interromper ações improdutivas e recalibrar a conduta diante de novos sinais.',
  },
  {
    id: 'controle-distracoes',
    name: 'Controle de distrações',
    shortName: 'Distrações',
    description: 'Proteção do foco contra estímulos concorrentes e retomada ágil após interrupções.',
  },
  {
    id: 'consistencia-execucao',
    name: 'Consistência na execução',
    shortName: 'Consistência',
    description: 'Regularidade na entrega de compromissos e manutenção de padrão estável ao longo do tempo.',
  },
] as const;

export const SELF_REGULATION_QUESTIONS: LikertQuestion[] = [
  // Indicador 1: Controle de impulsos
  {
    id: 'ar-ac-01',
    code: 'AR-AC-01',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-impulsos',
    contextLabel: 'Controle de impulsos',
    prompt:
      'Quando percebo que estou prestes a reagir por impulso diante de uma crítica ou contrariedade, consigo interromper minha resposta e reconsiderar minha atitude.',
    reversed: false,
  },
  {
    id: 'ar-ac-02',
    code: 'AR-AC-02',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-impulsos',
    contextLabel: 'Controle de impulsos',
    prompt:
      'Ao receber uma mensagem urgente ou provocativa, aguardo alguns instantes para avaliar os fatos antes de enviar uma resposta definitiva.',
    reversed: false,
  },
  {
    id: 'ar-ac-03',
    code: 'AR-AC-03',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-impulsos',
    contextLabel: 'Controle de impulsos',
    prompt:
      'Sob irritação ou pressa, acabo dizendo ou decidindo algo no calor do momento e depois preciso voltar atrás para corrigir.',
    reversed: true,
  },
  {
    id: 'ar-ac-04',
    code: 'AR-AC-04',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-impulsos',
    contextLabel: 'Controle de impulsos',
    prompt:
      'Quando surge um conflito em reunião, mantenho a escuta sem interromper o interlocutor até concluir meu raciocínio com serenidade.',
    reversed: false,
  },

  // Indicador 2: Persistência e disciplina
  {
    id: 'ar-ac-05',
    code: 'AR-AC-05',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'persistencia-disciplina',
    contextLabel: 'Persistência e disciplina',
    prompt:
      'Quando uma atividade se torna difícil, repetitiva ou demorada, consigo manter o compromisso até concluí-la com a qualidade esperada.',
    reversed: false,
  },
  {
    id: 'ar-ac-06',
    code: 'AR-AC-06',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'persistencia-disciplina',
    contextLabel: 'Persistência e disciplina',
    prompt:
      'Mesmo nos dias em que estou sem disposição inicial, executo as etapas prioritárias do meu planejamento sem depender de motivação momentânea.',
    reversed: false,
  },
  {
    id: 'ar-ac-07',
    code: 'AR-AC-07',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'persistencia-disciplina',
    contextLabel: 'Persistência e disciplina',
    prompt:
      'Quando encontro os primeiros obstáculos técnicos ou burocráticos em uma demanda longa, tendo a deixá-la de lado para focar em tarefas mais fáceis.',
    reversed: true,
  },
  {
    id: 'ar-ac-08',
    code: 'AR-AC-08',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'persistencia-disciplina',
    contextLabel: 'Persistência e disciplina',
    prompt:
      'Sustento hábitos e rotinas que me propus a seguir por semanas consecutivas, mesmo quando a agenda fica mais apertada.',
    reversed: false,
  },

  // Indicador 3: Ajuste comportamental
  {
    id: 'ar-ac-09',
    code: 'AR-AC-09',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'ajuste-comportamental',
    contextLabel: 'Ajuste comportamental',
    prompt:
      'Quando percebo que minha abordagem atual não está produzindo o resultado esperado, interrompo a estratégia e testo uma alternativa prática.',
    reversed: false,
  },
  {
    id: 'ar-ac-10',
    code: 'AR-AC-10',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'ajuste-comportamental',
    contextLabel: 'Ajuste comportamental',
    prompt:
      'Após receber um retorno objetivo apontando uma falha na minha condução, consigo ajustar meu comportamento sem permanecer na defensiva.',
    reversed: false,
  },
  {
    id: 'ar-ac-11',
    code: 'AR-AC-11',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'ajuste-comportamental',
    contextLabel: 'Ajuste comportamental',
    prompt:
      'Mesmo notando que um método de trabalho está gerando atrito ou atraso, insisto nele por hábito até que a situação fique crítica.',
    reversed: true,
  },
  {
    id: 'ar-ac-12',
    code: 'AR-AC-12',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'ajuste-comportamental',
    contextLabel: 'Ajuste comportamental',
    prompt:
      'Quando o contexto de uma reunião ou negociação muda de forma inesperada, adapto minha comunicação e minha postura sem perder o objetivo central.',
    reversed: false,
  },

  // Indicador 4: Controle de distrações
  {
    id: 'ar-ac-13',
    code: 'AR-AC-13',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-distracoes',
    contextLabel: 'Controle de distrações',
    prompt:
      'Mesmo quando surgem tarefas mais interessantes ou novidades imediatas, consigo manter o foco nas prioridades estabelecidas para o dia.',
    reversed: false,
  },
  {
    id: 'ar-ac-14',
    code: 'AR-AC-14',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-distracoes',
    contextLabel: 'Controle de distrações',
    prompt:
      'Ao trabalhar em entregas que exigem concentração contínua, silencio notificações ou organizo o ambiente para reduzir interrupções evitáveis.',
    reversed: false,
  },
  {
    id: 'ar-ac-15',
    code: 'AR-AC-15',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-distracoes',
    contextLabel: 'Controle de distrações',
    prompt:
      'Quando recebo alertas no celular ou na tela durante uma atividade importante, interrompo o que estava fazendo para conferir imediatamente.',
    reversed: true,
  },
  {
    id: 'ar-ac-16',
    code: 'AR-AC-16',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'controle-distracoes',
    contextLabel: 'Controle de distrações',
    prompt:
      'Depois de atender a uma interrupção inevitável no meio de uma tarefa complexa, consigo retomar rapidamente o ponto exato onde parei.',
    reversed: false,
  },

  // Indicador 5: Consistência na execução
  {
    id: 'ar-ac-17',
    code: 'AR-AC-17',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'consistencia-execucao',
    contextLabel: 'Consistência na execução',
    prompt:
      'Entrego etapas intermediárias de projetos dentro dos prazos combinados, evitando concentrar todo o esforço na véspera da entrega final.',
    reversed: false,
  },
  {
    id: 'ar-ac-18',
    code: 'AR-AC-18',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'consistencia-execucao',
    contextLabel: 'Consistência na execução',
    prompt:
      'Mantenho o mesmo padrão de cuidado e verificação na etapa final de uma atividade, mesmo quando o prazo está próximo.',
    reversed: false,
  },
  {
    id: 'ar-ac-19',
    code: 'AR-AC-19',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'consistencia-execucao',
    contextLabel: 'Consistência na execução',
    prompt:
      'Alterno períodos de produção intensa com dias de baixa entrega e acúmulo de pendências básicas sem acompanhamento regular.',
    reversed: true,
  },
  {
    id: 'ar-ac-20',
    code: 'AR-AC-20',
    kind: 'likert',
    dimensionId: 'autorregulacao-comportamental',
    indicatorId: 'consistencia-execucao',
    contextLabel: 'Consistência na execução',
    prompt:
      'Quando assumo um compromisso profissional ou pessoal, acompanho o avanço até o encerramento completo, sem deixar pontas soltas.',
    reversed: false,
  },
];
