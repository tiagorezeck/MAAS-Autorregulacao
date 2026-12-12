import React, { useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { LeadershipResult, Participant, SavedAssessment } from '../../types/assessment';
import {
  LeadershipDimensionsCharts,
  LeadershipIndicatorsMatrix,
} from '../charts/AssessmentCharts';

interface Props {
  record: SavedAssessment;
  participant: Participant | undefined;
  onBack: () => void;
}

export const LeadershipReportView: React.FC<Props> = ({ record, participant, onBack }) => {
  const [viewMode, setViewMode] = useState<'full' | 'summary'>('full');
  const result = record.result as LeadershipResult;

  const formattedDate = new Date(record.completedAt).toLocaleString('pt-BR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const predominantDim = result.dimensions.find((d) => d.id === result.predominantDimensionId);
  const priorityDim = result.dimensions.find((d) => d.id === result.priorityDimensionId);

  const sectionLetters = ['B', 'C', 'D', 'E'] as const;

  return (
    <div className="space-y-8">
      {/* Header Controls */}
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
              Relatório Executivo — COMPETÊNCIAS DE LIDERANÇA
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Participante: {participant?.name ?? 'Não identificado'} ·{' '}
              {participant?.role ?? 'Cargo não informado'} ·{' '}
              {participant?.hasDirectReports ? 'Com liderados diretos' : 'Atuação por influência / sem subordinados diretos'} ·{' '}
              {formattedDate}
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
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            A. Visão Geral
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Resultado composto provisório (ponderação igual 25% por dimensão), principais destaques e equilíbrio do perfil
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Composição Geral (Provisória)
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100">
              {result.provisionalCompositeMean.toFixed(2).replace('.', ',')}
              <span className="ml-1 text-xs font-normal text-slate-500">/ 5,00</span>
            </div>
            <div className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
              {result.provisionalBand.shortLabel} · {result.provisionalVisualScale.toFixed(1).replace('.', ',')} visual
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Principal Força
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {predominantDim?.name}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {predominantDim?.compositeMean.toFixed(2).replace('.', ',')} · {predominantDim?.classification}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Principal Oportunidade
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {priorityDim?.name}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {priorityDim?.compositeMean.toFixed(2).replace('.', ',')} · {priorityDim?.classification}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Equilíbrio entre Dimensões
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {result.balanceMetrics.profileLabel}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Amplitude {result.balanceMetrics.spread.toFixed(2).replace('.', ',')} · DP{' '}
              {result.balanceMetrics.standardDeviation.toFixed(2).replace('.', ',')}
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {result.balanceMetrics.explanation}
        </p>

        <LeadershipDimensionsCharts result={result} />

        {viewMode === 'full' && <LeadershipIndicatorsMatrix result={result} />}
      </section>

      {/* B, C, D, E — AS QUATRO DIMENSÕES */}
      {viewMode === 'full' && (
        <section className="space-y-5">
          {result.dimensions.map((dim, idx) => {
            const letter = sectionLetters[idx];
            return (
              <div
                key={dim.id}
                className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {letter}. {dim.name}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Classificação operacional: {dim.classification} · Alinhamento A vs. S: Δ{' '}
                      {dim.alignmentDelta.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                  <div className="font-mono-tabular text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      Composto {dim.compositeMean.toFixed(2).replace('.', ',')} / 5,00
                    </span>
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      (Likert {dim.likertMean.toFixed(2).replace('.', ',')} · Situacional{' '}
                      {dim.situationalMean.toFixed(2).replace('.', ',')})
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Leitura comportamental e prática
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {dim.narrativeSummary}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Coerência entre autopercepção e decisão situacional
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {dim.practicalEvidenceNote}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 dark:border-slate-800 md:grid-cols-3">
                  {dim.indicators.map((ind) => (
                    <div key={ind.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {ind.name}
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-slate-700 dark:text-slate-300">
                          {ind.compositeMean.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {ind.classification}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {ind.interpretation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* F. SÍNTESE EXECUTIVA */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            F. Síntese Executiva e Distinção de Evidências
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Competência mais desenvolvida
            </div>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {result.executiveSynthesis.mostDevelopedCompetency}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Competência que mais precisa de atenção
            </div>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
              {result.executiveSynthesis.mostAttentionCompetency}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Principal risco para a liderança
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.mainLeadershipRisk}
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

        {/* Clear differentiation required by prompt */}
        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 dark:border-slate-800 md:grid-cols-3">
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Competências demonstradas
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {result.competencySummaryGroups.demonstrated.length > 0
                ? result.competencySummaryGroups.demonstrated.join(', ')
                : 'Nenhuma dimensão atingiu simultaneamente média ≥ 3,75 e alto alinhamento nesta aplicação.'}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Competências em desenvolvimento
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {result.competencySummaryGroups.inDevelopment.length > 0
                ? result.competencySummaryGroups.inDevelopment.join(', ')
                : 'Nenhuma dimensão classificada exclusivamente em desenvolvimento nesta aplicação.'}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Aspectos que precisam de maior evidência
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {result.competencySummaryGroups.needsEvidence.length > 0
                ? result.competencySummaryGroups.needsEvidence.join(', ')
                : 'Houve boa coerência entre autopercepção e escolhas situacionais nas quatro dimensões.'}
            </p>
          </div>
        </div>
      </section>

      {/* G. PLANO DE DESENVOLVIMENTO */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            G. Plano de Desenvolvimento das Quatro Competências
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ações práticas direcionadas aos indicadores internos de menor pontuação em cada dimensão
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {result.developmentPlan.map((item, idx) => (
            <div key={item.dimensionName} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  0{idx + 1}. {item.dimensionName}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {item.status} · {item.practiceContext}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.action}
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
