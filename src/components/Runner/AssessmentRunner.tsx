import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { LEADERSHIP_DIMENSIONS, LEADERSHIP_QUESTIONS, LEADERSHIP_META } from '../../data/leadershipTest';
import {
  MAAS_ATTENTIONAL_META,
  MAAS_ATTENTIONAL_QUESTIONS,
} from '../../data/maasAttentionalTest';
import {
  LIKERT_5_OPTIONS,
  SELF_REGULATION_META,
  SELF_REGULATION_QUESTIONS,
} from '../../data/selfRegulationTest';
import { clearDraft, getDraft, saveDraft } from '../../services/storage';
import {
  AssessmentQuestion,
  Participant,
  ResponseMap,
  ResponseValue,
  TestId,
} from '../../types/assessment';

interface Props {
  testId: TestId;
  participant: Participant;
  onCancel: () => void;
  onComplete: (responses: ResponseMap) => void;
}

interface SectionGroup {
  id: string;
  title: string;
  subtitle: string;
  questions: AssessmentQuestion[];
}

export const AssessmentRunner: React.FC<Props> = ({
  testId,
  participant,
  onCancel,
  onComplete,
}) => {
  const sections: SectionGroup[] = useMemo(() => {
    if (testId === 'maas-atencional') {
      return [
        {
          id: 'consciencia-atencional',
          title: 'Consciência Atencional COMET (Base Conceitual MAAS)',
          subtitle:
            'Indique com que frequência cada situação acontece no seu dia a dia (1 = Nunca a 5 = Quase sempre).',
          questions: MAAS_ATTENTIONAL_QUESTIONS,
        },
      ];
    }

    if (testId === 'autorregulacao') {
      return [
        {
          id: 'autorregulacao-comportamental',
          title: 'Autorregulação Comportamental — Cinco Indicadores',
          subtitle:
            'Avalie a frequência real dos seus comportamentos diante de impulsos, pressões, metas e distrações (1 = Nunca a 5 = Quase sempre).',
          questions: SELF_REGULATION_QUESTIONS,
        },
      ];
    }

    return LEADERSHIP_DIMENSIONS.map((dim) => ({
      id: dim.id,
      title: `Dimensão — ${dim.name}`,
      subtitle: `${dim.theoreticalBasis} Contém 9 itens de frequência cotidiana (escala 1–5) e 3 cenários situacionais empresariais.`,
      questions: LEADERSHIP_QUESTIONS.filter((q) => q.dimensionId === dim.id),
    }));
  }, [testId]);

  const allQuestions = useMemo(() => sections.flatMap((s) => s.questions), [sections]);
  const meta =
    testId === 'maas-atencional'
      ? MAAS_ATTENTIONAL_META
      : testId === 'autorregulacao'
      ? SELF_REGULATION_META
      : LEADERSHIP_META;

  const [responses, setResponses] = useState<ResponseMap>(() => {
    const draft = getDraft(participant.id, testId);
    return draft?.responses ?? {};
  });

  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const draft = getDraft(participant.id, testId);
    if (draft && draft.currentStepIndex >= 0 && draft.currentStepIndex < sections.length) {
      return draft.currentStepIndex;
    }
    return 0;
  });

  const [validationError, setValidationError] = useState<string>('');

  useEffect(() => {
    saveDraft({
      participantId: participant.id,
      testId,
      responses,
      currentStepIndex: sectionIdx,
      updatedAt: new Date().toISOString(),
    });
  }, [participant.id, testId, responses, sectionIdx]);

  const currentSection = sections[sectionIdx];
  const answeredTotal = allQuestions.filter((q) => responses[q.id] !== undefined).length;
  const progressPercent = Math.round((answeredTotal / allQuestions.length) * 100);

  const handleAnswer = (questionId: string, value: ResponseValue) => {
    setValidationError('');
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const currentSectionMissing = currentSection.questions.filter(
    (q) => responses[q.id] === undefined
  );

  const handleNextSection = () => {
    if (currentSectionMissing.length > 0) {
      setValidationError(
        `Responda às ${currentSectionMissing.length} questão(ões) pendente(s) desta etapa antes de avançar (primeira pendente: ${currentSectionMissing[0].code}).`
      );
      return;
    }
    setValidationError('');
    setSectionIdx((prev) => Math.min(sections.length - 1, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinish = () => {
    const missingIdx = sections.findIndex((sec) =>
      sec.questions.some((q) => responses[q.id] === undefined)
    );
    if (missingIdx !== -1) {
      const missingQ = sections[missingIdx].questions.find((q) => responses[q.id] === undefined);
      setSectionIdx(missingIdx);
      setValidationError(
        `Existem questões sem resposta na etapa "${sections[missingIdx].title}" (ex.: ${missingQ?.code}). Complete todas as respostas para gerar o relatório.`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    clearDraft(participant.id, testId);
    onComplete(responses);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Catálogo
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {meta.officialName}
              </h1>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Área: {meta.areaLabel} · Participante: {participant.name} ({participant.role})
              </div>
            </div>
          </div>

          <div className="font-mono-tabular text-xs font-medium text-slate-700 dark:text-slate-300">
            {answeredTotal} de {allQuestions.length} respondidas ({progressPercent}%)
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            style={{ width: `${progressPercent}%` }}
            className="h-full bg-blue-700 transition-all duration-200 dark:bg-blue-500"
          />
        </div>

        {sections.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {sections.map((sec, idx) => {
              const secAnswered = sec.questions.filter((q) => responses[q.id] !== undefined).length;
              const isComplete = secAnswered === sec.questions.length;
              const isCurrent = idx === sectionIdx;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setValidationError('');
                    setSectionIdx(idx);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : isComplete
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  Etapa {idx + 1} ({secAnswered}/{sec.questions.length})
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          {currentSection.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {currentSection.subtitle}
        </p>

        {validationError && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {currentSection.questions.map((q, idx) => {
          const currentVal = responses[q.id];
          const globalIndex = allQuestions.findIndex((item) => item.id === q.id) + 1;

          return (
            <div
              key={q.id}
              className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                    Questão {String(globalIndex).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {q.kind === 'likert'
                      ? q.contextLabel ?? 'Autoavaliação Likert (1–5)'
                      : 'Cenário Situacional Empresarial'}
                  </span>
                </div>
                {currentVal !== undefined && (
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Respondida
                  </span>
                )}
              </div>

              {q.kind === 'likert' ? (
                <>
                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                    {LIKERT_5_OPTIONS.map((opt) => {
                      const selected = currentVal === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleAnswer(q.id, opt.value)}
                          className={`flex flex-col items-start sm:items-center justify-center rounded-lg border px-3 py-2.5 text-left sm:text-center transition-colors ${
                            selected
                              ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                              : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <span className="font-mono-tabular text-xs font-bold">
                            {opt.value}
                          </span>
                          <span className="mt-0.5 text-xs font-medium">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="rounded bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      Situação {idx + 1}:{' '}
                    </span>
                    {q.scenario}
                  </div>
                  <p className="text-base font-medium text-slate-900 dark:text-slate-100">
                    {q.prompt}
                  </p>
                  <div className="space-y-2.5">
                    {q.options.map((opt) => {
                      const selected = currentVal === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswer(q.id, opt.id)}
                          className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                            selected
                              ? 'border-blue-700 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-100'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono-tabular text-xs font-bold ${
                              selected
                                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-500'
                                : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400'
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span className="text-sm leading-relaxed">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          disabled={sectionIdx === 0}
          onClick={() => {
            setValidationError('');
            setSectionIdx((prev) => Math.max(0, prev - 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Etapa Anterior
        </button>

        {sectionIdx < sections.length - 1 ? (
          <button
            type="button"
            onClick={handleNextSection}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap shrink-0"
          >
            Próxima Etapa
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
          >
            <CheckCircle2 className="h-4 w-4" />
            Finalizar e Gerar Relatório
          </button>
        )}
      </div>
    </div>
  );
};
