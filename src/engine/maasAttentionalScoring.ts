import { MAAS_ATTENTIONAL_QUESTIONS, MAAS_FACETS } from '../data/maasAttentionalTest';
import { getProvisionalBand, toVisualScale0to100 } from './selfRegulationScoring';
import {
  MaasAttentionalResult,
  MaasFacetResult,
  OperationalBand,
  ResponseMap,
} from '../types/assessment';

function getAttentionalNarratives(mean: number) {
  if (mean >= 4.2) {
    return {
      attentionMaintenanceText:
        'Você relata elevada capacidade de permanecer atento ao que executa no presente, acompanhando etapas operacionais com clareza mesmo em rotinas conhecidas.',
      distractionHandlingText:
        'Oscilações externas ou pensamentos paralelos raramente capturam sua atenção sem que você perceba rapidamente o desvio e retorne ao foco principal.',
      actionAwarenessText:
        'Há forte percepção em tempo real de estados internos, cansaço, postura de comunicação e pequenos deslizes antes que se transformem em falhas maiores.',
      automaticBehaviorImpactText:
        'A interferência de comportamentos automáticos tende a ser baixa; você costuma agir com intencionalidade em vez de apenas reagir no piloto automático.',
    };
  }
  if (mean >= 3.25) {
    return {
      attentionMaintenanceText:
        'Você sustenta boa presença nas atividades principais, embora tarefas altamente repetitivas ou períodos de acúmulo de demandas possam reduzir pontualmente a nitidez da atenção.',
      distractionHandlingText:
        'Na maior parte do tempo reconhece quando a mente se afasta da tarefa, conseguindo redirecionar o foco, ainda que interrupções frequentes exijam esforço extra.',
      actionAwarenessText:
        'Costuma perceber reações físicas, tom de voz e desvios operacionais de maneira funcional, principalmente em interações planejadas.',
      automaticBehaviorImpactText:
        'Automatismos aparecem de forma pontual em momentos de pressa ou fadiga, podendo gerar pequenas checagens habituais sem impacto severo na rotina.',
    };
  }
  if (mean >= 2.25) {
    return {
      attentionMaintenanceText:
        'Sua atenção oscila conforme o nível de estímulo e pressão do dia: em atividades críticas há engajamento, mas rotinas extensas favorecem momentos de dispersão.',
      distractionHandlingText:
        'Pensamentos sobre pendências futuras ou paralelas tendem a competir com a tarefa atual, exigindo releitura de informações ou pausas para recuperar o fio condutor.',
      actionAwarenessText:
        'A percepção de sinais internos de tensão ou de pequenos erros frequentemente ocorre após o término da interação ou da entrega, e não durante a execução.',
      automaticBehaviorImpactText:
        'Comportamentos automáticos — como checar mensagens por reflexo ou responder no ritmo da urgência — podem fragmentar blocos produtivos e elevar o desgaste diário.',
    };
  }
  return {
    attentionMaintenanceText:
      'Os registros indicam presença frequente de funcionamento disperso durante a rotina, com dificuldade em sustentar atenção contínua ao que está sendo feito no momento.',
    distractionHandlingText:
      'Estímulos externos e preocupações concorrentes capturam o foco com facilidade, dificultando a conclusão fluida de leituras, conversas e tarefas sequenciais.',
    actionAwarenessText:
      'A percepção dos próprios estados emocionais, tensão ou falhas operacionais tende a ocorrer tardiamente, quando o desgaste ou o retrabalho já se manifestou.',
    automaticBehaviorImpactText:
      'O piloto automático exerce forte influência sobre a rotina, favorecendo trocas não planejadas de tarefa, respostas apressadas e sensação de cansaço ao fim do dia.',
  };
}

const FACET_GUIDANCE: Record<
  string,
  {
    high: string;
    mid: string;
    low: string;
    actionTitle: string;
    actionBody: string;
  }
> = {
  'atencao-atividades': {
    high: 'Mantém acompanhamento nítido das etapas mesmo em rotinas recorrentes.',
    mid: 'Sustenta atenção em atividades novas, oscilando em tarefas muito repetitivas.',
    low: 'Tende a concluir rotinas sem registro claro do passo a passo realizado.',
    actionTitle: 'Checklist verbal de início em tarefas rotineiras',
    actionBody:
      'Antes de iniciar tarefas habituais, nomeie mentalmente o critério de qualidade da entrega para evitar execução mecânica.',
  },
  'momento-presente': {
    high: 'Permanece ancorado no presente e identifica cedo sinais de fadiga ou tensão.',
    mid: 'Alterna momentos de boa presença com antecipações sobre demandas seguintes.',
    low: 'A mente frequentemente antecipa pendências futuras enquanto executa a tarefa atual.',
    actionTitle: 'Pausa de ancoragem entre blocos',
    actionBody:
      'Ao fechar uma demanda e abrir outra, faça 3 respirações lentas e anote em uma linha o que exige sua atenção agora.',
  },
  'comportamentos-automaticos': {
    high: 'Raramente age por reflexo sem intenção clara.',
    mid: 'Apresenta checagens automáticas pontuais quando o dia acelera.',
    low: 'Hábitos automáticos de checagem e pressa conduzem boa parte das transições diárias.',
    actionTitle: 'Interrupção intencional do piloto automático',
    actionBody:
      'Antes de abrir mensagens ou trocar de aba, formule em 3 segundos a pergunta: "O que exatamente preciso verificar agora?"',
  },
  'controle-dispersao': {
    high: 'Percebe desvios atencionais cedo e evita trocas involuntárias de tarefa.',
    mid: 'Nota quando dispersou após alguns minutos, retornando ao foco principal.',
    low: 'Leituras e tarefas contínuas sofrem quebras frequentes por estímulos paralelos.',
    actionTitle: 'Janela única de foco por 35 minutos',
    actionBody:
      'Mantenha apenas um documento ativo por bloco de 35 minutos, registrando ideias paralelas em um bloco de papel sem abandonar a tarefa.',
  },
  'percepcao-erros': {
    high: 'Detecta pequenos desvios operacionais no exato instante em que acontecem.',
    mid: 'Identifica a maioria dos deslizes na revisão final, com raros lapsos em mensagens rápidas.',
    low: 'Pequenos erros de atenção costumam ser notados apenas depois do envio ou por terceiros.',
    actionTitle: 'Revisão breve de 20 segundos pré-envio',
    actionBody:
      'Institua o hábito fixo de reler destinatário, números-chave e pedido central antes de enviar comunicações importantes.',
  },
  'atencao-conversas': {
    high: 'Pratica escuta inteira em reuniões e diálogos sem antecipar respostas.',
    mid: 'Mantém escuta atenta na maior parte do tempo, dispersando quando já prepara o contra-argumento.',
    low: 'Durante conversas, parte da atenção se perde na formulação mental da próxima fala.',
    actionTitle: 'Escuta ativa com síntese prévia',
    actionBody:
      'Em reuniões sensíveis, aguarde a pessoa concluir e resuma em uma frase o ponto dela antes de apresentar sua posição.',
  },
  'consciencia-acoes': {
    high: 'Reconhece com clareza seu estado emocional, tom de voz e intenção antes de agir.',
    mid: 'Tem boa leitura prévia em conversas planejadas, com menor nitidez sob imprevistos.',
    low: 'Costuma notar tensão postural ou mudança de tom apenas após o término da interação.',
    actionTitle: 'Leitura de estado interno antes de interações críticas',
    actionBody:
      'Antes de entrar em conversas desafiadoras, cheque nível de tensão física (ombros/mandíbula) e defina o objetivo prático da conversa.',
  },
};

function getFacetInterpretation(facetId: string, band: OperationalBand): string {
  const spec = FACET_GUIDANCE[facetId];
  if (!spec) return '';
  if (band.id === 'consolidado' || band.id === 'consistente') return spec.high;
  if (band.id === 'desenvolvimento') return spec.mid;
  return spec.low;
}

export function calculateMaasAttentionalResult(responses: ResponseMap): MaasAttentionalResult {
  const scored = MAAS_ATTENTIONAL_QUESTIONS.map((q) => {
    const raw = Number(responses[q.id]);
    if (!raw || raw < 1 || raw > 5) {
      throw new Error(`Resposta ausente ou inválida na questão ${q.code}.`);
    }
    const adjusted = q.reversed ? 6 - raw : raw;
    return { question: q, raw, adjusted };
  });

  const mean = Number(
    (scored.reduce((acc, item) => acc + item.adjusted, 0) / scored.length).toFixed(2)
  );
  const visualScale = toVisualScale0to100(mean);
  const band = getProvisionalBand(mean);
  const narratives = getAttentionalNarratives(mean);

  const facets: MaasFacetResult[] = MAAS_FACETS.map((f) => {
    const items = scored.filter((s) => s.question.indicatorId === f.id);
    const fMean = Number(
      (items.reduce((acc, i) => acc + i.adjusted, 0) / items.length).toFixed(2)
    );
    const fBand = getProvisionalBand(fMean);
    return {
      id: f.id,
      name: f.name,
      mean: fMean,
      visualScale: toVisualScale0to100(fMean),
      band: fBand,
      itemCount: items.length,
      interpretation: getFacetInterpretation(f.id, fBand),
    };
  });

  const maxFacet = Math.max(...facets.map((f) => f.mean));
  const minFacet = Math.min(...facets.map((f) => f.mean));
  const strongestFacets = facets.filter((f) => f.mean === maxFacet);
  const attentionFacets = facets.filter((f) => f.mean === minFacet);

  const sortedAsc = [...facets].sort((a, b) => a.mean - b.mean);
  const planFacets = sortedAsc.slice(0, 3);

  const developmentPlan = planFacets.map((f) => {
    const spec = FACET_GUIDANCE[f.id];
    return {
      title: spec.actionTitle,
      targetArea: f.name,
      action: spec.actionBody,
      weeklyCadence: 'Praticar diariamente durante 14 dias e reavaliar percepção de presença.',
    };
  });

  return {
    testId: 'maas-atencional',
    calculatedAt: new Date().toISOString(),
    mean,
    visualScale,
    band,
    itemCount: scored.length,
    facets,
    strongestFacetIds: strongestFacets.map((f) => f.id),
    attentionFacetIds: attentionFacets.map((f) => f.id),
    ...narratives,
    executiveSynthesis: {
      mainStrength: `${strongestFacets.map((f) => f.name).join(' e ')} (média ${maxFacet.toFixed(2).replace('.', ',')}/5,00) — ${strongestFacets[0].interpretation}`,
      mainDifficulty: `${attentionFacets.map((f) => f.name).join(' e ')} (média ${minFacet.toFixed(2).replace('.', ',')}/5,00) — ${attentionFacets[0].interpretation}`,
      functioningRisk:
        mean < 3.25
          ? 'A operação frequente em piloto automático reduz a percepção em tempo real de gatilhos mentais (como sabotadores ou pressa reativa), fazendo a correção acontecer apenas após o desgaste.'
          : 'Mesmo com boa presença geral, picos de multitarefa podem ativar respostas automáticas em momentos de cansaço.',
      developmentPriority: `Ampliar presença atenta em ${sortedAsc[0].name} e ${sortedAsc[1].name} antes de iniciar blocos de trabalho ou conversas decisivas.`,
    },
    developmentPlan,
    provisionalNotice:
      'Subescala autoral Consciência Atencional COMET (15 itens na escala 1–5), fundamentada no construto da Mindful Attention Awareness Scale (MAAS — Brown & Ryan, 2003). As faixas e a escala visual 0–100 são critérios operacionais provisórios, sem equivalência psicométrica ou mistura com normas da MAAS original de 6 pontos.',
  };
}
