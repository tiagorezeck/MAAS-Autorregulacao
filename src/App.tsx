import { useEffect, useState } from 'react';
import { Moon, Sun, User } from 'lucide-react';
import { CatalogView } from './components/Catalog/CatalogView';
import { MethodologyAndQAView } from './components/Methodology/MethodologyAndQAView';
import { ParticipantsView } from './components/Participants/ParticipantsView';
import { LeadershipReportView } from './components/Reports/LeadershipReportView';
import { MaasAttentionalReportView } from './components/Reports/MaasAttentionalReportView';
import { ReportsHistoryView } from './components/Reports/ReportsHistoryView';
import { SelfRegulationReportView } from './components/Reports/SelfRegulationReportView';
import { AssessmentRunner } from './components/Runner/AssessmentRunner';
import { calculateLeadershipResult } from './engine/leadershipScoring';
import { calculateMaasAttentionalResult } from './engine/maasAttentionalScoring';
import { calculateSelfRegulationResult } from './engine/selfRegulationScoring';
import {
  deleteAssessmentRecord,
  loadActiveParticipantId,
  loadParticipants,
  loadSavedAssessments,
  loadTheme,
  saveActiveParticipantId,
  saveAssessmentRecord,
  saveParticipants,
  saveTheme,
} from './services/storage';
import {
  Participant,
  ResponseMap,
  SavedAssessment,
  TestId,
  ThemeMode,
} from './types/assessment';

type ActiveRoute =
  | { view: 'catalog' }
  | { view: 'participants' }
  | { view: 'reports' }
  | { view: 'methodology' }
  | { view: 'runner'; testId: TestId }
  | { view: 'report-detail'; recordId: string };

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [participants, setParticipants] = useState<Participant[]>(() => loadParticipants());
  const [activeParticipantId, setActiveParticipantId] = useState<string | null>(() =>
    loadActiveParticipantId()
  );
  const [assessments, setAssessments] = useState<SavedAssessment[]>(() => loadSavedAssessments());
  const [route, setRoute] = useState<ActiveRoute>({ view: 'catalog' });
  const [pendingTestId, setPendingTestId] = useState<TestId | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const activeParticipant =
    participants.find((p) => p.id === activeParticipantId) ?? null;

  const handleCreateParticipant = (data: Omit<Participant, 'id' | 'createdAt'>) => {
    const newParticipant: Participant = {
      ...data,
      id: `part-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newParticipant, ...participants];
    setParticipants(updated);
    saveParticipants(updated);
    setActiveParticipantId(newParticipant.id);
    saveActiveParticipantId(newParticipant.id);

    if (pendingTestId) {
      const target = pendingTestId;
      setPendingTestId(null);
      setRoute({ view: 'runner', testId: target });
    }
  };

  const handleSelectParticipant = (id: string) => {
    setActiveParticipantId(id);
    saveActiveParticipantId(id);
    if (pendingTestId) {
      const target = pendingTestId;
      setPendingTestId(null);
      setRoute({ view: 'runner', testId: target });
    }
  };

  const handleStartTest = (testId: TestId) => {
    if (!activeParticipant) {
      setPendingTestId(testId);
      setRoute({ view: 'participants' });
      return;
    }
    setRoute({ view: 'runner', testId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteTest = (testId: TestId, responses: ResponseMap) => {
    if (!activeParticipant) return;
    const result =
      testId === 'maas-atencional'
        ? calculateMaasAttentionalResult(responses)
        : testId === 'autorregulacao'
        ? calculateSelfRegulationResult(responses)
        : calculateLeadershipResult(responses);

    const record: SavedAssessment = {
      id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      participantId: activeParticipant.id,
      testId,
      completedAt: new Date().toISOString(),
      responses,
      result,
    };

    const updated = saveAssessmentRecord(record);
    setAssessments(updated);
    setRoute({ view: 'report-detail', recordId: record.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteRecord = (recordId: string) => {
    const updated = deleteAssessmentRecord(recordId);
    setAssessments(updated);
    if (route.view === 'report-detail' && route.recordId === recordId) {
      setRoute({ view: 'reports' });
    }
  };

  const activeReportRecord =
    route.view === 'report-detail'
      ? assessments.find((a) => a.id === route.recordId) ?? null
      : null;

  const isNavActive = (tab: ActiveRoute['view']) => {
    if (tab === 'reports' && route.view === 'report-detail') return true;
    return route.view === tab;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => setRoute({ view: 'catalog' })}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            Assessment COMET
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setRoute({ view: 'catalog' })}
              className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                isNavActive('catalog')
                  ? 'text-blue-700 underline dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'participants' })}
              className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                isNavActive('participants')
                  ? 'text-blue-700 underline dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Participantes
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'reports' })}
              className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                isNavActive('reports')
                  ? 'text-blue-700 underline dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Relatórios
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'methodology' })}
              className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                isNavActive('methodology')
                  ? 'text-blue-700 underline dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Metodologia
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setRoute({ view: 'catalog' })}
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              Nova Aplicação
            </button>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium dark:border-slate-800">
          <button
            type="button"
            onClick={() => setRoute({ view: 'catalog' })}
            className={`whitespace-nowrap shrink-0 ${
              isNavActive('catalog') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Catálogo
          </button>
          <button
            type="button"
            onClick={() => setRoute({ view: 'participants' })}
            className={`whitespace-nowrap shrink-0 ${
              isNavActive('participants') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Participantes
          </button>
          <button
            type="button"
            onClick={() => setRoute({ view: 'reports' })}
            className={`whitespace-nowrap shrink-0 ${
              isNavActive('reports') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Relatórios
          </button>
          <button
            type="button"
            onClick={() => setRoute({ view: 'methodology' })}
            className={`whitespace-nowrap shrink-0 ${
              isNavActive('methodology') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Metodologia
          </button>
        </div>
      </header>

      <div className="no-print border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-900/60">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span>Participante ativo:</span>
            {activeParticipant ? (
              <button
                type="button"
                onClick={() => setRoute({ view: 'participants' })}
                className="font-semibold text-slate-900 hover:underline dark:text-slate-100"
              >
                {activeParticipant.name} ({activeParticipant.role})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setRoute({ view: 'participants' })}
                className="font-medium text-blue-700 hover:underline dark:text-blue-400"
              >
                Selecionar ou cadastrar
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" />
                Tema Escuro
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" />
                Tema Claro
              </>
            )}
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6">
        {route.view === 'catalog' && (
          <CatalogView
            activeParticipant={activeParticipant}
            onSelectTest={handleStartTest}
            onGoToParticipants={() => setRoute({ view: 'participants' })}
            onOpenMethodology={() => setRoute({ view: 'methodology' })}
          />
        )}

        {route.view === 'participants' && (
          <ParticipantsView
            participants={participants}
            activeParticipantId={activeParticipantId}
            assessments={assessments}
            onCreateParticipant={handleCreateParticipant}
            onSelectParticipant={handleSelectParticipant}
            onStartFromParticipant={() => setRoute({ view: 'catalog' })}
          />
        )}

        {route.view === 'runner' && activeParticipant && (
          <AssessmentRunner
            testId={route.testId}
            participant={activeParticipant}
            onCancel={() => setRoute({ view: 'catalog' })}
            onComplete={(responses) => handleCompleteTest(route.testId, responses)}
          />
        )}

        {route.view === 'reports' && (
          <ReportsHistoryView
            assessments={assessments}
            participants={participants}
            onOpenReport={(recordId) => setRoute({ view: 'report-detail', recordId })}
            onDeleteReport={handleDeleteRecord}
            onGoToCatalog={() => setRoute({ view: 'catalog' })}
          />
        )}

        {route.view === 'report-detail' && activeReportRecord && (
          activeReportRecord.testId === 'maas-atencional' ? (
            <MaasAttentionalReportView
              record={activeReportRecord}
              participant={participants.find((p) => p.id === activeReportRecord.participantId)}
              onBack={() => setRoute({ view: 'reports' })}
            />
          ) : activeReportRecord.testId === 'autorregulacao' ? (
            <SelfRegulationReportView
              record={activeReportRecord}
              participant={participants.find((p) => p.id === activeReportRecord.participantId)}
              onBack={() => setRoute({ view: 'reports' })}
            />
          ) : (
            <LeadershipReportView
              record={activeReportRecord}
              participant={participants.find((p) => p.id === activeReportRecord.participantId)}
              onBack={() => setRoute({ view: 'reports' })}
            />
          )
        )}

        {route.view === 'methodology' && <MethodologyAndQAView />}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>Assessment COMET · Módulos Independentes em 5 Áreas</span>
          <span>Critérios operacionais provisórios · Uso profissional não clínico</span>
        </div>
      </footer>
    </div>
  );
}
