import {
  AssessmentDraft,
  Participant,
  SavedAssessment,
  TestId,
  ThemeMode,
} from '../types/assessment';

const PARTICIPANTS_KEY = 'comet_assessment_participants_v1';
const RESULTS_KEY = 'comet_assessment_results_v1';
const DRAFTS_KEY = 'comet_assessment_drafts_v1';
const THEME_KEY = 'comet_assessment_theme_v1';
const ACTIVE_PARTICIPANT_KEY = 'comet_assessment_active_participant_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadTheme(): ThemeMode {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  localStorage.setItem(THEME_KEY, theme);
}

export function loadParticipants(): Participant[] {
  return safeParse<Participant[]>(localStorage.getItem(PARTICIPANTS_KEY), []);
}

export function saveParticipants(participants: Participant[]): void {
  localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants));
}

export function loadActiveParticipantId(): string | null {
  return localStorage.getItem(ACTIVE_PARTICIPANT_KEY);
}

export function saveActiveParticipantId(id: string | null): void {
  if (id) {
    localStorage.setItem(ACTIVE_PARTICIPANT_KEY, id);
  } else {
    localStorage.removeItem(ACTIVE_PARTICIPANT_KEY);
  }
}

export function loadSavedAssessments(): SavedAssessment[] {
  return safeParse<SavedAssessment[]>(localStorage.getItem(RESULTS_KEY), []);
}

export function saveAssessmentRecord(record: SavedAssessment): SavedAssessment[] {
  const existing = loadSavedAssessments();
  const updated = [record, ...existing];
  localStorage.setItem(RESULTS_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteAssessmentRecord(recordId: string): SavedAssessment[] {
  const existing = loadSavedAssessments();
  const updated = existing.filter((item) => item.id !== recordId);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(updated));
  return updated;
}

export function loadDrafts(): Record<string, AssessmentDraft> {
  return safeParse<Record<string, AssessmentDraft>>(localStorage.getItem(DRAFTS_KEY), {});
}

export function getDraftKey(participantId: string, testId: TestId): string {
  return `${participantId}::${testId}`;
}

export function saveDraft(draft: AssessmentDraft): void {
  const drafts = loadDrafts();
  drafts[getDraftKey(draft.participantId, draft.testId)] = draft;
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
}

export function getDraft(participantId: string, testId: TestId): AssessmentDraft | null {
  const drafts = loadDrafts();
  return drafts[getDraftKey(participantId, testId)] ?? null;
}

export function clearDraft(participantId: string, testId: TestId): void {
  const drafts = loadDrafts();
  delete drafts[getDraftKey(participantId, testId)];
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
}
