import mongoose from "mongoose";

export interface IClinic {
    name: string;
    slug: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const clinicSchema = new mongoose.Schema<IClinic>(
    {
        name: {
            type: String,
            required: [true, "Clinic name is required"],
            trim: true,
        },
        slug: {
            // URL-safe identifier (e.g. "riverside-orthopedics")
            // Useful for human-readable tenant identification
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
    },
    { timestamps: true },
);

export const Clinic = mongoose.model<IClinic>("Clinic", clinicSchema);
