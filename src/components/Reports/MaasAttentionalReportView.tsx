import React, { useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { MaasAttentionalResult, Participant, SavedAssessment } from '../../types/assessment';
import { MaasFacetsChart } from '../charts/AssessmentCharts';

interface Props {
  record: SavedAssessment;
  participant: Participant | undefined;
  onBack: () => void;
}

export const MaasAttentionalReportView: React.FC<Props> = ({
  record,
  participant,
  onBack,
}) => {
  const [viewMode, setViewMode] = useState<'full' | 'summary'>('full');
  const result = record.result as MaasAttentionalResult;

  const formattedDate = new Date(record.completedAt).toLocaleString('pt-BR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const strongest = result.facets.filter((f) => result.strongestFacetIds.includes(f.id));
  const attention = result.facets.filter((f) => result.attentionFacetIds.includes(f.id));

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Relatório Individual — CONSCIÊNCIA ATENCIONAL (Base MAAS)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Área: Mentalidade · Participante: {participant?.name ?? 'Não identificado'} ·{' '}
              {participant?.role ?? 'Cargo não informado'} · Concluído em {formattedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('summary')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'summary'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Resumo do Relatório
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'full'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Relatório Completo
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimir / PDF
          </button>
        </div>
      </div>

      {/* A. VISÃO GERAL */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            A. Visão Geral — Consciência Atencional COMET (Base Conceitual MAAS)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Resultado geral da subescala autoral fundamentada na Mindful Attention Awareness Scale (MAAS — Brown &amp; Ryan, 2003)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Índice Geral COMET (Base MAAS)
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100">
              {result.mean.toFixed(2).replace('.', ',')}
              <span className="ml-1 text-xs font-normal text-slate-500">/ 5,00</span>
            </div>
            <div className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
              {result.band.shortLabel} · {result.visualScale.toFixed(1).replace('.', ',')} visual
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">Instrumento Aplicado</div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Consciência Atencional COMET
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              15 itens · Escala Likert 1–5 · Categoria C
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Foco de Maior Presença
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {strongest.map((f) => f.name).join(' e ')}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {strongest[0]?.mean.toFixed(2).replace('.', ',')} / 5,00
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Foco com Maior Atenção
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {attention.map((f) => f.name).join(' e ')}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {attention[0]?.mean.toFixed(2).replace('.', ',')} / 5,00
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 space-y-1">
          <div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Especificação de origem e nomenclatura MAAS:{' '}
            </span>
            esta avaliação utiliza a subescala autoral <span className="font-semibold">Consciência Atencional COMET</span>, construída a partir do construto da <span className="font-semibold">Mindful Attention Awareness Scale (MAAS)</span> de Kirk Warren Brown e Richard M. Ryan (2003).
          </div>
          <div className="text-slate-600 dark:text-slate-400">
            Por restrição de licenciamento comercial da MAAS original, os itens protegidos não são reproduzidos, não se afirma equivalência psicométrica com a escala original de 6 pontos e suas normas não são misturadas com esta pontuação.
          </div>
        </div>

        <MaasFacetsChart result={result} />
      </section>

      {viewMode === 'full' && (
        <>
          {/* B. LEITURA ATENCIONAL */}
          <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                B. Leitura de Presença e Piloto Automático
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Como a atenção se sustenta no momento presente e o quanto comportamentos automáticos interferem na rotina
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Como mantém a atenção nas atividades
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {result.attentionMaintenanceText}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Como lida com distrações e dispersão
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {result.distractionHandlingText}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Percepção das próprias ações e sinais internos
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {result.actionAwarenessText}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Interferência de comportamentos automáticos
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {result.automaticBehaviorImpactText}
                </p>
              </div>
            </div>
          </section>

          {/* C. ANÁLISE DOS 7 FOCOS */}
          <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                C. Detalhamento dos Sete Focos Investigados
              </h2>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {result.facets.map((facet) => (
                <div key={facet.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {facet.name}
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {facet.mean.toFixed(2).replace('.', ',')} / 5,00 · {facet.band.shortLabel}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {facet.interpretation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* D. SÍNTESE EXECUTIVA */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            D. Síntese Executiva
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Principal força atencional
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.mainStrength}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Principal ponto de atenção
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.mainDifficulty}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Risco de funcionamento
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.functioningRisk}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Prioridade de desenvolvimento
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.developmentPriority}
            </p>
          </div>
        </div>
      </section>

      {/* E. PLANO DE DESENVOLVIMENTO */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            E. Plano de Desenvolvimento (Três Ações Práticas)
          </h2>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {result.developmentPlan.map((step, index) => (
            <div key={step.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  0{index + 1}. {step.title}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Foco: {step.targetArea} · {step.weeklyCadence}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {step.action}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        {result.provisionalNotice}
      </footer>
    </div>
  );
};
