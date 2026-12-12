import {
  SELF_REGULATION_INDICATORS,
  SELF_REGULATION_QUESTIONS,
} from '../data/selfRegulationTest';
import {
  OperationalBand,
  ResponseMap,
  SelfRegulationIndicatorResult,
  SelfRegulationResult,
} from '../types/assessment';

export function toVisualScale0to100(mean: number): number {
  const clamped = Math.max(1, Math.min(5, mean));
  return Number((((clamped - 1) / 4) * 100).toFixed(1));
}

export function getProvisionalBand(mean: number): OperationalBand {
  if (mean < 2.25) {
    return {
      id: 'inicial',
      label: 'Nível Inicial (Critério Operacional Provisório)',
      shortLabel: 'Nível Inicial',
      minScore: 1.0,
      maxScore: 2.24,
      semanticTone: 'rose',
    };
  }
  if (mean < 3.25) {
    return {
      id: 'desenvolvimento',
      label: 'Em Desenvolvimento (Critério Operacional Provisório)',
      shortLabel: 'Em Desenvolvimento',
      minScore: 2.25,
      maxScore: 3.24,
      semanticTone: 'amber',
    };
  }
  if (mean < 4.2) {
    return {
      id: 'consistente',
      label: 'Consistente (Critério Operacional Provisório)',
      shortLabel: 'Consistente',
      minScore: 3.25,
      maxScore: 4.19,
      semanticTone: 'blue',
    };
  }
  return {
    id: 'consolidado',
    label: 'Consolidado (Critério Operacional Provisório)',
    shortLabel: 'Consolidado',
    minScore: 4.2,
    maxScore: 5.0,
    semanticTone: 'emerald',
  };
}

interface IndicatorNarrativeSpec {
  meaning: string;
  dailyExpression: Record<OperationalBand['id'], string>;
  executionImpact: Record<OperationalBand['id'], string>;
  practicalGuidance: Record<OperationalBand['id'], string>;
}

const INDICATOR_COPY: Record<string, IndicatorNarrativeSpec> = {
  'controle-impulsos': {
    meaning:
      'Mede a habilidade de criar um intervalo entre um estímulo desafiador e a resposta observável, evitando ações precipitadas.',
    dailyExpression: {
      consolidado:
        'Diante de críticas, urgências ou atritos em reuniões, você segura a primeira reação e escolhe respostas ponderadas.',
      consistente:
        'Na maioria das situações mantém serenidade e escuta até o fim, com raros episódios de resposta apressada sob estresse agudo.',
      desenvolvimento:
        'Em situações cotidianas consegue ponderar, mas sob pressão de tempo ou provocação direta há tendência a responder rápido demais e ajustar depois.',
      inicial:
        'Reações imediatas de irritação, interrupção ou decisão apressada surgem com frequência antes da avaliação calma dos fatos.',
    },
    executionImpact: {
      consolidado:
        'Preserva relações de confiança e reduz retrabalho causado por comunicados ou decisões intempestivas.',
      consistente:
        'Favorece negociações maduras, embora picos de sobrecarga ainda peçam vigilância para evitar respostas curtas.',
      desenvolvimento:
        'Decisões ou falas no calor do momento podem exigir reparos relacionais posteriores e consumir energia da equipe.',
      inicial:
        'Aumenta a exposição a conflitos evitáveis, arrependimento decisório e desgaste na credibilidade cotidiana.',
    },
    practicalGuidance: {
      consolidado:
        'Mantenha protocolos de pausa breve antes de temas críticos e compartilhe critérios de decisão serena em reuniões tensas.',
      consistente:
        'Adote a regra prática de aguardar 15 minutos antes de responder mensagens com carga emocional elevada.',
      desenvolvimento:
        'Estabeleça um sinal pessoal de pausa (anotar o argumento antes de falar ou respirar por 10 segundos) sempre que sentir urgência reativa.',
      inicial:
        'Crie uma barreira física simples para comunicações sensíveis: redija a resposta em rascunho e só envie após reler 30 minutos depois.',
    },
  },
  'persistencia-disciplina': {
    meaning:
      'Avalia a capacidade de manter empenho regular em tarefas difíceis, extensas ou operacionais mesmo quando o entusiasmo inicial diminui.',
    dailyExpression: {
      consolidado:
        'Sustenta entregas exigentes e rotinas combinadas com estabilidade, avançando mesmo em dias de menor disposição.',
      consistente:
        'Conclui a grande maioria das atividades difíceis dentro do previsto, precisando apenas de marcos claros em demandas muito longas.',
      desenvolvimento:
        'Avança bem em projetos estimulantes, mas tende a adiar etapas burocráticas ou complexas quando encontra os primeiros entraves.',
      inicial:
        'Tarefas longas ou áridas frequentemente ficam estacionadas diante de obstáculos iniciais, sendo substituídas por demandas mais fáceis.',
    },
    executionImpact: {
      consolidado:
        'Gera previsibilidade de entrega e confiança para assumir frentes estruturais que dependem de fôlego contínuo.',
      consistente:
        'Sustenta metas de médio prazo com boa cadência, com risco leve de lentidão em processos altamente repetitivos.',
      desenvolvimento:
        'Pendências difíceis podem se acumular silenciosamente, gerando corrida de última hora quando os prazos apertam.',
      inicial:
        'Compromete a conclusão de projetos estratégicos que exigem maturação progressiva além do impulso inicial.',
    },
    practicalGuidance: {
      consolidado:
        'Preserve pausas regenerativas planejadas para que a alta disciplina não se converta em rigidez ou excesso de carga.',
      consistente:
        'Divida entregas extensas em blocos de 45 minutos com critério explícito de conclusão parcial ao final de cada bloco.',
      desenvolvimento:
        'Inicie o expediente dedicando os primeiros 30 minutos à etapa mais difícil do projeto antes de abrir demandas rápidas.',
      inicial:
        'Quebre qualquer tarefa adiada em uma microação de 15 minutos com horário marcado na agenda e registro visível de avanço.',
    },
  },
  'ajuste-comportamental': {
    meaning:
      'Investiga a flexibilidade prática para reconhecer quando uma conduta ou método não funciona e corrigir a rota sem resistência rígida.',
    dailyExpression: {
      consolidado:
        'Lê sinais de desalinhamento rapidamente, acolhe feedbacks objetivos sem postura defensiva e recalibra a abordagem em tempo hábil.',
      consistente:
        'Adapta métodos e postura com boa fluidez diante de mudanças, mantendo o foco no objetivo central.',
      desenvolvimento:
        'Aceita ajustes quando a evidência fica evidente, mas pode insistir tempo demais em um hábito conhecido antes de testar outro caminho.',
      inicial:
        'Costuma sustentar abordagens já conhecidas mesmo quando geram atrito, atraso ou retornos claros de ineficácia.',
    },
    executionImpact: {
      consolidado:
        'Acelera o aprendizado contínuo e evita desperdício de esforço em soluções que já perderam aderência ao contexto.',
      consistente:
        'Mantém adaptabilidade saudável em ambientes dinâmicos sem perder coerência de propósito.',
      desenvolvimento:
        'A demora em revisar a rota eleva o custo de correção e pode transmitir impressão de inflexibilidade em situações novas.',
      inicial:
        'Risco elevado de repetir erros operacionais ou relacionais por resistência em abandonar rotinas que não entregam resultado.',
    },
    practicalGuidance: {
      consolidado:
        'Documente lições aprendidas após mudanças de rota bem-sucedidas para acelerar a adaptação coletiva do time.',
      consistente:
        'Inclua uma pergunta fixa de revisão semanal: "O que fiz esta semana que precisa ser feito de outro jeito na próxima?"',
      desenvolvimento:
        'Ao receber um feedback crítico, peça um exemplo concreto de comportamento alternativo e teste-o já na interação seguinte.',
      inicial:
        'Defina antecipadamente um critério objetivo de revisão: se um método falhar duas vezes seguidas, interrompa e teste outra opção.',
    },
  },
  'controle-distracoes': {
    meaning:
      'Mede a proteção ativa do espaço mental e ambiental contra interrupções, notificações e tarefas concorrentes mais atrativas.',
    dailyExpression: {
      consolidado:
        'Blinda blocos de concentração, administra notificações de forma intencional e retoma o raciocínio com agilidade após imprevistos.',
      consistente:
        'Protege bem o foco nas atividades prioritárias, sofrendo apenas pequenas quebras quando há alta demanda simultânea de canais.',
      desenvolvimento:
        'Tem intenção de manter prioridades, mas alertas digitais ou demandas novas mais interessantes fragmentam o ritmo de trabalho.',
      inicial:
        'Interrupções externas e checagens imediatas dominam o dia, tornando raro completar um bloco contínuo de concentração profunda.',
    },
    executionImpact: {
      consolidado:
        'Maximiza qualidade técnica, reduz erros de atenção e diminui o tempo total gasto para concluir análises complexas.',
      consistente:
        'Assegura boa qualidade na maioria das entregas, com margem de ganho ao reduzir alternância de contexto.',
      desenvolvimento:
        'A fragmentação constante aumenta o cansaço cognitivo e faz atividades de uma hora se estenderem pela tarde inteira.',
      inicial:
        'Alta sensação de ocupação com baixa sensação de avanço real, elevando falhas por omissão e atrasos em entregas analíticas.',
    },
    practicalGuidance: {
      consolidado:
        'Mantenha janelas específicas de resposta a mensagens para proteger seus blocos de trabalho profundo sem gerar ansiedade na equipe.',
      consistente:
        'Estabeleça dois períodos diários de 60 minutos com notificações silenciadas e apenas uma janela aberta por vez.',
      desenvolvimento:
        'Antes de atender a uma interrupção, anote em 5 segundos o próximo micro-passo da tarefa atual para retomar sem perda de contexto.',
      inicial:
        'Desative alertas visuais e sonoros não emergenciais no computador e no celular durante blocos de 40 minutos de execução focada.',
    },
  },
  'consistencia-execucao': {
    meaning:
      'Avalia a regularidade entre início, acompanhamento intermediário e fechamento completo das entregas com padrão estável.',
    dailyExpression: {
      consolidado:
        'Distribui o ritmo ao longo dos prazos, verifica detalhes finais mesmo sob pressão e encerra compromissos sem deixar pontas soltas.',
      consistente:
        'Mantém regularidade confiável nas entregas, com eventuais oscilações apenas em picos excepcionais de volume.',
      desenvolvimento:
        'Alterna momentos de alta produtividade com períodos de acúmulo de pendências básicas e correria próxima aos prazos finais.',
      inicial:
        'A execução oscila fortemente conforme o nível de urgência, com frequência de acúmulo na véspera e lacunas de acompanhamento.',
    },
    executionImpact: {
      consolidado:
        'Constrói reputação sólida de confiabilidade e reduz drasticamente crises operacionais de última hora.',
      consistente:
        'Garante previsibilidade para parceiros e gestores, com oportunidade de refinar a revisão de fechamento.',
      desenvolvimento:
        'A concentração de esforço no final do prazo reduz o tempo de revisão e aumenta a chance de inconsistências.',
      inicial:
        'Compromete prazos intermediários e gera sobrecarga recorrente tanto para você quanto para quem depende das suas etapas.',
    },
    practicalGuidance: {
      consolidado:
        'Use revisões breves de encerramento para consolidar o padrão de entrega e identificar onde processos podem ficar mais simples.',
      consistente:
        'Reserve 15 minutos no fim da sexta-feira para conferir compromissos abertos e garantir zero pontas soltas na semana seguinte.',
      desenvolvimento:
        'Crie marcos intermediários obrigatórios (ex.: 40% e 80% da entrega) com data no calendário antes do prazo final.',
      inicial:
        'Mantenha uma lista única de compromissos ativos com data de verificação diária de 10 minutos, fechando o dia com três entregas concluídas.',
    },
  },
};

export function calculateSelfRegulationResult(responses: ResponseMap): SelfRegulationResult {
  const scoredItems = SELF_REGULATION_QUESTIONS.map((q) => {
    const raw = Number(responses[q.id]);
    if (!raw || raw < 1 || raw > 5) {
      throw new Error(`Resposta ausente ou inválida na questão ${q.code}.`);
    }
    const adjusted = q.reversed ? 6 - raw : raw;
    return { question: q, raw, adjusted };
  });

  const overallMean = Number(
    (scoredItems.reduce((acc, i) => acc + i.adjusted, 0) / scoredItems.length).toFixed(2)
  );
  const overallVisualScale = toVisualScale0to100(overallMean);
  const overallBand = getProvisionalBand(overallMean);

  const indicatorResults: SelfRegulationIndicatorResult[] = SELF_REGULATION_INDICATORS.map((ind) => {
    const indItems = scoredItems.filter((item) => item.question.indicatorId === ind.id);
    const mean = Number(
      (indItems.reduce((acc, i) => acc + i.adjusted, 0) / indItems.length).toFixed(2)
    );
    const band = getProvisionalBand(mean);
    const copy = INDICATOR_COPY[ind.id];
    return {
      id: ind.id,
      name: ind.name,
      mean,
      visualScale: toVisualScale0to100(mean),
      band,
      itemCount: indItems.length,
      meaning: copy.meaning,
      dailyExpression: copy.dailyExpression[band.id],
      executionImpact: copy.executionImpact[band.id],
      practicalGuidance: copy.practicalGuidance[band.id],
    };
  });

  const maxIndMean = Math.max(...indicatorResults.map((i) => i.mean));
  const minIndMean = Math.min(...indicatorResults.map((i) => i.mean));

  const strongestIndicators = indicatorResults.filter((i) => i.mean === maxIndMean);
  const attentionIndicators = indicatorResults.filter((i) => i.mean === minIndMean);

  const topStrengthIndicator = strongestIndicators[0];
  const topAttentionIndicator = attentionIndicators[0];

  const primaryResource = {
    title: strongestIndicators.map((i) => i.name).join(' e '),
    score: topStrengthIndicator.mean,
    summary: topStrengthIndicator.dailyExpression,
  };

  const primaryAttentionPoint = {
    title: attentionIndicators.map((i) => i.name).join(' e '),
    score: topAttentionIndicator.mean,
    summary: topAttentionIndicator.executionImpact,
  };

  const spread = Number((maxIndMean - minIndMean).toFixed(2));
  let functioningRisk = '';
  if (overallMean < 2.6) {
    functioningRisk =
      'Sob exigência emocional ou prazos apertados, a baixa estabilidade na contenção de impulsos e proteção do foco eleva o risco de reações precipitadas e retrabalho.';
  } else if (spread >= 1.25) {
    functioningRisk =
      `Há contraste marcante entre ${primaryResource.title} e ${primaryAttentionPoint.title}, indicando que você compensa sobrecargas apoiando-se no ponto forte enquanto o elo mais frágil cede sob pressão.`;
  } else if (overallMean >= 3.7) {
    functioningRisk =
      'O principal cuidado é evitar que a alta exigência pessoal de disciplina reduza pausas regenerativas em momentos de estresse prolongado.';
  } else {
    functioningRisk =
      `A menor consistência em ${primaryAttentionPoint.title} tende a gerar gargalos pontuais quando múltiplas demandas emocionais ou operacionais ocorrem juntas.`;
  }

  const sortedIndicators = [...indicatorResults].sort((a, b) => a.mean - b.mean);
  const lowestOne = sortedIndicators[0];
  const lowestTwo = sortedIndicators[1];

  const developmentPlan = [
    {
      title: `Fortalecimento dirigido em ${lowestOne.name}`,
      targetArea: lowestOne.name,
      action: lowestOne.practicalGuidance,
      weeklyCadence: 'Praticar diariamente na primeira hora de trabalho por 3 semanas.',
    },
    {
      title: `Rotina de ajuste para ${lowestTwo.name}`,
      targetArea: lowestTwo.name,
      action: lowestTwo.practicalGuidance,
      weeklyCadence: 'Acompanhar adesão em check-in de 10 minutos às quartas e sextas.',
    },
    {
      title: `Alavancagem de ${topStrengthIndicator.name} sobre áreas em desenvolvimento`,
      targetArea: `Integração ${topStrengthIndicator.name} -> ${lowestOne.name}`,
      action: `Utilize sua consistência em ${topStrengthIndicator.name} como gatilho de apoio: associe um micro-hábito de ${lowestOne.name.toLowerCase()} imediatamente após uma rotina em que você já apresenta estabilidade.`,
      weeklyCadence: 'Revisar efeito percebido após 21 dias de aplicação contínua.',
    },
  ];

  return {
    testId: 'autorregulacao',
    calculatedAt: new Date().toISOString(),
    overallMean,
    overallVisualScale,
    overallBand,
    itemCount: scoredItems.length,
    indicators: indicatorResults,
    strongestIndicatorIds: strongestIndicators.map((i) => i.id),
    attentionIndicatorIds: attentionIndicators.map((i) => i.id),
    primaryResource,
    primaryAttentionPoint,
    executiveSynthesis: {
      mainStrength: `${primaryResource.title} (média ${primaryResource.score.toFixed(2).replace('.', ',')}/5,00) — ${primaryResource.summary}`,
      mainDifficulty: `${primaryAttentionPoint.title} (média ${primaryAttentionPoint.score.toFixed(2).replace('.', ',')}/5,00) — ${primaryAttentionPoint.summary}`,
      functioningRisk,
      developmentPriority: `Priorizar ${lowestOne.name} e consolidar rituais práticos de freio reativo e encerramento de entregas.`,
    },
    developmentPlan,
    provisionalNotice:
      'Módulo independente de Autorregulação Comportamental (20 itens em escala 1–5). As faixas interpretativas e a transformação visual de 0 a 100 utilizam critérios operacionais provisórios da COMET, sem representar percentual de capacidade humana nem diagnóstico clínico.',
  };
}
