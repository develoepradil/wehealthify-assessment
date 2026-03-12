import mongoose from 'mongoose';
import { Outcome } from '../../models';
import type { CreateOutcomeInput, OutcomeResponse } from '../../types';

export async function listOutcomes(clinicId: mongoose.Types.ObjectId): Promise<OutcomeResponse[]> {
  const docs = await Outcome.find({ clinicId }).sort({ dateRecorded: -1 }).lean().exec();
  return docs.map((d) => ({
    _id: (d._id as mongoose.Types.ObjectId).toString(),
    patientIdentifier: d.patientIdentifier,
    painScore: d.painScore,
    mobilityScore: d.mobilityScore,
    dateRecorded: (d.dateRecorded as Date).toISOString(),
    clinicId: (d.clinicId as mongoose.Types.ObjectId).toString(),
    recordedBy: (d.recordedBy as mongoose.Types.ObjectId).toString(),
  }));
}

export async function createOutcome(
  clinicId: mongoose.Types.ObjectId,
  recordedBy: mongoose.Types.ObjectId,
  input: CreateOutcomeInput
): Promise<OutcomeResponse> {
  const doc = await Outcome.create({
    ...input,
    dateRecorded: input.dateRecorded ?? new Date(),
    clinicId,
    recordedBy,
  });
  return {
    _id: doc._id.toString(),
    patientIdentifier: doc.patientIdentifier,
    painScore: doc.painScore,
    mobilityScore: doc.mobilityScore,
    dateRecorded: doc.dateRecorded.toISOString(),
    clinicId: doc.clinicId.toString(),
    recordedBy: doc.recordedBy.toString(),
  };
}
