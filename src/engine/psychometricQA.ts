import { LEADERSHIP_QUESTIONS } from '../data/leadershipTest';
import { MAAS_ATTENTIONAL_QUESTIONS } from '../data/maasAttentionalTest';
import { SELF_REGULATION_QUESTIONS } from '../data/selfRegulationTest';
import { calculateLeadershipResult } from './leadershipScoring';
import { calculateMaasAttentionalResult } from './maasAttentionalScoring';
import { calculateSelfRegulationResult } from './selfRegulationScoring';
import {
  LeadershipResult,
  MaasAttentionalResult,
  ResponseMap,
  SelfRegulationResult,
  SituationalQuestion,
} from '../types/assessment';

export interface QAScenarioOutcome {
  id: string;
  label: string;
  description: string;
  passed: boolean;
  details: string;
  metricsSummary: string;
}

function buildMaasResponses(
  mode: 'min' | 'max' | 'mid' | 'discrepant'
): ResponseMap {
  const map: ResponseMap = {};
  MAAS_ATTENTIONAL_QUESTIONS.forEach((q) => {
    if (mode === 'min') {
      map[q.id] = q.reversed ? 5 : 1;
    } else if (mode === 'max') {
      map[q.id] = q.reversed ? 1 : 5;
    } else if (mode === 'mid') {
      map[q.id] = 3;
    } else {
      // Discrepant: high attention in conversations/errors (5), low in automatic behaviors/present moment (1)
      if (q.indicatorId === 'atencao-conversas' || q.indicatorId === 'percepcao-erros') {
        map[q.id] = q.reversed ? 1 : 5;
      } else if (q.indicatorId === 'comportamentos-automaticos' || q.indicatorId === 'momento-presente') {
        map[q.id] = q.reversed ? 5 : 1;
      } else {
        map[q.id] = 3;
      }
    }
  });
  return map;
}

function buildSelfRegResponses(
  mode: 'min' | 'max' | 'mid' | 'discrepant'
): ResponseMap {
  const map: ResponseMap = {};
  SELF_REGULATION_QUESTIONS.forEach((q) => {
    if (mode === 'min') {
      map[q.id] = q.reversed ? 5 : 1;
    } else if (mode === 'max') {
      map[q.id] = q.reversed ? 1 : 5;
    } else if (mode === 'mid') {
      map[q.id] = 3;
    } else {
      // Discrepant: low impulse/distraction control (1), high persistence (5)
      if (q.indicatorId === 'controle-impulsos' || q.indicatorId === 'controle-distracoes') {
        map[q.id] = q.reversed ? 5 : 1;
      } else if (q.indicatorId === 'persistencia-disciplina') {
        map[q.id] = q.reversed ? 1 : 5;
      } else {
        map[q.id] = 3;
      }
    }
  });
  return map;
}

function buildLeadershipResponses(
  mode: 'min' | 'max' | 'mid' | 'discrepant'
): ResponseMap {
  const map: ResponseMap = {};
  LEADERSHIP_QUESTIONS.forEach((q) => {
    if (q.kind === 'likert') {
      if (mode === 'min') {
        map[q.id] = q.reversed ? 5 : 1;
      } else if (mode === 'max') {
        map[q.id] = q.reversed ? 1 : 5;
      } else if (mode === 'mid') {
        map[q.id] = 3;
      } else {
        if (q.dimensionId === 'gestao-cognitiva') {
          map[q.id] = q.reversed ? 5 : 1;
        } else {
          map[q.id] = q.reversed ? 1 : 5;
        }
      }
    } else {
      const sit = q as SituationalQuestion;
      const sorted = [...sit.options].sort((a, b) => a.score - b.score);
      if (mode === 'min') {
        map[q.id] = sorted[0].id;
      } else if (mode === 'max') {
        map[q.id] = sorted[sorted.length - 1].id;
      } else if (mode === 'mid') {
        map[q.id] = sorted[Math.floor(sorted.length / 2)].id;
      } else {
        if (q.dimensionId === 'gestao-pessoas') {
          map[q.id] = sorted[0].id;
        } else {
          map[q.id] = sorted[sorted.length - 1].id;
        }
      }
    }
  });
  return map;
}

export function runMaasQASuite(): QAScenarioOutcome[] {
  const cases: {
    id: string;
    label: string;
    mode: 'min' | 'max' | 'mid' | 'discrepant';
    desc: string;
    check: (r: MaasAttentionalResult) => boolean;
  }[] = [
    {
      id: 'maas-min',
      label: 'Pontuação Mínima Real (1,00)',
      mode: 'min',
      desc: 'Valida inversão dos 10 itens negativos da subescala Consciência Atencional COMET.',
      check: (r) => r.mean === 1 && r.visualScale === 0 && r.band.id === 'inicial',
    },
    {
      id: 'maas-max',
      label: 'Pontuação Máxima Real (5,00)',
      mode: 'max',
      desc: 'Valida teto exato de 5,00 (100,0 visual) em todos os 7 focos investigados.',
      check: (r) => r.mean === 5 && r.visualScale === 100 && r.band.id === 'consolidado',
    },
    {
      id: 'maas-mid',
      label: 'Pontuação Intermediária Neutra (3,00)',
      mode: 'mid',
      desc: 'Respostas neutras (3); verifica invariância da transformação 6 - 3 = 3.',
      check: (r) => r.mean === 3 && r.visualScale === 50 && r.band.id === 'desenvolvimento',
    },
    {
      id: 'maas-disc',
      label: 'Perfil Discrepante por Focos Atencionais',
      mode: 'discrepant',
      desc: 'Alta escuta/percepção de erros (5,00) vs. piloto automático e dispersão presente (1,00).',
      check: (r) =>
        r.strongestFacetIds.includes('atencao-conversas') &&
        r.strongestFacetIds.includes('percepcao-erros') &&
        r.attentionFacetIds.includes('comportamentos-automaticos') &&
        r.attentionFacetIds.includes('momento-presente'),
    },
  ];

  return cases.map((c) => {
    const result = calculateMaasAttentionalResult(buildMaasResponses(c.mode));
    const passed = c.check(result);
    return {
      id: c.id,
      label: c.label,
      description: c.desc,
      passed,
      details: `Média=${result.mean.toFixed(2)} | Visual=${result.visualScale.toFixed(1)} | Faixa=${result.band.shortLabel}`,
      metricsSummary: `Força: ${result.strongestFacetIds.join(', ')} · Atenção: ${result.attentionFacetIds.join(', ')}`,
    };
  });
}

export function runSelfRegulationQASuite(): QAScenarioOutcome[] {
  const cases: {
    id: string;
    label: string;
    mode: 'min' | 'max' | 'mid' | 'discrepant';
    desc: string;
    check: (r: SelfRegulationResult) => boolean;
  }[] = [
    {
      id: 'sr-min',
      label: 'Pontuação Mínima Real (1,00)',
      mode: 'min',
      desc: 'Testa inversão correta dos 5 itens reversos (1 por indicador) para atingir exatamente 1,00.',
      check: (r) =>
        r.overallMean === 1 &&
        r.overallVisualScale === 0 &&
        r.overallBand.id === 'inicial' &&
        r.indicators.every((i) => i.mean === 1),
    },
    {
      id: 'sr-max',
      label: 'Pontuação Máxima Real (5,00)',
      mode: 'max',
      desc: 'Testa teto exato de 5,00 e escala visual 100,0 nos 5 indicadores.',
      check: (r) =>
        r.overallMean === 5 &&
        r.overallVisualScale === 100 &&
        r.overallBand.id === 'consolidado' &&
        r.indicators.every((i) => i.mean === 5),
    },
    {
      id: 'sr-mid',
      label: 'Pontuação Intermediária Neutra (3,00)',
      mode: 'mid',
      desc: 'Todas as respostas em 3 (Às vezes); verifica neutralidade exata na transformação 6 - 3 = 3.',
      check: (r) =>
        r.overallMean === 3 &&
        r.overallVisualScale === 50 &&
        r.overallBand.id === 'desenvolvimento',
    },
    {
      id: 'sr-disc',
      label: 'Perfil Discrepante (Alta Persistência / Baixo Controle de Impulsos)',
      mode: 'discrepant',
      desc: 'Verifica identificação correta de força (Persistência) vs. atenção (Impulsos e Distrações).',
      check: (r) =>
        r.strongestIndicatorIds.includes('persistencia-disciplina') &&
        r.attentionIndicatorIds.includes('controle-impulsos') &&
        r.attentionIndicatorIds.includes('controle-distracoes'),
    },
  ];

  return cases.map((c) => {
    const responses = buildSelfRegResponses(c.mode);
    const result = calculateSelfRegulationResult(responses);
    const passed = c.check(result);
    return {
      id: c.id,
      label: c.label,
      description: c.desc,
      passed,
      details: `Geral=${result.overallMean.toFixed(2)} (${result.overallVisualScale.toFixed(1)} visual) | Itens=${result.itemCount}`,
      metricsSummary: `Força: ${result.primaryResource.title} · Atenção: ${result.primaryAttentionPoint.title}`,
    };
  });
}

export function runLeadershipQASuite(): QAScenarioOutcome[] {
  const cases: {
    id: string;
    label: string;
    mode: 'min' | 'max' | 'mid' | 'discrepant';
    desc: string;
    check: (r: LeadershipResult) => boolean;
  }[] = [
    {
      id: 'ld-min',
      label: 'Pontuação Mínima (Likert 1,00 + Menor SJT)',
      mode: 'min',
      desc: 'Valida cálculo independente de Likert (com reversos) e rubrica mínima dos 12 cenários situacionais.',
      check: (r) =>
        r.dimensions.every((d) => d.likertMean === 1 && d.situationalMean === 1) &&
        r.provisionalCompositeMean === 1,
    },
    {
      id: 'ld-max',
      label: 'Pontuação Máxima (5,00 em A e S)',
      mode: 'max',
      desc: 'Valida teto exato de 5,00 em todas as 4 dimensões, 0 de dispersão e classificação "Competência demonstrada".',
      check: (r) =>
        r.provisionalCompositeMean === 5 &&
        r.provisionalVisualScale === 100 &&
        r.balanceMetrics.spread === 0 &&
        r.competencySummaryGroups.demonstrated.length === 4,
    },
    {
      id: 'ld-mid',
      label: 'Pontuação Intermediária',
      mode: 'mid',
      desc: 'Likert em 3,00 e opções intermediárias nos cenários situacionais; verifica ausência de falso alerta de discrepância.',
      check: (r) =>
        r.dimensions.every((d) => d.likertMean === 3 && d.alignmentDelta < 0.85) &&
        r.competencySummaryGroups.needsEvidence.length === 0,
    },
    {
      id: 'ld-disc',
      label: 'Perfil Discrepante (Likert 5 vs. SJT mínimo em Pessoas)',
      mode: 'discrepant',
      desc: 'Simula superestimação no autorrelato em Gestão de Pessoas frente a decisões situacionais fracas; verifica detecção de "Necessita de maior evidência".',
      check: (r) => {
        const gp = r.dimensions.find((d) => d.id === 'gestao-pessoas');
        const gc = r.dimensions.find((d) => d.id === 'gestao-cognitiva');
        return Boolean(
          gp &&
            gc &&
            gp.alignmentDelta >= 0.85 &&
            gp.classification === 'Necessita de maior evidência' &&
            r.competencySummaryGroups.needsEvidence.includes('Gestão de Pessoas') &&
            gc.likertMean === 1 &&
            gc.situationalMean === 5
        );
      },
    },
  ];

  return cases.map((c) => {
    const responses = buildLeadershipResponses(c.mode);
    const result = calculateLeadershipResult(responses);
    const passed = c.check(result);
    return {
      id: c.id,
      label: c.label,
      description: c.desc,
      passed,
      details: `Composto Geral=${result.provisionalCompositeMean.toFixed(2)} | Equilíbrio: ${result.balanceMetrics.profileLabel} (Δ=${result.balanceMetrics.spread.toFixed(2)})`,
      metricsSummary: `Demonstradas: ${result.competencySummaryGroups.demonstrated.length} · Em desenv.: ${result.competencySummaryGroups.inDevelopment.length} · Maior evidência: ${result.competencySummaryGroups.needsEvidence.length}`,
    };
  });
}
