export type AssessmentAreaId =
  | 'comportamento'
  | 'origem'
  | 'mentalidade'
  | 'emocional'
  | 'temperamento';

export type TestId =
  | 'maas-atencional'
  | 'autorregulacao'
  | 'competencias-lideranca';

export type LicenseCategory = 'A' | 'B' | 'C';

export type ThemeMode = 'light' | 'dark';

export interface Participant {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  hasDirectReports: boolean;
  createdAt: string;
}

export interface LikertOption {
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
}

export interface LikertQuestion {
  id: string;
  code: string;
  kind: 'likert';
  dimensionId: string;
  indicatorId: string;
  prompt: string;
  contextLabel?: string;
  reversed: boolean;
}

export interface SituationalOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  score: number; // 1.0 to 5.0 grounded rubric score
  rationale: string;
}

export interface SituationalQuestion {
  id: string;
  code: string;
  kind: 'situational';
  dimensionId: string;
  indicatorId: string;
  scenario: string;
  prompt: string;
  options: SituationalOption[];
}

export type AssessmentQuestion = LikertQuestion | SituationalQuestion;

export type ResponseValue = number | 'A' | 'B' | 'C' | 'D';

export type ResponseMap = Record<string, ResponseValue>;

export interface OperationalBand {
  id: 'inicial' | 'desenvolvimento' | 'consistente' | 'consolidado';
  label: string;
  shortLabel: string;
  minScore: number;
  maxScore: number;
  semanticTone: 'rose' | 'amber' | 'blue' | 'emerald';
}

// =========================================================================
// MÓDULO INDEPENDENTE 1 — CONSCIÊNCIA ATENCIONAL COMET (BASE CONCEITUAL MAAS)
// =========================================================================
export interface MaasFacetResult {
  id: string;
  name: string;
  mean: number;
  visualScale: number;
  band: OperationalBand;
  itemCount: number;
  interpretation: string;
}

export interface MaasAttentionalResult {
  testId: 'maas-atencional';
  calculatedAt: string;
  mean: number;
  visualScale: number;
  band: OperationalBand;
  itemCount: number;
  facets: MaasFacetResult[];
  strongestFacetIds: string[];
  attentionFacetIds: string[];
  attentionMaintenanceText: string;
  distractionHandlingText: string;
  actionAwarenessText: string;
  automaticBehaviorImpactText: string;
  executiveSynthesis: {
    mainStrength: string;
    mainDifficulty: string;
    functioningRisk: string;
    developmentPriority: string;
  };
  developmentPlan: {
    title: string;
    targetArea: string;
    action: string;
    weeklyCadence: string;
  }[];
  provisionalNotice: string;
}

// =========================================================================
// MÓDULO INDEPENDENTE 2 — AUTORREGULAÇÃO COMPORTAMENTAL
// =========================================================================
export interface SelfRegulationIndicatorResult {
  id: string;
  name: string;
  mean: number;
  visualScale: number;
  band: OperationalBand;
  itemCount: number;
  meaning: string;
  dailyExpression: string;
  executionImpact: string;
  practicalGuidance: string;
}

export interface SelfRegulationResult {
  testId: 'autorregulacao';
  calculatedAt: string;
  overallMean: number;
  overallVisualScale: number;
  overallBand: OperationalBand;
  itemCount: number;
  indicators: SelfRegulationIndicatorResult[];
  strongestIndicatorIds: string[];
  attentionIndicatorIds: string[];
  primaryResource: {
    title: string;
    score: number;
    summary: string;
  };
  primaryAttentionPoint: {
    title: string;
    score: number;
    summary: string;
  };
  executiveSynthesis: {
    mainStrength: string;
    mainDifficulty: string;
    functioningRisk: string;
    developmentPriority: string;
  };
  developmentPlan: {
    title: string;
    targetArea: string;
    action: string;
    weeklyCadence: string;
  }[];
  provisionalNotice: string;
}

// =========================================================================
// MÓDULO INDEPENDENTE 3 — COMPETÊNCIAS DE LIDERANÇA
// =========================================================================
export type CompetencyClassification =
  | 'Competência demonstrada'
  | 'Competência em desenvolvimento'
  | 'Necessita de maior evidência';

export interface LeadershipIndicatorResult {
  id: string;
  dimensionId: string;
  name: string;
  likertMean: number;
  situationalMean: number;
  compositeMean: number;
  visualScale: number;
  alignmentDelta: number;
  classification: CompetencyClassification;
  interpretation: string;
}

export interface LeadershipDimensionResult {
  id: string;
  name: string;
  likertMean: number;
  situationalMean: number;
  compositeMean: number;
  visualScale: number;
  alignmentDelta: number;
  band: OperationalBand;
  classification: CompetencyClassification;
  indicators: LeadershipIndicatorResult[];
  narrativeSummary: string;
  practicalEvidenceNote: string;
}

export interface LeadershipResult {
  testId: 'competencias-lideranca';
  calculatedAt: string;
  provisionalCompositeMean: number;
  provisionalVisualScale: number;
  provisionalBand: OperationalBand;
  balanceMetrics: {
    spread: number;
    standardDeviation: number;
    profileLabel: 'Perfil Equilibrado' | 'Assimetria Moderada' | 'Assimetria Acentuada';
    explanation: string;
  };
  dimensions: LeadershipDimensionResult[];
  predominantDimensionId: string;
  priorityDimensionId: string;
  executiveSynthesis: {
    mostDevelopedCompetency: string;
    mostAttentionCompetency: string;
    mainLeadershipRisk: string;
    developmentPriority: string;
  };
  competencySummaryGroups: {
    demonstrated: string[];
    inDevelopment: string[];
    needsEvidence: string[];
  };
  developmentPlan: {
    dimensionName: string;
    status: CompetencyClassification;
    action: string;
    practiceContext: string;
  }[];
  provisionalNotice: string;
}

export type AssessmentResult =
  | MaasAttentionalResult
  | SelfRegulationResult
  | LeadershipResult;

export interface SavedAssessment {
  id: string;
  participantId: string;
  testId: TestId;
  completedAt: string;
  responses: ResponseMap;
  result: AssessmentResult;
}

export interface AssessmentDraft {
  participantId: string;
  testId: TestId;
  responses: ResponseMap;
  currentStepIndex: number;
  updatedAt: string;
}

export interface CatalogTestMeta {
  id: TestId;
  officialName: string;
  areaId: AssessmentAreaId;
  areaLabel: string;
  presentationPhrase: string;
  description: string;
  scopeDisclaimer: string;
  targetAudience: string[];
  questionCount: number;
  estimatedMinutes: number;
  dimensionsSummary: string[];
  licenseCategory: LicenseCategory;
}

export interface MethodologyDoc {
  testId: TestId;
  instrumentName: string;
  objective: string;
  theoreticalFoundation: string[];
  bibliographicReferences: {
    authorYear: string;
    title: string;
    applicationInComet: string;
    sourceUrl?: string;
  }[];
  dimensionsEvaluated: {
    name: string;
    questionCount: number;
    indicators: string[];
    responseFormat: string;
  }[];
  totalQuestions: number;
  questionSource: string;
  classification: {
    category: LicenseCategory;
    label: string;
    explanation: string;
  }[];
  scoringRules: string[];
  formulas: {
    label: string;
    expression: string;
    notes: string;
  }[];
  interpretationCriteria: {
    band: string;
    range: string;
    description: string;
  }[];
  methodologicalLimitations: string[];
  licensingStatus: string[];
  futureValidationNeeds: string[];
}
