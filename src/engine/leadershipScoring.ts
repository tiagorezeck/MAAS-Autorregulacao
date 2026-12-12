import { LEADERSHIP_DIMENSIONS, LEADERSHIP_QUESTIONS } from '../data/leadershipTest';
import { getProvisionalBand, toVisualScale0to100 } from './selfRegulationScoring';
import {
  CompetencyClassification,
  LeadershipDimensionResult,
  LeadershipIndicatorResult,
  LeadershipResult,
  LikertQuestion,
  ResponseMap,
  SituationalQuestion,
} from '../types/assessment';

const LIKERT_WEIGHT = 0.75; // 9 Likert items out of 12 per dimension
const SITUATIONAL_WEIGHT = 0.25; // 3 Situational scenarios out of 12 per dimension
const ALIGNMENT_GAP_THRESHOLD = 0.85;

function classifyCompetency(
  compositeMean: number,
  alignmentDelta: number
): CompetencyClassification {
  if (alignmentDelta >= ALIGNMENT_GAP_THRESHOLD) {
    return 'Necessita de maior evidência';
  }
  if (compositeMean >= 3.75) {
    return 'Competência demonstrada';
  }
  return 'Competência em desenvolvimento';
}

function getIndicatorInterpretation(
  dimensionId: string,
  indicatorName: string,
  likertMean: number,
  situationalMean: number,
  compositeMean: number,
  alignmentDelta: number
): string {
  if (alignmentDelta >= ALIGNMENT_GAP_THRESHOLD) {
    if (likertMean > situationalMean) {
      return `Em ${indicatorName}, sua autoavaliação (${likertMean.toFixed(2)}) está acima da escolha registrada nos cenários situacionais (${situationalMean.toFixed(2)}). Vale observar em situações reais de pressão se a prática cotidiana acompanha a intenção declarada.`;
    }
    return `Em ${indicatorName}, suas escolhas nos cenários práticos (${situationalMean.toFixed(2)}) superaram sua autoavaliação cotidiana (${likertMean.toFixed(2)}), sugerindo bom critério decisório que pode ainda não estar plenamente sistematizado na rotina.`;
  }

  if (compositeMean >= 4.1) {
    return `Evidência consistente em ${indicatorName} (média ${compositeMean.toFixed(2)}), com alinhamento sólido entre percepção cotidiana e decisões situacionais.`;
  }
  if (compositeMean >= 3.3) {
    return `Desempenho funcional em ${indicatorName} (média ${compositeMean.toFixed(2)}), apresentando base operacional estabelecida com espaço para ganho de consistência em cenários de maior complexidade.`;
  }

  const contextHint =
    dimensionId === 'gestao-cognitiva'
      ? 'estruturando critérios visíveis de priorização e checagem'
      : dimensionId === 'inteligencia-decisoria'
      ? 'incorporando verificações breves antes de decidir sob urgência'
      : dimensionId === 'autoria-responsabilidade'
      ? 'delimitando ações práticas dentro da sua zona direta de influência'
      : 'calibrando direção, escuta e acompanhamento conforme o momento de cada interlocutor';

  return `Frente prioritária de evolução em ${indicatorName} (média ${compositeMean.toFixed(2)}), recomendando reforço prático ${contextHint}.`;
}

function buildDimensionNarrative(
  dimensionId: string,
  compositeMean: number,
  likertMean: number,
  situationalMean: number,
  alignmentDelta: number
): { narrativeSummary: string; practicalEvidenceNote: string } {
  const high = compositeMean >= 3.8;
  const mid = compositeMean >= 3.0 && compositeMean < 3.8;

  let narrativeSummary = '';
  switch (dimensionId) {
    case 'gestao-cognitiva':
      narrativeSummary = high
        ? 'Demonstra organização mental estruturada para lidar com múltiplas demandas, preservando prioridades diante de interrupções e ajustando rotas quando premissas mudam. Lembre-se de que este mapeamento reflete hábitos de gestão, sem caráter neuropsicológico.'
        : mid
        ? 'Mantém organização funcional em rotinas previsíveis, porém picos de interrupções ou mudanças simultâneas de escopo podem diluir o acompanhamento de etapas intermediárias e favorecer dispersão entre prioridades.'
        : 'Aponta oportunidade relevante de estruturar rotinas de triagem, registro confiável de combinados e revisão de planos antes que urgências operacionais consumam a agenda estratégica.';
      break;
    case 'inteligencia-decisoria':
      narrativeSummary = high
        ? 'Equilibra intuição experiente com checagem analítica deliberada, identificando efeitos colaterais de segunda ordem e agindo com critério mesmo quando faltam informações completas.'
        : mid
        ? 'Apresenta bom senso decisório em situações rotineiras, mas pode oscilar sob urgência comercial ou ambiguidade — ora confiando rápido demais na primeira impressão, ora postergando escolhas reversíveis.'
        : 'Indica necessidade de fortalecer pausas analíticas rápidas antes de compromissos relevantes, avaliando riscos ocultos, custo total e reversibilidade das decisões.';
      break;
    case 'autoria-responsabilidade':
      narrativeSummary = high
        ? 'Sustenta postura madura de protagonismo: age com firmeza sobre fatores controláveis, presta contas com transparência e lê com realismo limites externos sem cair em culpa paralisante nem terceirização.'
        : mid
        ? 'Assume responsabilidades diretas no cotidiano, mas em situações de atrito interáreas ou restrições externas severas pode alternar entre postura defensiva e absorção solitária de falhas.'
        : 'Recomenda-se ampliar ações propositivas sobre gargalos controláveis, transformando desvios em acordos de processo em vez de justificativas externas ou sobrecarga silenciosa.';
      break;
    case 'gestao-pessoas':
    default:
      narrativeSummary = high
        ? 'Adapta o estilo de condução à maturidade técnica e motivacional de cada pessoa, diagnostica gargalos antes de cobrar esforço e combina clareza de entrega com vínculo de confiança.'
        : mid
        ? 'Conduz relacionamentos e entregas com boa intenção colaborativa, mas pode tender a um estilo padrão único ou adiar conversas corretivas difíceis para preservar harmonia imediata.'
        : 'Aponta foco prioritário em desenvolver leitura situacional (direcionar quem precisa de método, apoiar e diagnosticar quedas de quem já domina a tarefa) e pactuar expectativas observáveis.';
      break;
  }

  let practicalEvidenceNote = '';
  if (alignmentDelta >= ALIGNMENT_GAP_THRESHOLD) {
    practicalEvidenceNote =
      likertMean > situationalMean
        ? `Diferença relevante observada: autopercepção (${likertMean.toFixed(2)}) superior ao desempenho nos cenários decisórios (${situationalMean.toFixed(2)}). Recomenda-se observar escolhas reais sob pressão para confirmar evidências práticas.`
        : `Diferença relevante observada: decisões nos cenários práticos (${situationalMean.toFixed(2)}) superam a autopercepção cotidiana (${likertMean.toFixed(2)}). Há repertório decisório sólido que pode ganhar mais regularidade no dia a dia.`;
  } else {
    practicalEvidenceNote = `Boa coerência entre a autoavaliação comportamental (${likertMean.toFixed(2)}) e as respostas aos cenários situacionais (${situationalMean.toFixed(2)}), com variação de apenas ${alignmentDelta.toFixed(2)} ponto(s).`;
  }

  return { narrativeSummary, practicalEvidenceNote };
}

function buildDevelopmentAction(dim: LeadershipDimensionResult): {
  dimensionName: string;
  status: CompetencyClassification;
  action: string;
  practiceContext: string;
} {
  const weakestInd = [...dim.indicators].sort((a, b) => a.compositeMean - b.compositeMean)[0];

  switch (dim.id) {
    case 'gestao-cognitiva':
      return {
        dimensionName: dim.name,
        status: dim.classification,
        action:
          dim.classification === 'Competência demonstrada'
            ? `Compartilhar seu método de ${weakestInd.name.toLowerCase()} com pares e revisar quinzenalmente compromissos que exigem ajuste de rota.`
            : `Instituir um ritual diário de 10 minutos no início do expediente definindo as 2 entregas inegociáveis do dia e um ponto fixo de checagem intermediária para projetos com dependências.`,
        practiceContext: `Foco específico no indicador ${weakestInd.name} (${weakestInd.compositeMean.toFixed(2)}/5,00).`,
      };
    case 'inteligencia-decisoria':
      return {
        dimensionName: dim.name,
        status: dim.classification,
        action:
          dim.classification === 'Competência demonstrada'
            ? `Aplicar revisão pós-decisão mensal em escolhas críticas para calibrar premissas e acelerar decisões reversíveis.`
            : `Antes de aprovar propostas com prazo apertado, aplicar checklist de 3 perguntas: (1) Qual dado contradiz minha intuição? (2) Qual o efeito colateral em 90 dias? (3) A decisão é reversível?`,
        practiceContext: `Foco específico no indicador ${weakestInd.name} (${weakestInd.compositeMean.toFixed(2)}/5,00).`,
      };
    case 'autoria-responsabilidade':
      return {
        dimensionName: dim.name,
        status: dim.classification,
        action:
          dim.classification === 'Competência demonstrada'
            ? `Mentorar colegas na condução de acordos interáreas transparentes e na separação clara entre controle direto e restrições contextuais.`
            : `Em cada desvio relevante ou restrição externa, mapear em duas colunas: "O que controlo agora" vs. "O que preciso negociar com patrocinadores", propondo sempre ao menos uma ação concreta.`,
        practiceContext: `Foco específico no indicador ${weakestInd.name} (${weakestInd.compositeMean.toFixed(2)}/5,00).`,
      };
    case 'gestao-pessoas':
    default:
      return {
        dimensionName: dim.name,
        status: dim.classification,
        action:
          dim.classification === 'Competência demonstrada'
            ? `Aprimorar a calibração situacional em situações de crise ou baixa clareza estrutural, fortalecendo autonomia sustentável no time.`
            : `Antes de conversas de acompanhamento, diagnosticar em 4 eixos (clareza, competência, motivação ou estrutura) e praticar feedback factual semanal com critérios objetivos.`,
        practiceContext: `Foco específico no indicador ${weakestInd.name} (${weakestInd.compositeMean.toFixed(2)}/5,00).`,
      };
  }
}

export function calculateLeadershipResult(responses: ResponseMap): LeadershipResult {
  const dimensionResults: LeadershipDimensionResult[] = LEADERSHIP_DIMENSIONS.map((dim) => {
    const dimQuestions = LEADERSHIP_QUESTIONS.filter((q) => q.dimensionId === dim.id);

    const indicatorResults: LeadershipIndicatorResult[] = dim.indicators.map((ind) => {
      const indQuestions = dimQuestions.filter((q) => q.indicatorId === ind.id);
      const likertQs = indQuestions.filter((q): q is LikertQuestion => q.kind === 'likert');
      const sitQs = indQuestions.filter((q): q is SituationalQuestion => q.kind === 'situational');

      const likertScores = likertQs.map((q) => {
        const raw = Number(responses[q.id]);
        if (!raw || raw < 1 || raw > 5) {
          throw new Error(`Resposta Likert inválida na questão ${q.code}.`);
        }
        return q.reversed ? 6 - raw : raw;
      });

      const sitScores = sitQs.map((q) => {
        const chosen = responses[q.id];
        const opt = q.options.find((o) => o.id === chosen);
        if (!opt) {
          throw new Error(`Alternativa situacional ausente na questão ${q.code}.`);
        }
        return opt.score;
      });

      const likertMean = Number(
        (likertScores.reduce((a, b) => a + b, 0) / likertScores.length).toFixed(2)
      );
      const situationalMean = Number(
        (sitScores.reduce((a, b) => a + b, 0) / sitScores.length).toFixed(2)
      );
      const compositeMean = Number(
        (likertMean * LIKERT_WEIGHT + situationalMean * SITUATIONAL_WEIGHT).toFixed(2)
      );
      const alignmentDelta = Number(Math.abs(likertMean - situationalMean).toFixed(2));
      const classification = classifyCompetency(compositeMean, alignmentDelta);

      return {
        id: ind.id,
        dimensionId: dim.id,
        name: ind.name,
        likertMean,
        situationalMean,
        compositeMean,
        visualScale: toVisualScale0to100(compositeMean),
        alignmentDelta,
        classification,
        interpretation: getIndicatorInterpretation(
          dim.id,
          ind.name,
          likertMean,
          situationalMean,
          compositeMean,
          alignmentDelta
        ),
      };
    });

    const likertMean = Number(
      (
        indicatorResults.reduce((acc, i) => acc + i.likertMean, 0) / indicatorResults.length
      ).toFixed(2)
    );
    const situationalMean = Number(
      (
        indicatorResults.reduce((acc, i) => acc + i.situationalMean, 0) / indicatorResults.length
      ).toFixed(2)
    );
    const compositeMean = Number(
      (likertMean * LIKERT_WEIGHT + situationalMean * SITUATIONAL_WEIGHT).toFixed(2)
    );
    const alignmentDelta = Number(Math.abs(likertMean - situationalMean).toFixed(2));
    const band = getProvisionalBand(compositeMean);
    const classification = classifyCompetency(compositeMean, alignmentDelta);
    const { narrativeSummary, practicalEvidenceNote } = buildDimensionNarrative(
      dim.id,
      compositeMean,
      likertMean,
      situationalMean,
      alignmentDelta
    );

    return {
      id: dim.id,
      name: dim.name,
      likertMean,
      situationalMean,
      compositeMean,
      visualScale: toVisualScale0to100(compositeMean),
      alignmentDelta,
      band,
      classification,
      indicators: indicatorResults,
      narrativeSummary,
      practicalEvidenceNote,
    };
  });

  // Composição Geral Operacional Provisória (ponderação igual 25% por dimensão)
  const provisionalCompositeMean = Number(
    (
      dimensionResults.reduce((acc, d) => acc + d.compositeMean, 0) / dimensionResults.length
    ).toFixed(2)
  );
  const provisionalVisualScale = toVisualScale0to100(provisionalCompositeMean);
  const provisionalBand = getProvisionalBand(provisionalCompositeMean);

  const scores = dimensionResults.map((d) => d.compositeMean);
  const maxScore = Math.max(...scores);
  const minScore = Math.min(...scores);
  const spread = Number((maxScore - minScore).toFixed(2));
  const variance =
    scores.reduce((acc, s) => acc + Math.pow(s - provisionalCompositeMean, 2), 0) / scores.length;
  const standardDeviation = Number(Math.sqrt(variance).toFixed(2));

  let profileLabel: 'Perfil Equilibrado' | 'Assimetria Moderada' | 'Assimetria Acentuada' =
    'Perfil Equilibrado';
  let balanceExplanation =
    'As quatro competências apresentam desenvolvimento homogêneo, permitindo atuação consistente entre planejamento, decisão, autoria e condução de pessoas.';
  if (spread >= 1.2) {
    profileLabel = 'Assimetria Acentuada';
    balanceExplanation = `Há diferença expressiva (${spread.toFixed(2)} pontos na escala 1–5) entre sua competência predominante e a de menor pontuação, indicando risco de compensar lacunas com pontos fortes já habituais.`;
  } else if (spread > 0.6) {
    profileLabel = 'Assimetria Moderada';
    balanceExplanation = `Variação moderada (${spread.toFixed(2)} pontos na escala 1–5) entre as quatro dimensões, sugerindo prioridades claras de equilíbrio para contextos de liderança mais amplos.`;
  }

  const sortedDims = [...dimensionResults].sort((a, b) => b.compositeMean - a.compositeMean);
  const predominant = sortedDims[0];
  const priority = sortedDims[sortedDims.length - 1];

  const demonstrated = dimensionResults
    .filter((d) => d.classification === 'Competência demonstrada')
    .map((d) => d.name);
  const inDevelopment = dimensionResults
    .filter((d) => d.classification === 'Competência em desenvolvimento')
    .map((d) => d.name);
  const needsEvidence = dimensionResults
    .filter((d) => d.classification === 'Necessita de maior evidência')
    .map((d) => d.name);

  let mainLeadershipRisk = '';
  if (needsEvidence.length > 0) {
    mainLeadershipRisk = `Divergência entre autopercepção e decisões situacionais em ${needsEvidence.join(' e ')}, o que pode gerar desconexão entre discurso de liderança e prática sob pressão.`;
  } else if (priority.id === 'gestao-pessoas' && predominant.compositeMean >= 3.7) {
    mainLeadershipRisk =
      'Risco de centralizar entregas ou cobrar resultados sem calibrar adequadamente clareza, autonomia e apoio conforme o estágio de cada interlocutor.';
  } else if (priority.id === 'inteligencia-decisoria') {
    mainLeadershipRisk =
      'Risco de decidir rápido demais com base em impressões iniciais ou postergar escolhas críticas quando o cenário exige ponderação estruturada de riscos.';
  } else if (priority.id === 'gestao-cognitiva') {
    mainLeadershipRisk =
      'Risco de sobrecarga por dispersão entre urgências imediatas, dificultando o acompanhamento contínuo de metas e revisões estratégicas.';
  } else {
    mainLeadershipRisk =
      'Risco de desgaste em cenários de restrição externa caso falte equilíbrio entre responsabilização direta, negociação de limites e mobilização do entorno.';
  }

  return {
    testId: 'competencias-lideranca',
    calculatedAt: new Date().toISOString(),
    provisionalCompositeMean,
    provisionalVisualScale,
    provisionalBand,
    balanceMetrics: {
      spread,
      standardDeviation,
      profileLabel,
      explanation: balanceExplanation,
    },
    dimensions: dimensionResults,
    predominantDimensionId: predominant.id,
    priorityDimensionId: priority.id,
    executiveSynthesis: {
      mostDevelopedCompetency: `${predominant.name} (${predominant.compositeMean.toFixed(2)}/5,00 — ${predominant.classification})`,
      mostAttentionCompetency: `${priority.name} (${priority.compositeMean.toFixed(2)}/5,00 — ${priority.classification})`,
      mainLeadershipRisk,
      developmentPriority: `Concentrar ações práticas em ${priority.name} e alinhar autopercepção e critério situacional nos indicadores abaixo de 3,50.`,
    },
    competencySummaryGroups: {
      demonstrated,
      inDevelopment,
      needsEvidence,
    },
    developmentPlan: dimensionResults.map(buildDevelopmentAction),
    provisionalNotice:
      'A composição geral adota ponderação operacional provisória igual (25% por dimensão), mantendo separados os subíndices de Autoavaliação Likert (75%) e Julgamento Situacional (25%). Os resultados apoiam o desenvolvimento profissional e não determinam aptidão ou inaptidão absoluta para liderar.',
  };
}
