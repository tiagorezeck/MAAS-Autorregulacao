import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Play } from 'lucide-react';
import { METHODOLOGY_DOCS } from '../../data/methodologyDocs';
import {
  runLeadershipQASuite,
  runMaasQASuite,
  runSelfRegulationQASuite,
} from '../../engine/psychometricQA';
import { TestId } from '../../types/assessment';

export const MethodologyAndQAView: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<TestId>('maas-atencional');
  const [qaExecuted, setQaExecuted] = useState(false);

  const doc = METHODOLOGY_DOCS[selectedDoc];

  const qaResults = useMemo(() => {
    if (!qaExecuted) return null;
    return {
      maas: runMaasQASuite(),
      autorregulacao: runSelfRegulationQASuite(),
      lideranca: runLeadershipQASuite(),
    };
  }, [qaExecuted]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Documentação Metodológica e Auditoria Psicométrica
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Fundamentação teórica, fórmulas, classificação de direitos (A/B/C), limitações e validação algorítmica dos três módulos independentes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setSelectedDoc('maas-atencional')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedDoc === 'maas-atencional'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            MAAS Atencional (15 itens)
          </button>
          <button
            type="button"
            onClick={() => setSelectedDoc('autorregulacao')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedDoc === 'autorregulacao'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Autorregulação (20 itens)
          </button>
          <button
            type="button"
            onClick={() => setSelectedDoc('competencias-lideranca')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedDoc === 'competencias-lideranca'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Liderança (48 itens)
          </button>
        </div>
      </div>

      {/* Classification & Instrument Overview */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {doc.instrumentName}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{doc.objective}</p>
          </div>
          <div className="font-mono-tabular text-xs font-semibold text-blue-700 dark:text-blue-400">
            Total: {doc.totalQuestions} questões · Categoria {doc.classification[0].category}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Classificação Metodológica e Direitos (A / B / C)
            </h3>
            <div className="space-y-3">
              {doc.classification.map((item, idx) => (
                <div key={idx} className="rounded border border-slate-200 p-3.5 dark:border-slate-800">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Situação das Licenças e Fontes
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {doc.licensingStatus.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
              Fonte das questões: {doc.questionSource}
            </div>
          </div>
        </div>
      </section>

      {/* Theoretical Foundation & References */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Fundamentação Teórica
          </h3>
          <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {doc.theoreticalFoundation.map((t, i) => (
              <li key={i}>• {t}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Referências Bibliográficas
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {doc.bibliographicReferences.map((ref, i) => (
              <div key={i} className="py-2.5 first:pt-0 last:pb-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {ref.authorYear}
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300">{ref.title}</div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Uso na COMET: {ref.applicationInComet}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dimensions, Scoring & Formulas */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Dimensões Avaliadas, Regras de Pontuação e Fórmulas
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {doc.dimensionsEvaluated.map((dim) => (
            <div key={dim.name} className="rounded border border-slate-200 p-4 dark:border-slate-800 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {dim.name}
                </span>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                  {dim.questionCount} itens
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{dim.responseFormat}</div>
              <div className="text-xs text-slate-700 dark:text-slate-300">
                Indicadores: {dim.indicators.join(' · ')}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Regras de Pontuação
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {doc.scoringRules.map((rule, idx) => (
                <li key={idx}>• {rule}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Fórmulas do Algoritmo
            </h4>
            <div className="space-y-2.5">
              {doc.formulas.map((f) => (
                <div key={f.label} className="rounded bg-slate-50 p-3 dark:bg-slate-800/60">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {f.label}
                  </div>
                  <div className="mt-0.5 font-mono-tabular text-xs text-blue-700 dark:text-blue-400">
                    {f.expression}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{f.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interpretation, Limitations, Future Validation */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Critérios de Interpretação
          </h3>
          <div className="space-y-3">
            {doc.interpretationCriteria.map((c) => (
              <div key={c.band}>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {c.band}
                </div>
                <div className="font-mono-tabular text-xs text-blue-700 dark:text-blue-400">
                  {c.range}
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{c.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Limitações Metodológicas
          </h3>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {doc.methodologicalLimitations.map((lim, i) => (
              <li key={i}>• {lim}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Necessidades Futuras de Validação
          </h3>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {doc.futureValidationNeeds.map((need, i) => (
              <li key={i}>• {need}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Isolated QA Simulation Suite */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Verificação Algorítmica Isolada (Mínimo, Máximo, Intermediário e Discrepante)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Executa os três motores independentes em memória sem gravar resultados fictícios no histórico dos participantes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setQaExecuted(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" />
            Executar Testes de Cálculo
          </button>
        </div>

        {!qaResults ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Clique em "Executar Testes de Cálculo" para validar as 12 combinações de controle de qualidade (4 cenários para cada um dos 3 módulos).
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              { title: 'MAAS Atencional (15 questões)', items: qaResults.maas },
              { title: 'Autorregulação (20 questões)', items: qaResults.autorregulacao },
              { title: 'Liderança (48 questões)', items: qaResults.lideranca },
            ].map((group) => (
              <div key={group.title} className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {group.title}
                </h3>
                <div className="space-y-2.5">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded border border-slate-200 p-3 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium ${
                            item.passed
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {item.passed ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <AlertCircle className="h-3.5 w-3.5" />
                          )}
                          {item.passed ? 'Aprovado' : 'Falhou'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{item.description}</p>
                      <div className="font-mono-tabular text-[11px] text-slate-700 dark:text-slate-300">
                        {item.details}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.metricsSummary}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
