import { AssessmentQuestion, CatalogTestMeta } from '../types/assessment';

export const LEADERSHIP_META: CatalogTestMeta = {
  id: 'competencias-lideranca',
  officialName: 'COMPETÊNCIAS DE LIDERANÇA',
  areaId: 'comportamento',
  areaLabel: 'Comportamento',
  presentationPhrase:
    'Descubra como você pensa, decide, assume responsabilidades e conduz pessoas.',
  description:
    'Avalia como a pessoa organiza o pensamento, toma decisões, assume responsabilidades e conduz pessoas para alcançar objetivos e resultados.',
  scopeDisclaimer:
    'Este instrumento mapeia comportamentos observáveis e critérios decisórios atuais. Não constitui avaliação neuropsicológica nem determina, isoladamente, aptidão ou inaptidão para liderar.',
  targetAudience: [
    'Empresários, diretores, gestores, coordenadores e supervisores',
    'Líderes de times e especialistas com atuação transversal por influência',
    'Profissionais com potencial para assumir posições de liderança',
  ],
  questionCount: 48,
  estimatedMinutes: 16,
  dimensionsSummary: [
    'Gestão Cognitiva (12 itens)',
    'Inteligência Decisória (12 itens)',
    'Autoria e Responsabilidade (12 itens)',
    'Gestão de Pessoas (12 itens)',
  ],
  licenseCategory: 'C',
};

export interface LeadershipDimensionMeta {
  id: 'gestao-cognitiva' | 'inteligencia-decisoria' | 'autoria-responsabilidade' | 'gestao-pessoas';
  name: string;
  shortName: string;
  theoreticalBasis: string;
  indicators: {
    id: string;
    name: string;
    shortName: string;
  }[];
}

export const LEADERSHIP_DIMENSIONS: LeadershipDimensionMeta[] = [
  {
    id: 'gestao-cognitiva',
    name: 'Gestão Cognitiva',
    shortName: 'Gestão Cognitiva',
    theoreticalBasis: 'Funções Executivas aplicadas à gestão (planejamento, memória operacional, flexibilidade e controle inibitório).',
    indicators: [
      { id: 'planejamento-priorizacao', name: 'Planejamento e Priorização', shortName: 'Priorização' },
      { id: 'memoria-monitoramento', name: 'Memória Operacional e Monitoramento', shortName: 'Monitoramento' },
      { id: 'flexibilidade-inibicao', name: 'Flexibilidade Cognitiva e Controle Inibitório', shortName: 'Flexibilidade' },
    ],
  },
  {
    id: 'inteligencia-decisoria',
    name: 'Inteligência Decisória',
    shortName: 'Inteligência Decisória',
    theoreticalBasis: 'Teoria do Duplo Processo (Kahneman) e reflexão analítica sobre primeiras impressões (inspiração conceitual no CRT).',
    indicators: [
      { id: 'equilibrio-intuicao-analise', name: 'Equilíbrio Intuição e Análise', shortName: 'Intuição/Análise' },
      { id: 'avaliacao-riscos', name: 'Avaliação de Riscos e Consequências', shortName: 'Riscos' },
      { id: 'decisao-incerteza', name: 'Decisão sob Incerteza', shortName: 'Incerteza' },
    ],
  },
  {
    id: 'autoria-responsabilidade',
    name: 'Autoria e Responsabilidade',
    shortName: 'Autoria',
    theoreticalBasis: 'Lócus de Controle maduro (Rotter, 1966): responsabilização sobre fatores controláveis com leitura realista de limites externos.',
    indicators: [
      { id: 'acao-controlaveis', name: 'Ação sobre Fatores Controláveis', shortName: 'Fatores Controláveis' },
      { id: 'aprendizado-erros', name: 'Aprendizado com Erros', shortName: 'Aprendizado' },
      { id: 'realismo-contextual', name: 'Autonomia com Realismo Contextual', shortName: 'Realismo' },
    ],
  },
  {
    id: 'gestao-pessoas',
    name: 'Gestão de Pessoas',
    shortName: 'Gestão de Pessoas',
    theoreticalBasis: 'Liderança Situacional (Hersey & Blanchard), Comportamento Tarefa/Relacionamento, Path-Goal, LMX e Liderança Adaptativa.',
    indicators: [
      { id: 'adaptacao-situacional', name: 'Adaptação Situacional e Desenvolvimento', shortName: 'Adaptação' },
      { id: 'direcionamento-delegacao', name: 'Direcionamento, Delegação e Diagnóstico', shortName: 'Delegação' },
      { id: 'vinculo-apoio-cobranca', name: 'Vínculo, Apoio e Cobrança Equilibrada', shortName: 'Apoio/Cobrança' },
    ],
  },
];

export const LEADERSHIP_QUESTIONS: AssessmentQuestion[] = [
  // =========================================================================
  // DIMENSÃO 1 — GESTÃO COGNITIVA (12 questões: 9 Likert + 3 Situacionais)
  // =========================================================================
  // Indicador 1.1: Planejamento e Priorização
  {
    id: 'ld-gc-01',
    code: 'LD-GC-01',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'planejamento-priorizacao',
    contextLabel: 'Planejamento e Priorização',
    prompt:
      'Quando recebo múltiplas demandas simultâneas com prazos próximos, defino critérios explícitos de impacto e urgência antes de distribuir meu tempo.',
    reversed: false,
  },
  {
    id: 'ld-gc-02',
    code: 'LD-GC-02',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'planejamento-priorizacao',
    contextLabel: 'Planejamento e Priorização',
    prompt:
      'Após interrupções inesperadas de clientes, pares ou diretoria, consigo preservar a ordem das entregas estratégicas sem perder o fio condutor do dia.',
    reversed: false,
  },
  {
    id: 'ld-gc-03',
    code: 'LD-GC-03',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'planejamento-priorizacao',
    contextLabel: 'Planejamento e Priorização',
    prompt:
      'Acabo dedicando boa parte da semana a solicitações rápidas e visíveis, deixando entregas estruturais importantes para momentos de sobrecarga.',
    reversed: true,
  },
  {
    id: 'ld-gc-04',
    code: 'LD-GC-04',
    kind: 'situational',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'planejamento-priorizacao',
    scenario:
      'Na segunda-feira pela manhã, você tem três frentes abertas: (1) revisar uma proposta comercial com prazo às 17h, (2) responder 18 e-mails operacionais acumulados e (3) participar de uma reunião de alinhamento cuja pauta ainda não foi enviada.',
    prompt: 'Como você organiza as primeiras horas do dia?',
    options: [
      {
        id: 'A',
        text: 'Limpo rapidamente todos os 18 e-mails primeiro para reduzir a ansiedade da caixa de entrada e só então abro a proposta comercial.',
        score: 2.0,
        rationale: 'Prioriza alívio imediato de volume baixo-impacto em detrimento da entrega crítica com prazo rígido.',
      },
      {
        id: 'B',
        text: 'Solicito objetivamente a pauta da reunião ou verifico se minha presença é indispensável, bloqueio o primeiro bloco para estruturar a proposta comercial e reservo uma janela fixa depois para os e-mails.',
        score: 5.0,
        rationale: 'Aplica triagem executiva clara: protege a entrega crítica, esclarece custo de oportunidade da reunião e contém dispersão.',
      },
      {
        id: 'C',
        text: 'Alterno entre abrir a proposta, responder e-mails urgentes conforme chegam e entrar na reunião para não desagradar nenhum solicitante.',
        score: 1.0,
        rationale: 'Ausência de priorização ativa; alternância constante gera alto custo de troca cognitiva.',
      },
      {
        id: 'D',
        text: 'Participo da reunião primeiro para captar eventuais mudanças de escopo e inicio a proposta no período da tarde em ritmo acelerado.',
        score: 3.5,
        rationale: 'Considera alinhamento de escopo, mas aceita passivamente reunião sem pauta e comprime margem de revisão da proposta.',
      },
    ],
  },

  // Indicador 1.2: Memória Operacional e Monitoramento
  {
    id: 'ld-gc-05',
    code: 'LD-GC-05',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'memoria-monitoramento',
    contextLabel: 'Memória Operacional e Monitoramento',
    prompt:
      'Mantenho um sistema confiável de acompanhamento de combinados feitos em reuniões para não depender apenas da minha memória.',
    reversed: false,
  },
  {
    id: 'ld-gc-06',
    code: 'LD-GC-06',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'memoria-monitoramento',
    contextLabel: 'Memória Operacional e Monitoramento',
    prompt:
      'Durante projetos com várias etapas interdependentes, acompanho marcos intermediários para identificar desvios antes da data final.',
    reversed: false,
  },
  {
    id: 'ld-gc-07',
    code: 'LD-GC-07',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'memoria-monitoramento',
    contextLabel: 'Memória Operacional e Monitoramento',
    prompt:
      'Só descubro que uma etapa sob minha responsabilidade ou coordenação ficou pendente quando alguém cobra ou o prazo já expirou.',
    reversed: true,
  },
  {
    id: 'ld-gc-08',
    code: 'LD-GC-08',
    kind: 'situational',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'memoria-monitoramento',
    scenario:
      'Você coordena a entrega de um relatório multidisciplinar envolvendo dados financeiros, parecer técnico e validação jurídica que vence em cinco dias úteis.',
    prompt: 'Qual rotina de monitoramento melhor protege a entrega sem burocratizar o trabalho?',
    options: [
      {
        id: 'A',
        text: 'Alinho no dia 1 o formato final esperado com cada frente e defino um check-in curto no dia 3 para validar insumos prontos e dependências cruzadas.',
        score: 5.0,
        rationale: 'Combina clareza de critério inicial com ponto de verificação intermediário proporcional ao risco.',
      },
      {
        id: 'B',
        text: 'Envio lembretes diários individuais pedindo atualização de percentual concluído a cada participante.',
        score: 2.0,
        rationale: 'Excesso de microacompanhamento que consome atenção sem focar nas dependências reais.',
      },
      {
        id: 'C',
        text: 'Confio no prazo final combinado no início e abro os arquivos no quinto dia pela manhã para consolidar.',
        score: 1.0,
        rationale: 'Ausência de monitoramento intermediário torna inviável corrigir atrasos ou incompatibilidades de última hora.',
      },
      {
        id: 'D',
        text: 'Peço que todos me copiem em cada rascunho trocado por mensagem para eu acompanhar a evolução em tempo real.',
        score: 3.5,
        rationale: 'Garante visibilidade, mas sobrecarrega a memória operacional com excesso de ruído informacional.',
      },
    ],
  },

  // Indicador 1.3: Flexibilidade Cognitiva e Controle Inibitório
  {
    id: 'ld-gc-09',
    code: 'LD-GC-09',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'flexibilidade-inibicao',
    contextLabel: 'Flexibilidade e Controle Inibitório',
    prompt:
      'Quando o cenário de mercado ou uma premissa do projeto muda no meio da execução, consigo abandonar o plano anterior e redesenhar a estratégia com objetividade.',
    reversed: false,
  },
  {
    id: 'ld-gc-10',
    code: 'LD-GC-10',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'flexibilidade-inibicao',
    contextLabel: 'Flexibilidade e Controle Inibitório',
    prompt:
      'Consigo conter o impulso de iniciar novas ideias atrativas antes de concluir as entregas que já estão em andamento.',
    reversed: false,
  },
  {
    id: 'ld-gc-11',
    code: 'LD-GC-11',
    kind: 'likert',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'flexibilidade-inibicao',
    contextLabel: 'Flexibilidade e Controle Inibitório',
    prompt:
      'Depois de investir bastante tempo elaborando um plano, tenho dificuldade para enxergar sinais de que ele precisa ser modificado.',
    reversed: true,
  },
  {
    id: 'ld-gc-12',
    code: 'LD-GC-12',
    kind: 'situational',
    dimensionId: 'gestao-cognitiva',
    indicatorId: 'flexibilidade-inibicao',
    scenario:
      'Após três semanas estruturando uma campanha interna de melhoria de processos, uma mudança regulatória altera a prioridade da empresa para os próximos dois meses, tornando metade do plano inicial obsoleta.',
    prompt: 'Qual conduta melhor representa flexibilidade executiva nesse momento?',
    options: [
      {
        id: 'A',
        text: 'Concluo todo o plano original antes de avaliar a mudança regulatória para não perder o trabalho já feito.',
        score: 1.0,
        rationale: 'Rigidez cognitiva e viés de custo irrecuperável diante de mudança objetiva de cenário.',
      },
      {
        id: 'B',
        text: 'Descarto integralmente o material produzido e começo uma reunião em branco com o time para improvisar novas ações.',
        score: 2.0,
        rationale: 'Reatividade excessiva que desperdiça aprendizados aproveitáveis e gera desorientação.',
      },
      {
        id: 'C',
        text: 'Separo rapidamente o que ainda gera valor sob a nova regra, congelo o que perdeu aderência e reorganizo o cronograma com foco no novo critério.',
        score: 5.0,
        rationale: 'Reconfiguração estratégica seletiva: preserva ativos úteis e realoca atenção sem apego rígido.',
      },
      {
        id: 'D',
        text: 'Mantenho o plano original rodando em paralelo e adiciono a nova demanda regulatória como frente extra para a equipe absorver.',
        score: 3.5,
        rationale: 'Tenta preservar valor, mas evita o corte necessário de escopo e sobrecarrega a capacidade executiva.',
      },
    ],
  },

  // =========================================================================
  // DIMENSÃO 2 — INTELIGÊNCIA DECISÓRIA (12 questões: 9 Likert + 3 Situacionais)
  // =========================================================================
  // Indicador 2.1: Equilíbrio Intuição e Análise
  {
    id: 'ld-id-01',
    code: 'LD-ID-01',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'equilibrio-intuicao-analise',
    contextLabel: 'Equilíbrio Intuição e Análise',
    prompt:
      'Quando uma solução parece óbvia à primeira vista em um problema complexo, paro para verificar se há premissas escondidas antes de aprová-la.',
    reversed: false,
  },
  {
    id: 'ld-id-02',
    code: 'LD-ID-02',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'equilibrio-intuicao-analise',
    contextLabel: 'Equilíbrio Intuição e Análise',
    prompt:
      'Busco ativamente dados ou opiniões que contradigam minha hipótese inicial antes de fechar decisões com impacto financeiro ou humano relevante.',
    reversed: false,
  },
  {
    id: 'ld-id-03',
    code: 'LD-ID-03',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'equilibrio-intuicao-analise',
    contextLabel: 'Equilíbrio Intuição e Análise',
    prompt:
      'Costumo confiar na minha primeira impressão e seguir direto para a execução, deixando a análise detalhada apenas para se surgir algum problema.',
    reversed: true,
  },
  {
    id: 'ld-id-04',
    code: 'LD-ID-04',
    kind: 'situational',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'equilibrio-intuicao-analise',
    scenario:
      'Um fornecedor atual oferece um pacote "com desconto de 25% se você assinar até as 18h de hoje", alegando que o contrato atual está caro. Sua intuição inicial indica que é uma ótima oportunidade de economia imediata.',
    prompt: 'Como você conduz a decisão nas próximas horas?',
    options: [
      {
        id: 'A',
        text: 'Assino ainda hoje para não perder o desconto percentual, já que a economia nominal é evidente.',
        score: 1.0,
        rationale: 'Decisão capturada por heurística de urgência e ancoragem no desconto sem checagem analítica.',
      },
      {
        id: 'B',
        text: 'Abro um comparativo rápido de custo total (escopo, reajustes, multas e histórico de uso real nos últimos 6 meses) e verifico se a urgência é contratual ou tática comercial.',
        score: 5.0,
        rationale: 'Integra sinal intuitivo com checagem deliberativa rápida de base real e armadilhas de enquadramento.',
      },
      {
        id: 'C',
        text: 'Recuso imediatamente qualquer proposta com prazo curto por princípio, sem analisar os números apresentados.',
        score: 2.0,
        rationale: 'Substitui a análise deliberativa por regra rígida automática, podendo descartar ganhos legítimos.',
      },
      {
        id: 'D',
        text: 'Peço uma extensão de 15 dias para abrir uma concorrência completa com quatro outros fornecedores antes de responder qualquer coisa.',
        score: 3.5,
        rationale: 'Busca análise ampla, mas pode gerar atraso desproporcional caso não verifique antes o custo-benefício simples.',
      },
    ],
  },

  // Indicador 2.2: Avaliação de Riscos e Consequências
  {
    id: 'ld-id-05',
    code: 'LD-ID-05',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'avaliacao-riscos',
    contextLabel: 'Avaliação de Riscos e Consequências',
    prompt:
      'Antes de implementar uma mudança operacional, mapeio quais efeitos colaterais ela pode gerar em outras áreas nos meses seguintes.',
    reversed: false,
  },
  {
    id: 'ld-id-06',
    code: 'LD-ID-06',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'avaliacao-riscos',
    contextLabel: 'Avaliação de Riscos e Consequências',
    prompt:
      'Diferencio decisões reversíveis (que podem ser ajustadas rapidamente) de decisões irreversíveis (que exigem análise rigorosa prévia) para calibrar meu tempo de análise.',
    reversed: false,
  },
  {
    id: 'ld-id-07',
    code: 'LD-ID-07',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'avaliacao-riscos',
    contextLabel: 'Avaliação de Riscos e Consequências',
    prompt:
      'Ao avaliar resultados de uma ação recente, foco quase exclusivamente no benefício imediato obtido e raramente reviso os riscos que ficaram expostos.',
    reversed: true,
  },
  {
    id: 'ld-id-08',
    code: 'LD-ID-08',
    kind: 'situational',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'avaliacao-riscos',
    scenario:
      'Para bater a meta trimestral de vendas, a equipe comercial propõe liberar descontos excepcionais com prazo de pagamento estendido para fechar cinco contratos grandes nesta semana.',
    prompt: 'Qual análise melhor qualifica sua posição antes de aprovar ou negar a proposta?',
    options: [
      {
        id: 'A',
        text: 'Aprovo integralmente porque bater a meta trimestral é o indicador principal avaliado no ciclo atual.',
        score: 1.0,
        rationale: 'Visão de curto prazo que ignora efeitos de segunda ordem em margem, caixa e precedente comercial.',
      },
      {
        id: 'B',
        text: 'Nego qualquer exceção de desconto ou prazo para proteger a política padrão sem examinar o perfil dos cinco clientes.',
        score: 2.0,
        rationale: 'Aversão rígida ao risco que perde oportunidade de calibrar concessões seguras.',
      },
      {
        id: 'C',
        text: 'Simulo o impacto no fluxo de caixa, margem líquida e precedente de renovação, estabelecendo piso mínimo e garantias para aprovar apenas os casos viáveis.',
        score: 5.0,
        rationale: 'Pondera consequências de segunda ordem e define limites claros de risco para decidir com precisão.',
      },
      {
        id: 'D',
        text: 'Libero apenas para os dois maiores contratos sem calcular o impacto conjunto de caixa, assumindo que os outros três podem esperar.',
        score: 3.5,
        rationale: 'Reduz exposição parcial por critério intuitivo de porte, mas ainda sem análise quantitativa de consequências.',
      },
    ],
  },

  // Indicador 2.3: Decisão sob Incerteza
  {
    id: 'ld-id-09',
    code: 'LD-ID-09',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'decisao-incerteza',
    contextLabel: 'Decisão sob Incerteza',
    prompt:
      'Quando não tenho 100% dos dados disponíveis dentro do prazo necessário, consigo identificar os 2 ou 3 sinais essenciais para decidir com responsabilidade.',
    reversed: false,
  },
  {
    id: 'ld-id-10',
    code: 'LD-ID-10',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'decisao-incerteza',
    contextLabel: 'Decisão sob Incerteza',
    prompt:
      'Quando surgem evidências objetivas de que uma decisão anterior estava apoiada em premissa incorreta, reviso a escolha sem apego à minha posição inicial.',
    reversed: false,
  },
  {
    id: 'ld-id-11',
    code: 'LD-ID-11',
    kind: 'likert',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'decisao-incerteza',
    contextLabel: 'Decisão sob Incerteza',
    prompt:
      'Diante de cenários ambíguos, continuo pedindo novas análises e pareceres por tempo prolongado, perdendo a janela oportuna de ação.',
    reversed: true,
  },
  {
    id: 'ld-id-12',
    code: 'LD-ID-12',
    kind: 'situational',
    dimensionId: 'inteligencia-decisoria',
    indicatorId: 'decisao-incerteza',
    scenario:
      'Uma ferramenta operacional crítica apresenta falhas intermitentes há dois dias. O diagnóstico definitivo da causa raiz levará 72 horas, mas a operação precisa decidir hoje se migra temporariamente para um fluxo manual de contingência.',
    prompt: 'Qual abordagem decisória é mais adequada sob informação incompleta?',
    options: [
      {
        id: 'A',
        text: 'Aguardo as 72 horas do laudo técnico completo antes de alterar qualquer rotina, evitando mobilizar a equipe sem certeza.',
        score: 1.5,
        rationale: 'Paralisia por busca de certeza completa em cenário de risco operacional contínuo.',
      },
      {
        id: 'B',
        text: 'Ativo uma contingência controlada para as operações críticas com critério claro de reversão, enquanto o time técnico conclui a investigação da causa raiz.',
        score: 5.0,
        rationale: 'Decide em tempo oportuno com mitigação proporcional e preserva reversibilidade ao surgirem novos dados.',
      },
      {
        id: 'C',
        text: 'Cancelo definitivamente o contrato da ferramenta atual e inicio a contratação emergencial de um novo fornecedor.',
        score: 1.0,
        rationale: 'Decisão irreversível e precipitada sem diagnóstico técnico mínimo.',
      },
      {
        id: 'D',
        text: 'Peço à equipe que continue no sistema atual e só mude para o fluxo manual individualmente se a ferramenta travar na hora do atendimento.',
        score: 3.0,
        rationale: 'Evita custo prévio de transição, mas transfere o ônus da decisão improvisada para a ponta operacional.',
      },
    ],
  },

  // =========================================================================
  // DIMENSÃO 3 — AUTORIA E RESPONSABILIDADE (12 questões: 9 Likert + 3 Situacionais)
  // =========================================================================
  // Indicador 3.1: Ação sobre Fatores Controláveis
  {
    id: 'ld-ar-01',
    code: 'LD-AR-01',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'acao-controlaveis',
    contextLabel: 'Fatores Controláveis e Iniciativa',
    prompt:
      'Quando um projeto enfrenta entraves externos ou falta de recursos, identifico rapidamente o que está sob meu alcance para destravar o avanço possível.',
    reversed: false,
  },
  {
    id: 'ld-ar-02',
    code: 'LD-AR-02',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'acao-controlaveis',
    contextLabel: 'Fatores Controláveis e Iniciativa',
    prompt:
      'Ao perceber uma falha recorrente em um fluxo que atravessa minha área, proponho e testo melhorias práticas em vez de esperar que outro setor resolva.',
    reversed: false,
  },
  {
    id: 'ld-ar-03',
    code: 'LD-AR-03',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'acao-controlaveis',
    contextLabel: 'Fatores Controláveis e Iniciativa',
    prompt:
      'Quando uma entrega não sai como esperado, minha primeira explicação tende a enfatizar falhas de outras áreas, do mercado ou da falta de condições ideais.',
    reversed: true,
  },
  {
    id: 'ld-ar-04',
    code: 'LD-AR-04',
    kind: 'situational',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'acao-controlaveis',
    scenario:
      'Um insumo importante vindo de outra área da empresa tem chegado com dois dias de atraso nas últimas três semanas, comprometendo os prazos finais das suas entregas.',
    prompt: 'Qual postura expressa autoria profissional madura diante do problema?',
    options: [
      {
        id: 'A',
        text: 'Registro os atrasos em e-mail para me resguardar caso a diretoria questione minhas metas no fim do mês.',
        score: 1.0,
        rationale: 'Foco defensivo e passivo (lócus externo passivo), sem atuar para alterar o sistema.',
      },
      {
        id: 'B',
        text: 'Reúno dados objetivos dos últimos três ciclos, converso com o responsável da outra área para entender o gargalo e ajusto juntos o protocolo de passagem e o meu planejamento interno.',
        score: 5.0,
        rationale: 'Atua diretamente na zona de influência, combina colaboração interáreas e ajuste do que controla.',
      },
      {
        id: 'C',
        text: 'Passo a fazer manualmente o trabalho da outra área nos fins de semana para garantir que nada atrase.',
        score: 2.5,
        rationale: 'Assunção excessiva que mascara o gargalo sistêmico e gera sobrecarga insustentável.',
      },
      {
        id: 'D',
        text: 'Aumento formalmente o meu prazo padrão para o cliente em dois dias, absorvendo o atraso sem discutir a causa com a área fornecedora.',
        score: 3.5,
        rationale: 'Ajusta a variável sob controle direto, mas renuncia à melhoria colaborativa da interface.',
      },
    ],
  },

  // Indicador 3.2: Aprendizado com Erros e Prestação de Contas
  {
    id: 'ld-ar-05',
    code: 'LD-AR-05',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'aprendizado-erros',
    contextLabel: 'Aprendizado com Erros',
    prompt:
      'Quando uma decisão minha gera resultado abaixo do esperado, assumo minha parcela de responsabilidade com transparência e traduzo o episódio em ajuste de processo.',
    reversed: false,
  },
  {
    id: 'ld-ar-06',
    code: 'LD-AR-06',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'aprendizado-erros',
    contextLabel: 'Aprendizado com Erros',
    prompt:
      'Em reuniões de prestação de contas, apresento tanto os avanços quanto os desvios com clareza, já acompanhados de hipóteses de correção.',
    reversed: false,
  },
  {
    id: 'ld-ar-07',
    code: 'LD-AR-07',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'aprendizado-erros',
    contextLabel: 'Aprendizado com Erros',
    prompt:
      'Quando algo dá errado em uma iniciativa coletiva, procuro primeiro demonstrar que a minha parte específica foi feita corretamente.',
    reversed: true,
  },
  {
    id: 'ld-ar-08',
    code: 'LD-AR-08',
    kind: 'situational',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'aprendizado-erros',
    scenario:
      'Uma orientação que você passou de forma resumida gerou uma interpretação equivocada em um colega ou liderado, resultando em retrabalho de dois dias para a equipe.',
    prompt: 'Como você conduz o esclarecimento e a correção da situação?',
    options: [
      {
        id: 'A',
        text: 'Reforço para a equipe que a instrução básica estava implícita e que deveriam ter perguntado antes de executar.',
        score: 1.0,
        rationale: 'Transfere integralmente a responsabilidade da comunicação ambígua para o executor.',
      },
      {
        id: 'B',
        text: 'Assumo integralmente toda a culpa pelo ocorrido em tom autocrítico, isentando a equipe de qualquer validação futura.',
        score: 2.5,
        rationale: 'Assume culpa absoluta em vez de responsabilidade compartilhada e melhoria do processo de validação.',
      },
      {
        id: 'C',
        text: 'Reconheço abertamente que minha orientação inicial deixou margem para dúvida, reconstruo os critérios claros com os envolvidos e instituo uma checagem rápida de entendimento nos próximos alinhamentos.',
        score: 5.0,
        rationale: 'Prestação de contas madura: reconhece a própria influência, corrige a rota e fortalece o aprendizado sistêmico.',
      },
      {
        id: 'D',
        text: 'Refaço rapidamente a parte errada sozinho à noite para evitar exposição do episódio junto à gestão.',
        score: 2.0,
        rationale: 'Esconde o erro, impede o aprendizado da equipe e reforça centralização.',
      },
    ],
  },

  // Indicador 3.3: Autonomia com Realismo Contextual
  {
    id: 'ld-ar-09',
    code: 'LD-AR-09',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'realismo-contextual',
    contextLabel: 'Autonomia e Realismo Contextual',
    prompt:
      'Consigo distinguir claramente onde termina minha capacidade real de influência direta e onde começam restrições externas que exigem negociação ou adaptação.',
    reversed: false,
  },
  {
    id: 'ld-ar-10',
    code: 'LD-AR-10',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'realismo-contextual',
    contextLabel: 'Autonomia e Realismo Contextual',
    prompt:
      'Quando uma variável externa fora do meu controle altera o resultado, reorganizo metas e planos sem cair em culpa paralisante nem em resignação.',
    reversed: false,
  },
  {
    id: 'ld-ar-11',
    code: 'LD-AR-11',
    kind: 'likert',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'realismo-contextual',
    contextLabel: 'Autonomia e Realismo Contextual',
    prompt:
      'Sinto que sou pessoalmente culpado mesmo quando ocorrem fatores macroeconômicos, regulatórios ou decisões superiores totalmente fora da minha alçada.',
    reversed: true,
  },
  {
    id: 'ld-ar-12',
    code: 'LD-AR-12',
    kind: 'situational',
    dimensionId: 'autoria-responsabilidade',
    indicatorId: 'realismo-contextual',
    scenario:
      'Por uma decisão corporativa global de contenção de caixa, o orçamento aprovado para o seu projeto foi reduzido em 35% na metade do trimestre, mantendo o objetivo estratégico de entrega.',
    prompt: 'Qual posicionamento demonstra autonomia equilibrada e leitura realista de limites?',
    options: [
      {
        id: 'A',
        text: 'Informo aos stakeholders que com o corte não é mais possível entregar o projeto e aguardo nova definição.',
        score: 2.0,
        rationale: 'Leitura passiva da restrição externa sem explorar alternativas dentro da margem controlável.',
      },
      {
        id: 'B',
        text: 'Prometo entregar exatamente o mesmo escopo completo no mesmo prazo usando esforço extra pessoal e da equipe sem renegociar nada.',
        score: 2.0,
        rationale: 'Negação dos limites materiais reais (onipotência operacional), gerando risco de esgotamento e perda de qualidade.',
      },
      {
        id: 'C',
        text: 'Mapeio o que é viável entregar dentro do novo teto orçamentário, apresento cenários de priorização de escopo para decisão e executo com firmeza o plano recalibrado.',
        score: 5.0,
        rationale: 'Equilíbrio exemplar de lócus maduro: reconhece o limite real externo e exerce autoria propositiva sobre as escolhas cabíveis.',
      },
      {
        id: 'D',
        text: 'Reduzo silenciosamente a qualidade de entregas secundárias para caber no orçamento sem abrir o impacto aos patrocinadores.',
        score: 1.0,
        rationale: 'Evita conflito transparente e transfere risco oculto para a qualidade final.',
      },
    ],
  },

  // =========================================================================
  // DIMENSÃO 4 — GESTÃO DE PESSOAS (12 questões: 9 Likert + 3 Situacionais)
  // =========================================================================
  // Indicador 4.1: Adaptação Situacional e Desenvolvimento
  {
    id: 'ld-gp-01',
    code: 'LD-GP-01',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'adaptacao-situacional',
    contextLabel: 'Adaptação Situacional',
    prompt:
      'Ajusto o nível de detalhamento das minhas orientações de acordo com o domínio técnico e a segurança que cada pessoa demonstra naquela atividade específica.',
    reversed: false,
  },
  {
    id: 'ld-gp-02',
    code: 'LD-GP-02',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'adaptacao-situacional',
    contextLabel: 'Adaptação Situacional',
    prompt:
      'Ao trabalhar com profissionais já experientes e confiáveis, concedo autonomia para que escolham o caminho de execução em vez de ditar cada passo.',
    reversed: false,
  },
  {
    id: 'ld-gp-03',
    code: 'LD-GP-03',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'adaptacao-situacional',
    contextLabel: 'Adaptação Situacional',
    prompt:
      'Costumo adotar o mesmo estilo de acompanhamento com todas as pessoas com quem trabalho, independentemente da experiência delas na tarefa.',
    reversed: true,
  },
  {
    id: 'ld-gp-04',
    code: 'LD-GP-04',
    kind: 'situational',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'adaptacao-situacional',
    scenario:
      'Você precisa conduzir duas situações distintas na mesma semana: (1) um colaborador recém-chegado demonstra grande entusiasmo, mas ainda não domina a metodologia da tarefa; (2) um profissional experiente, que sempre entregou bem, apresentou queda súbita de desempenho nas últimas duas entregas.',
    prompt: 'Qual combinação de abordagens é mais coerente com uma condução situacional eficaz?',
    options: [
      {
        id: 'A',
        text: 'Dou total autonomia ao iniciante para valorizar seu entusiasmo e passo a supervisionar passo a passo as tarefas operacionais do profissional experiente.',
        score: 1.0,
        rationale: 'Inverte as necessidades situacionais: deixa o iniciante sem estrutura técnica e microgerencia quem já domina o método.',
      },
      {
        id: 'B',
        text: 'Estruturo etapas claras e acompanho de perto o iniciante até ganhar domínio técnico; com o experiente, faço uma conversa de escuta e diagnóstico para identificar se a queda decorre de motivação, sobrecarga ou bloqueio externo.',
        score: 5.0,
        rationale: 'Aplica adaptação situacional precisa: direção estruturada para alta motivação/baixo domínio (S1/S2) e apoio/diagnóstico para alto domínio com oscilação (S3).',
      },
      {
        id: 'C',
        text: 'Aplico o mesmo roteiro rígido de metas diárias e cobrança formal para ambos para garantir tratamento igualitário.',
        score: 2.0,
        rationale: 'Confunde isonomia com rigidez de estilo, ignorando estágios distintos de desenvolvimento.',
      },
      {
        id: 'D',
        text: 'Peço ao profissional experiente que treine o iniciante imediatamente enquanto assumo eu mesmo as entregas atrasadas do experiente.',
        score: 3.0,
        rationale: 'Tenta criar sinergia, mas ignora a causa da queda do experiente e sobrecarrega o próprio gestor.',
      },
    ],
  },

  // Indicador 4.2: Direcionamento, Delegação e Diagnóstico
  {
    id: 'ld-gp-05',
    code: 'LD-GP-05',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'direcionamento-delegacao',
    contextLabel: 'Direcionamento e Delegação',
    prompt:
      'Quando delego ou compartilho uma responsabilidade, deixo explícitos o resultado esperado, os critérios de qualidade, os limites de autonomia e os pontos de checagem.',
    reversed: false,
  },
  {
    id: 'ld-gp-06',
    code: 'LD-gp-06',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'direcionamento-delegacao',
    contextLabel: 'Direcionamento e Delegação',
    prompt:
      'Quando um grupo não alcança os resultados combinados, investigo separadamente se o gargalo está na clareza das metas, na competência técnica, na motivação ou na estrutura de trabalho.',
    reversed: false,
  },
  {
    id: 'ld-gp-07',
    code: 'LD-gp-07',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'direcionamento-delegacao',
    contextLabel: 'Direcionamento e Delegação',
    prompt:
      'Quando percebo que uma atividade complexa pode sair diferente do meu padrão, prefiro executá-la eu mesmo a investir tempo ensinando ou alinhando com outra pessoa.',
    reversed: true,
  },
  {
    id: 'ld-gp-08',
    code: 'LD-gp-08',
    kind: 'situational',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'direcionamento-delegacao',
    scenario:
      'Um time multidisciplinar está há dois meses abaixo da meta. Há sinais mistos: reuniões longas sem decisão, dúvidas recorrentes sobre prioridades entre áreas e retrabalho na troca de informações.',
    prompt: 'Qual primeiro passo de diagnóstico e condução tende a ser mais efetivo?',
    options: [
      {
        id: 'A',
        text: 'Reforço a cobrança individual por produtividade e aumento a frequência de reportes de status.',
        score: 1.0,
        rationale: 'Presume falta de esforço individual antes de diagnosticar se o problema está na clareza ou estrutura.',
      },
      {
        id: 'B',
        text: 'Mapeio com o grupo onde estão as falhas de clareza de objetivos, gargalos de fluxo/estrutura e eventuais lacunas de habilidade, removendo obstáculos operacionais antes de recalibrar metas.',
        score: 5.0,
        rationale: 'Diagnóstico alinhado ao modelo Path-Goal e Liderança Adaptativa: distingue clareza, competência, motivação e estrutura.',
      },
      {
        id: 'C',
        text: 'Organizo um encontro motivacional para elevar o moral do time e estimular espírito de colaboração.',
        score: 2.0,
        rationale: 'Atua apenas na dimensão emocional sem resolver ambiguidade de prioridades e retrabalho estrutural.',
      },
      {
        id: 'D',
        text: 'Centralizo temporariamente a distribuição diária de tarefas de todos os membros até o indicador voltar a subir.',
        score: 3.5,
        rationale: 'Estanca desordem imediata, mas cria dependência do líder e não constrói autonomia ou clareza estrutural.',
      },
    ],
  },

  // Indicador 4.3: Vínculo, Apoio e Cobrança Equilibrada
  {
    id: 'ld-gp-09',
    code: 'LD-gp-09',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'vinculo-apoio-cobranca',
    contextLabel: 'Vínculo, Apoio e Cobrança',
    prompt:
      'Consigo combinar acolhimento genuíno das dificuldades das pessoas com firmeza objetiva na cobrança dos compromissos assumidos.',
    reversed: false,
  },
  {
    id: 'ld-gp-10',
    code: 'LD-gp-10',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'vinculo-apoio-cobranca',
    contextLabel: 'Vínculo, Apoio e Cobrança',
    prompt:
      'Construo confiança com colegas e liderados através de feedbacks frequentes, específicos e baseados em fatos observáveis, evitando generalizações.',
    reversed: false,
  },
  {
    id: 'ld-gp-11',
    code: 'LD-gp-11',
    kind: 'likert',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'vinculo-apoio-cobranca',
    contextLabel: 'Vínculo, Apoio e Cobrança',
    prompt:
      'Para evitar desgaste no relacionamento com a equipe ou pares, acabo adiando conversas difíceis sobre comportamentos ou resultados abaixo do combinado.',
    reversed: true,
  },
  {
    id: 'ld-gp-12',
    code: 'LD-gp-12',
    kind: 'situational',
    dimensionId: 'gestao-pessoas',
    indicatorId: 'vinculo-apoio-cobranca',
    scenario:
      'Um profissional-chave com quem você colabora (sem necessariamente haver relação hierárquica direta ou com vínculo de confiança consolidado) voltou a entregar análises incompletas, impactando outros colegas.',
    prompt: 'Como você conduz a conversa para preservar a parceria e corrigir o padrão de entrega?',
    options: [
      {
        id: 'A',
        text: 'Corrijo silenciosamente as partes faltantes para proteger o bom clima e não desgastar a relação de confiança.',
        score: 1.5,
        rationale: 'Preserva harmonia aparente às custas da clareza, perpetuando o desvio e sobrecarregando outros.',
      },
      {
        id: 'B',
        text: 'Levo o caso diretamente em reunião coletiva de equipe para exemplificar o padrão mínimo que não pode se repetir.',
        score: 1.0,
        rationale: 'Exposição pública que corrói segurança psicológica e qualidade da troca relacional (LMX).',
      },
      {
        id: 'C',
        text: 'Convido para uma conversa individual objetiva, apresento exemplos concretos das lacunas e seu impacto no time, escuto o contexto dele e pactuo um critério claro de revisão para as próximas entregas.',
        score: 5.0,
        rationale: 'Equilibra respeito relacional, transparência factual, escuta e responsabilização construtiva.',
      },
      {
        id: 'D',
        text: 'Envio uma mensagem formal apontando todas as falhas encontradas e pedindo que refaça até o fim do dia.',
        score: 3.0,
        rationale: 'Atua com firmeza no padrão técnico, mas reduz a oportunidade de diagnóstico conjunto e fortalecimento do vínculo.',
      },
    ],
  },
];
