import React, { useState } from 'react';
import { Printer, ArrowLeft } from 'lucide-react';
import { Participant, SavedAssessment, SelfRegulationResult } from '../../types/assessment';
import { SelfRegulationIndicatorsChart } from '../charts/AssessmentCharts';

interface Props {
  record: SavedAssessment;
  participant: Participant | undefined;
  onBack: () => void;
}

export const SelfRegulationReportView: React.FC<Props> = ({ record, participant, onBack }) => {
  const [viewMode, setViewMode] = useState<'full' | 'summary'>('full');
  const result = record.result as SelfRegulationResult;

  const formattedDate = new Date(record.completedAt).toLocaleString('pt-BR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="space-y-8">
      {/* Report Action Header */}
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
              Relatório Individual — AUTORREGULAÇÃO COMPORTAMENTAL
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Área: Emocional · Participante: {participant?.name ?? 'Não identificado'} ·{' '}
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
            A. Visão Geral — Autorregulação Comportamental
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Média geral dos 20 itens e equilíbrio entre os cinco indicadores de autogestão na área Emocional
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Resultado Geral (20 itens)
            </div>
            <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-slate-100">
              {result.overallMean.toFixed(2).replace('.', ',')}
              <span className="ml-1 text-xs font-normal text-slate-500">/ 5,00</span>
            </div>
            <div className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
              {result.overallBand.shortLabel} · {result.overallVisualScale.toFixed(1).replace('.', ',')} visual
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500 dark:text-slate-400">Escopo Complementar</div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Área Emocional
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Par complementar a DERS e Inteligência Emocional
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              Principal Recurso Identificado
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {result.primaryResource.title}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {result.primaryResource.score.toFixed(2).replace('.', ',')} / 5,00
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-amber-700 dark:text-amber-400 font-medium">
              Principal Ponto de Atenção
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {result.primaryAttentionPoint.title}
            </div>
            <div className="mt-1 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
              Média {result.primaryAttentionPoint.score.toFixed(2).replace('.', ',')} / 5,00
            </div>
          </div>
        </div>

        <SelfRegulationIndicatorsChart result={result} />
      </section>

      {/* B. CINCO INDICADORES */}
      {viewMode === 'full' && (
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              B. Análise dos Cinco Indicadores Comportamentais
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detalhamento individual com significado, manifestação cotidiana, impacto na execução e orientação prática
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {result.indicators.map((ind) => {
              const isStrength = result.strongestIndicatorIds.includes(ind.id);
              const isAttention = result.attentionIndicatorIds.includes(ind.id) && !isStrength;

              return (
                <div key={ind.id} className="p-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {ind.name}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        · {ind.band.shortLabel}
                        {isStrength ? ' · Principal força' : ''}
                        {isAttention ? ' · Prioridade de atenção' : ''}
                      </span>
                    </div>
                    <div className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {ind.mean.toFixed(2).replace('.', ',')} / 5,00
                      <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                        ({ind.visualScale.toFixed(1).replace('.', ',')} visual)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Significado do indicador
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {ind.meaning}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Como aparece no cotidiano
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {ind.dailyExpression}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Impacto possível na execução
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {ind.executionImpact}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                        Orientação prática de desenvolvimento
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        {ind.practicalGuidance}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* C. SÍNTESE EXECUTIVA */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            C. Síntese Executiva
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Principal força
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {result.executiveSynthesis.mainStrength}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Principal dificuldade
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

      {/* D. PLANO DE DESENVOLVIMENTO */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            D. Plano de Desenvolvimento (Três Ações Práticas)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Recomendações objetivas, não clínicas e aplicáveis imediatamente à rotina profissional
          </p>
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
