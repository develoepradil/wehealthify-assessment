import type { Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { listOutcomes, createOutcome } from './outcome.service';
import type { ReqWithUser } from '../../types';
import { ApiError } from '../../utils';

export async function listOutcomesController(req: ReqWithUser, res: Response, next: NextFunction): Promise<void> {
  try {
    const clinicId = req.user?.clinicId;
    if (!clinicId) {
      next(new ApiError(401, 'Unauthorized'));
      return;
    }
    const outcomes = await listOutcomes(new mongoose.Types.ObjectId(clinicId));
    res.json(outcomes);
  } catch {
    next(new ApiError(500, 'Failed to list outcomes'));
  }
}

export async function createOutcomeController(req: ReqWithUser, res: Response, next: NextFunction): Promise<void> {
  try {
    const clinicId = req.user?.clinicId;
    const userId = req.user?.userId;
    if (!clinicId || !userId) {
      next(new ApiError(401, 'Unauthorized'));
      return;
    }
    const { patientIdentifier, painScore, mobilityScore, dateRecorded } = req.body as {
      patientIdentifier: string;
      painScore: number;
      mobilityScore: number;
      dateRecorded?: string;
    };
    const outcome = await createOutcome(
      new mongoose.Types.ObjectId(clinicId),
      new mongoose.Types.ObjectId(userId),
      {
        patientIdentifier,
        painScore,
        mobilityScore,
        dateRecorded: dateRecorded ? new Date(dateRecorded) : undefined,
      }
    );
    res.status(201).json(outcome);
  } catch {
    next(new ApiError(500, 'Failed to create outcome'));
  }
}
