export interface MitigationOption {
  option: string;
  effectiveness: 'High' | 'Medium' | 'Low';
  costEffort: 'High' | 'Medium' | 'Low';
  recommended: 'Yes' | 'No';
}

export interface LegalAssessmentPayload {
  assessmentDate: string;
  assessor: string;
  matter: string;
  privileged?: 'Yes' | 'No';
  riskDescription: string;
  backgroundAndContext?: string;
  severityScore: number;
  severityLabel?: string;
  severityRationale?: string;
  likelihoodScore: number;
  likelihoodLabel?: string;
  likelihoodRationale?: string;
  riskScore?: number;
  riskRating: 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED';
  contributingFactors?: string;
  mitigatingFactors?: string;
  mitigationOptions?: MitigationOption[];
  recommendedApproach: string;
  residualRisk?: string;
  monitoringPlan?: string;
  nextSteps?: string[];
}
