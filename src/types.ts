export interface MitigationOption {
  option: string;
  effectiveness: 'High' | 'Medium' | 'Low';
  costEffort: 'High' | 'Medium' | 'Low';
  recommended: 'Yes' | 'No';
}

export interface RiskDescription {
  summary: string;
  identifiedRisks?: string[];
}

export interface BackgroundAndContext {
  documentType?: string;
  executionDate?: string;
  parties?: string[];
  transactionPurpose?: string;
  currentStatus?: 'Active' | 'Expired' | 'Superseded' | 'Unclear';
  governingLaw?: string;
  additionalContext?: string;
}

export interface SeverityAssessment {
  score: number;
  label: 'Negligible' | 'Low' | 'Moderate' | 'High' | 'Critical';
  rationale: string;
}

export interface LikelihoodAssessment {
  score: number;
  label: 'Remote' | 'Unlikely' | 'Possible' | 'Likely' | 'Almost Certain';
  rationale: string;
}

export interface RiskAnalysis {
  severity: SeverityAssessment;
  likelihood: LikelihoodAssessment;
  riskScore: number;
  riskLevel: 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED';
}

export interface RiskRegister {
  riskCategory?: 'Contract' | 'Regulatory' | 'Litigation' | 'IP' | 'Data Privacy' | 'Employment' | 'Corporate' | 'Other';
  owner?: string;
  status?: 'Open' | 'Mitigated' | 'Accepted' | 'Closed';
  nextReviewDate?: string;
  notes?: string;
}

export interface LegalAssessmentPayload {
  assessmentDate: string;
  assessor: string;
  matter: string;
  privileged?: 'Yes' | 'No';
  riskDescription: RiskDescription;
  backgroundAndContext?: BackgroundAndContext;
  riskAnalysis: RiskAnalysis;
  contributingFactors?: string[];
  mitigatingFactors?: string[];
  mitigationOptions?: MitigationOption[];
  recommendedApproach: string[];
  residualRisk?: string;
  monitoringPlan?: string[];
  nextSteps?: string[];
  riskRegister?: RiskRegister;
}
