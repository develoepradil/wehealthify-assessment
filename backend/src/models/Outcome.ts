import mongoose from "mongoose";

export interface IOutcome {
    patientIdentifier: string;
    painScore: number;
    mobilityScore: number;
    dateRecorded: Date;
    clinicId: mongoose.Types.ObjectId;
    recordedBy: mongoose.Types.ObjectId;
}

const outcomeSchema = new mongoose.Schema<IOutcome>(
    {
        patientIdentifier: {
            type: String,
            required: [true, "Patient identifier is required"],
            trim: true,
        },
        painScore: {
            type: Number,
            required: true,
            min: [1, "Pain score must be between 1 and 10"],
            max: [10, "Pain score must be between 1 and 10"],
        },
        mobilityScore: {
            type: Number,
            required: true,
            min: [1, "Mobility score must be between 1 and 10"],
            max: [10, "Mobility score must be between 1 and 10"],
        },
        dateRecorded: {
            type: Date,
            required: true,
            default: Date.now,
        },
        // Tenant anchor
        // Set automatically by the service layer from req.user.clinicId —
        // the client never sends this field directly.
        // Compound index with dateRecorded gives efficient paginated list queries
        // scoped to a single clinic.
        clinicId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Clinic",
            required: true,
            index: true,
        },
        recordedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    { timestamps: true },
);

// Compound index: all list queries filter by clinicId first, then sort by date

outcomeSchema.index({ clinicId: 1, dateRecorded: -1 });

export const Outcome = mongoose.model<IOutcome>("Outcome", outcomeSchema);
