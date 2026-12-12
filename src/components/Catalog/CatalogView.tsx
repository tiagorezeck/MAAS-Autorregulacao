import React, { useState } from 'react';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { LEADERSHIP_META } from '../../data/leadershipTest';
import { MAAS_ATTENTIONAL_META } from '../../data/maasAttentionalTest';
import { SELF_REGULATION_META } from '../../data/selfRegulationTest';
import { getDraft } from '../../services/storage';
import { AssessmentAreaId, CatalogTestMeta, Participant, TestId } from '../../types/assessment';

interface Props {
  activeParticipant: Participant | null;
  onSelectTest: (testId: TestId) => void;
  onGoToParticipants: () => void;
  onOpenMethodology: () => void;
}

const AREA_TABS: { id: 'all' | AssessmentAreaId; label: string }[] = [
  { id: 'all', label: 'Todas (3)' },
  { id: 'mentalidade', label: 'Mentalidade' },
  { id: 'emocional', label: 'Emocional' },
  { id: 'comportamento', label: 'Comportamento' },
  { id: 'temperamento', label: 'Temperamento' },
  { id: 'origem', label: 'Origem' },
];

const CATALOG_TESTS: CatalogTestMeta[] = [
  MAAS_ATTENTIONAL_META,
  SELF_REGULATION_META,
  LEADERSHIP_META,
];

export const CatalogView: React.FC<Props> = ({
  activeParticipant,
  onSelectTest,
  onGoToParticipants,
  onOpenMethodology,
}) => {
  const [areaFilter, setAreaFilter] = useState<'all' | AssessmentAreaId>('all');

  const filteredTests =
    areaFilter === 'all'
      ? CATALOG_TESTS
      : CATALOG_TESTS.filter((t) => t.areaId === areaFilter);

  return (
    <div className="space-y-8">
      {/* Header & 5-Area Filter */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="max-w-xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Instrumentos do Assessment COMET
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Módulos independentes organizados pelas 5 áreas do assessment (Comportamento, Origem, Mentalidade, Emocional e Temperamento).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {AREA_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAreaFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                areaFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Participant Context Reminder */}
      {!activeParticipant && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-amber-300/70 bg-amber-50/70 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
          <div className="space-y-0.5">
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Nenhum participante selecionado no momento
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Cadastre ou selecione um participante real para vincular as respostas e salvar o relatório individual no histórico.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToParticipants}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap shrink-0"
          >
            Selecionar Participante
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Tests Grid or Empty Area State */}
      {filteredTests.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900 space-y-2">
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Nenhum dos novos módulos foi atribuído à área "{AREA_TABS.find((t) => t.id === areaFilter)?.label}"
          </div>
          <p className="mx-auto max-w-md text-xs text-slate-500 dark:text-slate-400">
            Os módulos implementados nesta entrega estão distribuídos em Mentalidade (Consciência Atencional — Base MAAS), Emocional (Autorregulação Comportamental) e Comportamento (Competências de Liderança).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredTests.map((test) => {
            const draft = activeParticipant ? getDraft(activeParticipant.id, test.id) : null;
            const answeredCount = draft ? Object.keys(draft.responses).length : 0;

            return (
              <article
                key={test.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      Área: {test.areaLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{test.questionCount} questões</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">~{test.estimatedMinutes} min</span>
                    <span aria-hidden="true">·</span>
                    <span>Cat. {test.licenseCategory}</span>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {test.officialName}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                      "{test.presentationPhrase}"
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {test.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-3.5 dark:border-slate-800 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Estrutura avaliada
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                      {test.dimensionsSummary.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {test.scopeDisclaimer}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={onOpenMethodology}
                    className="text-xs font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                  >
                    Metodologia
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTest(test.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    {answeredCount > 0 ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Continuar ({answeredCount}/{test.questionCount})
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        {activeParticipant ? 'Iniciar' : 'Selecionar e Iniciar'}
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
