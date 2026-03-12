/**
 * Input for creating a new outcome (request body after validation).
 */
export interface CreateOutcomeInput {
  patientIdentifier: string;
  painScore: number;
  mobilityScore: number;
  dateRecorded?: Date;
}

/**
 * Outcome document as returned from API (plain object).
 */
export interface OutcomeResponse {
  _id: string;
  patientIdentifier: string;
  painScore: number;
  mobilityScore: number;
  dateRecorded: string;
  clinicId: string;
  recordedBy: string;
}
