import React, { useState } from 'react';
import { FileText, Trash2, Download } from 'lucide-react';
import {
  LeadershipResult,
  MaasAttentionalResult,
  Participant,
  SavedAssessment,
  SelfRegulationResult,
  TestId,
} from '../../types/assessment';

interface Props {
  assessments: SavedAssessment[];
  participants: Participant[];
  onOpenReport: (recordId: string) => void;
  onDeleteReport: (recordId: string) => void;
  onGoToCatalog: () => void;
}

export const ReportsHistoryView: React.FC<Props> = ({
  assessments,
  participants,
  onOpenReport,
  onDeleteReport,
  onGoToCatalog,
}) => {
  const [testFilter, setTestFilter] = useState<'all' | TestId>('all');
  const [participantFilter, setParticipantFilter] = useState<string>('all');

  const filtered = assessments.filter((a) => {
    if (testFilter !== 'all' && a.testId !== testFilter) return false;
    if (participantFilter !== 'all' && a.participantId !== participantFilter) return false;
    return true;
  });

  const handleExportJson = (record: SavedAssessment) => {
    const participant = participants.find((p) => p.id === record.participantId);
    const payload = {
      platform: 'Assessment COMET',
      participant,
      record,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comet_${record.testId}_${record.id.slice(0, 8)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Histórico de Relatórios e Resultados
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Consulte avaliações concluídas vinculadas a cada participante e abra os relatórios individuais completos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filtrar por participante"
            value={participantFilter}
            onChange={(e) => setParticipantFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">Todos os participantes</option>
            {participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTestFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                testFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              onClick={() => setTestFilter('maas-atencional')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                testFilter === 'maas-atencional'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              MAAS Atencional
            </button>
            <button
              type="button"
              onClick={() => setTestFilter('autorregulacao')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                testFilter === 'autorregulacao'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Autorregulação
            </button>
            <button
              type="button"
              onClick={() => setTestFilter('competencias-lideranca')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                testFilter === 'competencias-lideranca'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Liderança
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <FileText className="mx-auto h-8 w-8 text-slate-400" />
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Nenhum relatório registrado
          </div>
          <p className="mx-auto max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Não há resultados fictícios pré-preenchidos. Conclua uma avaliação no catálogo para gerar e armazenar o relatório real do participante.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToCatalog}
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Ir para Catálogo de Testes
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pl-5 pr-4 font-medium">Participante</th>
                <th className="py-3 px-4 font-medium">Instrumento / Área</th>
                <th className="py-3 px-4 font-medium">Data</th>
                <th className="py-3 px-4 text-right font-medium">Resultado Geral</th>
                <th className="py-3 px-4 font-medium">Destaque Principal</th>
                <th className="py-3 pl-4 pr-5 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((record) => {
                const participant = participants.find((p) => p.id === record.participantId);
                const dateStr = new Date(record.completedAt).toLocaleString('pt-BR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                });

                let testName = '';
                let areaName = '';
                let headlineScore = 0;
                let highlight = '';

                if (record.testId === 'maas-atencional') {
                  const r = record.result as MaasAttentionalResult;
                  testName = 'CONSCIÊNCIA ATENCIONAL (Base MAAS)';
                  areaName = 'Mentalidade';
                  headlineScore = r.mean;
                  highlight = r.executiveSynthesis.mainStrength;
                } else if (record.testId === 'autorregulacao') {
                  const r = record.result as SelfRegulationResult;
                  testName = 'AUTORREGULAÇÃO COMPORTAMENTAL';
                  areaName = 'Emocional';
                  headlineScore = r.overallMean;
                  highlight = r.primaryResource.title;
                } else {
                  const r = record.result as LeadershipResult;
                  testName = 'COMPETÊNCIAS DE LIDERANÇA';
                  areaName = 'Comportamento';
                  headlineScore = r.provisionalCompositeMean;
                  highlight = r.executiveSynthesis.mostDevelopedCompetency;
                }

                return (
                  <tr
                    key={record.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3.5 pl-5 pr-4">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {participant?.name ?? 'Participante removido'}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {participant?.role ?? '—'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {testName}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Área: {areaName}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                      {dateStr}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {headlineScore.toFixed(2).replace('.', ',')} / 5,00
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400 max-w-xs truncate">
                      {highlight}
                    </td>
                    <td className="py-3.5 pl-4 pr-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenReport(record.id)}
                          className="rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                        >
                          Abrir Relatório
                        </button>
                        <button
                          type="button"
                          onClick={() => handleExportJson(record)}
                          title="Exportar JSON"
                          aria-label="Exportar relatório em JSON"
                          className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReport(record.id)}
                          title="Excluir registro"
                          aria-label="Excluir registro"
                          className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:border-rose-300 hover:text-rose-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-rose-800 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
