import { body } from 'express-validator';

export const createOutcomeValidators = [
  body('patientIdentifier').trim().notEmpty().withMessage('patientIdentifier is required'),
  body('painScore')
    .isInt({ min: 1, max: 10 })
    .withMessage('painScore must be between 1 and 10')
    .toInt(),
  body('mobilityScore')
    .isInt({ min: 1, max: 10 })
    .withMessage('mobilityScore must be between 1 and 10')
    .toInt(),
  body('dateRecorded').optional().isISO8601().withMessage('dateRecorded must be a valid ISO 8601 date').toDate(),
];
