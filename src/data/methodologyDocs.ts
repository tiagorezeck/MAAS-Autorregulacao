import { MethodologyDoc, TestId } from '../types/assessment';

export const METHODOLOGY_DOCS: Record<TestId, MethodologyDoc> = {
  'maas-atencional': {
    testId: 'maas-atencional',
    instrumentName: 'CONSCIÊNCIA ATENCIONAL COMET (Base Conceitual MAAS — Área Mentalidade)',
    objective:
      'Avaliar o nível de atenção plena no cotidiano, a percepção do momento presente, a identificação de comportamentos automáticos e a detecção precoce de distrações e desvios.',
    theoreticalFoundation: [
      'Fundamentada no construto de atenção receptiva e consciência do momento presente descrito por Kirk Warren Brown e Richard M. Ryan (2003) na Mindful Attention Awareness Scale (MAAS).',
      'Estruturada como módulo independente na área Mentalidade para dialogar com instrumentos de Sabotadores, Mentalidade de Crescimento e autoconsciência.',
    ],
    bibliographicReferences: [
      {
        authorYear: 'Brown, K. W., & Ryan, R. M. (2003)',
        title: 'The benefits of being present: Mindfulness and its role in psychological well-being. Journal of Personality and Social Psychology, 84(4), 822–848.',
        applicationInComet: 'Referência teórica do construto de atenção no cotidiano e detecção de piloto automático (sem reprodução de itens originais da MAAS).',
        sourceUrl: 'https://selfdeterminationtheory.org/mindfulness-attention-awareness/',
      },
      {
        authorYear: 'University of Pennsylvania — Positive Psychology Center',
        title: 'Mindful Attention Awareness Scale (MAAS) — Documentação de Aplicação.',
        applicationInComet: 'Consulta de escopo de aplicação, direção de pontuação e separação metodológica.',
        sourceUrl: 'https://ppc.sas.upenn.edu/node/214',
      },
    ],
    dimensionsEvaluated: [
      {
        name: 'Consciência Atencional COMET (Base Conceitual MAAS)',
        questionCount: 15,
        indicators: [
          'Atenção durante atividades (3)',
          'Percepção do momento presente (2)',
          'Redução de piloto automático (2)',
          'Percepção de distrações (2)',
          'Percepção de erros em tempo real (2)',
          'Atenção durante conversas (2)',
          'Consciência das próprias ações (2)',
        ],
        responseFormat: 'Escala Likert de 5 pontos (1 — Nunca a 5 — Quase sempre), com 10 itens invertidos e 5 diretos.',
      },
    ],
    totalQuestions: 15,
    questionSource:
      '100% dos 15 itens foram desenvolvidos de forma autoral para o Assessment COMET em situações concretas do cotidiano profissional e pessoal.',
    classification: [
      {
        category: 'C',
        label: 'Categoria C — Instrumento autoral fundamentado em teoria existente (Consciência Atencional COMET)',
        explanation:
          'Desenvolvida especificamente para a COMET para preservar o construto da MAAS sem infringir restrições comerciais da MAAS original e sem misturar normas da escala de 6 pontos da MAAS.',
      },
    ],
    scoringRules: [
      'Respostas coletadas na escala de 1 (Nunca) a 5 (Quase sempre).',
      'Os 10 itens de direção negativa (piloto automático / dispersão) recebem inversão: Pontuação Ajustada = 6 - Resposta.',
      'A pontuação geral é a média aritmética simples dos 15 itens (1,00 a 5,00), com leitura complementar nos 7 focos investigados.',
      'Não há mistura com normas da MAAS original de 6 pontos.',
    ],
    formulas: [
      {
        label: 'Inversão de item negativo',
        expression: 'x_adj = 6 - x_raw (para itens com reversed = true)',
        notes: 'Garante que pontuações maiores indiquem sempre maior presença atencional.',
      },
      {
        label: 'Média Geral MAAS-COMET',
        expression: 'M = (Σ x_adj) / 15',
        notes: 'Intervalo de 1,00 a 5,00.',
      },
      {
        label: 'Transformação visual 0–100',
        expression: 'V = ((M - 1) / 4) × 100',
        notes: 'Transformação linear exclusivamente visual; não representa percentual de capacidade humana.',
      },
    ],
    interpretationCriteria: [
      {
        band: 'Nível Inicial (Critério Operacional Provisório)',
        range: '1,00 a 2,24 (0,0 a 31,0 visual)',
        description: 'Predomínio de piloto automático e dispersão cotidiana; recomenda práticas simples de ancoragem atencional.',
      },
      {
        band: 'Em Desenvolvimento (Critério Operacional Provisório)',
        range: '2,25 a 3,24 (31,3 a 56,0 visual)',
        description: 'Presença funcional em demandas novas ou críticas, com oscilações em rotinas extensas.',
      },
      {
        band: 'Consistente (Critério Operacional Provisório)',
        range: '3,25 a 4,19 (56,3 a 79,8 visual)',
        description: 'Boa atenção sustentada e percepção de desvios na maior parte da rotina.',
      },
      {
        band: 'Consolidado (Critério Operacional Provisório)',
        range: '4,20 a 5,00 (80,0 a 100,0 visual)',
        description: 'Elevada presença no momento atual e detecção imediata de automatismos.',
      },
    ],
    methodologicalLimitations: [
      'Instrumento autoral em fase operacional inicial, sem validação fatorial confirmatória ou normas populacionais brasileiras.',
      'Medida de autorrelato sujeita à autopercepção momentânea do respondente.',
      'Não equivale psicometricamente à MAAS original nem constitui diagnóstico clínico.',
    ],
    licensingStatus: [
      'MAAS (Brown & Ryan, 2003 — selfdeterminationtheory.org): Uso acadêmico gratuito; uso comercial exige autorização formal do Center for Self-Determination Theory. Por não haver licença comercial obtida, os itens originais NÃO foram reproduzidos.',
      'Módulo Consciência Atencional COMET: 100% autoral e independente para operação na plataforma.',
    ],
    futureValidationNeeds: [
      'Coleta de amostra piloto (N ≥ 300) para cálculo de consistência interna (Ômega de McDonald) e estrutura unidimensional/facetada.',
      'Estudo de validade convergente com escalas de atenção plena e Sabotadores.',
    ],
  },

  autorregulacao: {
    testId: 'autorregulacao',
    instrumentName: 'AUTORREGULAÇÃO COMPORTAMENTAL COMET (Área Emocional)',
    objective:
      'Avaliar como o participante administra impulsos, sustenta persistência diante de dificuldades, ajusta condutas improdutivas, protege o foco contra distrações e mantém consistência na execução.',
    theoreticalFoundation: [
      'Fundamentada na Self-Regulation Theory, no modelo conceitual de autocontrole de Tangney, Baumeister e Boone (2004) e em funções executivas de inibição e persistência.',
      'Posicionada na área Emocional em sinergia com instrumentos como DERS e Inteligência Emocional, traduzindo manejo interno em autogestão comportamental prática.',
    ],
    bibliographicReferences: [
      {
        authorYear: 'Tangney, J. P., Baumeister, R. F., & Boone, A. L. (2004)',
        title: 'High self-control predicts good adjustment, less pathology, better grades, and interpersonal success. Journal of Personality, 72(2), 271–324.',
        applicationInComet: 'Base conceitual dos cinco indicadores de autocontrole, persistência e ajuste comportamental.',
      },
      {
        authorYear: 'Miyake, A., Friedman, N. P., et al. (2000)',
        title: 'The unity and diversity of executive functions and their contributions to complex frontal lobe tasks.',
        applicationInComet: 'Referencial complementar para controle inibitório, resistência a distrações e flexibilidade de ajuste.',
      },
      {
        authorYear: 'Gratz, K. L., & Roemer, L. (2004) — Referência de interface na área Emocional',
        title: 'Multidimensional assessment of emotion regulation and dysregulation (DERS).',
        applicationInComet: 'Complementaridade conceitual entre regulação emocional sob desconforto e autorregulação comportamental cotidiana.',
      },
    ],
    dimensionsEvaluated: [
      {
        name: 'Autorregulação Comportamental COMET',
        questionCount: 20,
        indicators: [
          'Controle de impulsos (4 itens)',
          'Persistência e disciplina (4 itens)',
          'Ajuste comportamental (4 itens)',
          'Controle de distrações (4 itens)',
          'Consistência na execução (4 itens)',
        ],
        responseFormat: 'Escala Likert de 5 pontos (1 — Nunca a 5 — Quase sempre), com 15 itens diretos e 5 itens invertidos (1 por indicador).',
      },
    ],
    totalQuestions: 20,
    questionSource:
      '100% dos 20 itens foram desenvolvidos de forma autoral para o Assessment COMET em situações concretas do cotidiano profissional e pessoal.',
    classification: [
      {
        category: 'C',
        label: 'Categoria C — Instrumento autoral fundamentado em teoria existente (Autorregulação Comportamental)',
        explanation:
          'Módulo inédito estruturado em cinco indicadores comportamentais observáveis, sem cópia de itens protegidos da Self-Control Scale.',
      },
    ],
    scoringRules: [
      'Respostas coletadas na escala de 1 (Nunca) a 5 (Quase sempre).',
      'Os 5 itens com direção inversa (1 por indicador) recebem transformação: Pontuação Ajustada = 6 - Resposta.',
      'Calcula-se a média individual de cada um dos 5 indicadores (4 itens cada) e a média geral dos 20 itens.',
      'Identifica automaticamente os indicadores de maior força e os de maior necessidade de atenção.',
    ],
    formulas: [
      {
        label: 'Inversão de item negativo',
        expression: 'x_adj = 6 - x_raw (para itens com reversed = true)',
        notes: 'Assegura uniformidade direcional em todos os 20 itens.',
      },
      {
        label: 'Média por Indicador e Média Geral',
        expression: 'M_ind = (Σ x_adj) / 4  |  M_geral = (Σ x_adj) / 20',
        notes: 'Como todos os 5 indicadores têm 4 itens, M_geral equivale à média simples dos 5 indicadores.',
      },
      {
        label: 'Transformação visual 0–100',
        expression: 'V = ((M - 1) / 4) × 100',
        notes: 'Transformação linear meramente visual; não representa percentual de capacidade humana.',
      },
    ],
    interpretationCriteria: [
      {
        band: 'Nível Inicial (Critério Operacional Provisório)',
        range: '1,00 a 2,24 (0,0 a 31,0 visual)',
        description: 'Alta demanda de estruturação de freios reativos, proteção do foco e rotinas de entrega.',
      },
      {
        band: 'Em Desenvolvimento (Critério Operacional Provisório)',
        range: '2,25 a 3,24 (31,3 a 56,0 visual)',
        description: 'Recursos presentes em cenários estáveis, com oscilação sob pressão emocional ou distrações.',
      },
      {
        band: 'Consistente (Critério Operacional Provisório)',
        range: '3,25 a 4,19 (56,3 a 79,8 visual)',
        description: 'Autogestão comportamental funcional na maior parte das situações cotidianas.',
      },
      {
        band: 'Consolidado (Critério Operacional Provisório)',
        range: '4,20 a 5,00 (80,0 a 100,0 visual)',
        description: 'Alta consistência na contenção de impulsos, ajuste de rota e execução sustentada.',
      },
    ],
    methodologicalLimitations: [
      'Instrumento autoral em fase operacional inicial, ainda sem validação fatorial confirmatória dos cinco indicadores.',
      'Baseado em autorrelato comportamental.',
      'Não constitui diagnóstico clínico nem substitui avaliação psicológica especializada.',
    ],
    licensingStatus: [
      'Módulo Autorregulação Comportamental COMET: 100% autoral (Categoria C), livre de restrições de reprodução comercial.',
    ],
    futureValidationNeeds: [
      'Análise Fatorial Confirmatória (AFC) do modelo de 5 fatores em amostra piloto (N ≥ 300).',
      'Estudo de validade convergente com DERS e escalas de Inteligência Emocional.',
    ],
  },

  'competencias-lideranca': {
    testId: 'competencias-lideranca',
    instrumentName: 'COMPETÊNCIAS DE LIDERANÇA COMET (Área Comportamento)',
    objective:
      'Avaliar como profissionais em cargos de gestão ou atuação por influência organizam o pensamento, tomam decisões, assumem responsabilidades e conduzem pessoas para alcançar resultados.',
    theoreticalFoundation: [
      'Dimensão 1 — Gestão Cognitiva: fundamentada nos modelos de Funções Executivas (Miyake et al., 2000; referência complementar ao BRIEF para comportamento executivo aplicado), investigando planejamento, memória operacional, monitoramento, flexibilidade cognitiva e controle inibitório no ambiente empresarial, sem caráter neuropsicológico.',
      'Dimensão 2 — Inteligência Decisória: fundamentada na Teoria do Duplo Processo de Daniel Kahneman (Sistema 1 intuitivo vs. Sistema 2 deliberativo) e no conceito reflexivo do Cognitive Reflection Test (Frederick, 2005), avaliando processo de decisão, análise de riscos e revisão de premissas sem utilizar problemas matemáticos.',
      'Dimensão 3 — Autoria e Responsabilidade: fundamentada no conceito de Lócus de Controle de Julian Rotter (1966) e documentação da APA, avaliando protagonismo maduro sobre fatores controláveis sem confundir lócus interno com culpa absoluta ou lócus externo com omissão.',
      'Dimensão 4 — Gestão de Pessoas: fundamentada nos modelos de Liderança Situacional (Hersey & Blanchard), Comportamento Tarefa/Relacionamento, Path-Goal, Skills Inventory, Leader-Member Exchange (LMX) e Liderança Adaptativa (referenciados a partir de Peter G. Northouse e do repositório LeaderLens).',
    ],
    bibliographicReferences: [
      {
        authorYear: 'Miyake, A. et al. (2000) / Gioia et al. (BRIEF)',
        title: 'Executive Functions Framework & Behavioral Executive Functioning.',
        applicationInComet: 'Base conceitual de planejamento, priorização, memória operacional, flexibilidade e controle inibitório na gestão.',
      },
      {
        authorYear: 'Kahneman, D. (2011) & Frederick, S. (2005)',
        title: 'Thinking, Fast and Slow / Cognitive Reflection and Decision Making (Journal of Economic Perspectives).',
        applicationInComet: 'Referencial para equilíbrio entre intuição e análise deliberativa, sem reprodução de itens do CRT.',
      },
      {
        authorYear: 'Rotter, J. B. (1966) / APA Dictionary of Psychology',
        title: 'Generalized expectancies for internal versus external control of reinforcement.',
        applicationInComet: 'Fundamentação conceitual do equilíbrio entre autoria e leitura realista de limites externos.',
      },
      {
        authorYear: 'Northouse, P. G. / Repositório LeaderLens (LEO-LAB-2025)',
        title: 'Leadership: Theory and Practice — Quizzes 3, 4, 5, 6, 7 e 11.',
        applicationInComet: 'Inspeção estrutural das teorias de Skills, Comportamento, SLII Situacional, Path-Goal, LMX-7 e Liderança Adaptativa; implementação 100% independente.',
        sourceUrl: 'https://github.com/LEO-LAB-2025/Leadership_Quizzes',
      },
    ],
    dimensionsEvaluated: [
      {
        name: '1. Gestão Cognitiva',
        questionCount: 12,
        indicators: ['Planejamento e Priorização (4)', 'Memória Operacional e Monitoramento (4)', 'Flexibilidade Cognitiva e Controle Inibitório (4)'],
        responseFormat: '9 itens Likert (1–5) + 3 cenários empresariais de Julgamento Situacional (A–D).',
      },
      {
        name: '2. Inteligência Decisória',
        questionCount: 12,
        indicators: ['Equilíbrio Intuição e Análise (4)', 'Avaliação de Riscos e Consequências (4)', 'Decisão sob Incerteza (4)'],
        responseFormat: '9 itens Likert (1–5) + 3 cenários empresariais de Julgamento Situacional (A–D).',
      },
      {
        name: '3. Autoria e Responsabilidade',
        questionCount: 12,
        indicators: ['Ação sobre Fatores Controláveis (4)', 'Aprendizado com Erros (4)', 'Autonomia com Realismo Contextual (4)'],
        responseFormat: '9 itens Likert (1–5) + 3 cenários empresariais de Julgamento Situacional (A–D).',
      },
      {
        name: '4. Gestão de Pessoas',
        questionCount: 12,
        indicators: ['Adaptação Situacional e Desenvolvimento (4)', 'Direcionamento, Delegação e Diagnóstico (4)', 'Vínculo, Apoio e Cobrança Equilibrada (4)'],
        responseFormat: '9 itens Likert (1–5) + 3 cenários empresariais de Julgamento Situacional (A–D).',
      },
    ],
    totalQuestions: 48,
    questionSource:
      '48 questões autorais (36 itens comportamentais Likert e 12 cenários empresariais estruturados SJT), redigidas para aplicação tanto a gestores com equipe direta quanto a profissionais atuando por influência.',
    classification: [
      {
        category: 'C',
        label: 'Categoria C — Instrumento autoral fundamentado em teoria existente (Todas as 4 dimensões)',
        explanation:
          'Desenvolvimento independente em português do Brasil com cenários empresariais próprios, preservando os fundamentos teóricos sem copiar itens protegidos de Rotter, CRT ou Northouse/LeaderLens.',
      },
    ],
    scoringRules: [
      'Cada dimensão calcula separadamente o Subíndice de Autoavaliação Likert (A_d, 9 itens, com inversão 6 - raw nos itens reversos) e o Subíndice de Julgamento Situacional (S_d, 3 cenários SJT pontuados por rubrica situacional entre 1,0 e 5,0).',
      'As duas naturezas de item nunca são misturadas como equivalentes: o relatório exibe ambos os subíndices separadamente e o índice de divergência |A_d - S_d|.',
      'Nos cenários SJT, a alternativa de maior pontuação varia de posição (A/B/C/D) e reflete critério situacional técnico (diagnóstico, proporcionalidade e equilíbrio), nunca respostas meramente agradáveis.',
      'Diferencia explicitamente: Competência Demonstrada (composto ≥ 3,75 e |A - S| < 0,85), Competência em Desenvolvimento (composto < 3,75 e |A - S| < 0,85) e Necessita de Maior Evidência (|A - S| ≥ 0,85).',
    ],
    formulas: [
      {
        label: 'Subíndice Autoavaliação (A_d)',
        expression: 'A_d = (Σ x_likert_adj) / 9',
        notes: 'Intervalo 1,00 a 5,00 (3 itens por indicador, sendo 1 reverso por indicador).',
      },
      {
        label: 'Subíndice Julgamento Situacional (S_d)',
        expression: 'S_d = (Σ rubrica_SJT) / 3',
        notes: 'Intervalo 1,00 a 5,00, calculado independentemente da escala Likert.',
      },
      {
        label: 'Escore Composto da Dimensão (D_d)',
        expression: 'D_d = 0,75 × A_d + 0,25 × S_d',
        notes: 'Ponderação proporcional direta à quantidade de itens (9/12 Likert e 3/12 Situacionais).',
      },
      {
        label: 'Composição Geral Operacional Provisória',
        expression: 'G = (D_1 + D_2 + D_3 + D_4) / 4',
        notes: 'Ponderação igual provisória (25% por dimensão), sujeita a recalibração por cargo e estudo empírico.',
      },
    ],
    interpretationCriteria: [
      {
        band: 'Competência Demonstrada',
        range: 'Composto ≥ 3,75 e |A_d - S_d| < 0,85',
        description: 'Coerência elevada entre comportamentos relatados no cotidiano e decisões tomadas nos cenários situacionais.',
      },
      {
        band: 'Competência em Desenvolvimento',
        range: 'Composto < 3,75 e |A_d - S_d| < 0,85',
        description: 'Alinhamento entre autopercepção e prática situacional indicando frente clara de aprimoramento estruturado.',
      },
      {
        band: 'Necessita de Maior Evidência',
        range: '|A_d - S_d| ≥ 0,85',
        description: 'Discrepância expressiva entre autoavaliação e julgamento situacional; recomenda observação prática antes de conclusões.',
      },
    ],
    methodologicalLimitations: [
      'A ponderação igual entre as quatro dimensões (25% cada) e o peso 75%/25% entre Likert e SJT são critérios operacionais provisórios.',
      'O teste não é avaliação neuropsicológica (na Dimensão 1) e não deve ser usado isoladamente para aprovar ou reprovar aptidão para liderar.',
      'Requer estudos empíricos de validade convergente, discriminante e preditiva em lideranças reais.',
    ],
    licensingStatus: [
      'Repositório LeaderLens (github.com/LEO-LAB-2025/Leadership_Quizzes): Inspecionado integralmente; não possui arquivo LICENSE (404 na API GitHub) e declara uso educacional baseado em Peter G. Northouse (SAGE). Nenhum item ou código do repositório foi copiado.',
      'Rotter (1966) e CRT (Frederick, 2005): Utilizados exclusivamente como base teórica conceitual, sem reprodução de itens originais.',
      'Instrumento COMET Competências de Liderança: 100% autoral (Categoria C).',
    ],
    futureValidationNeeds: [
      'Análise de concordância entre escores COMET e avaliações 360° ou indicadores de desempenho de liderança.',
      'Calibração de pesos específicos por nível hierárquico (especialistas, coordenadores, gerentes e diretores).',
      'Validação da validade incremental dos cenários SJT sobre os itens de autorrelato.',
    ],
  },
};
