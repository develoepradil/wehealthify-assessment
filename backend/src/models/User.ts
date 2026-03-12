import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser {
  _id: mongoose.Types.ObjectId;
  username: string;
  email: string;
  passwordHash: string;
  clinicId: mongoose.Types.ObjectId;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  role: 'clinician' | 'admin';
  isActive: boolean;
  lastLoginAt?: Date;
  passwordChangedAt?: Date;
  createdBy?: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    clinicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: true,
      index: true,
    },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    phoneNumber: { type: String, trim: true },
    role: {
      type: String,
      enum: ['clinician', 'admin'],
      default: 'clinician',
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
    passwordChangedAt: { type: Date },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
  next();
});

userSchema.methods.comparePassword = function (plainText: string): Promise<boolean> {
  return bcrypt.compare(plainText, this.passwordHash);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete (obj as Record<string, unknown>).passwordHash;
  return obj;
};

export const User = mongoose.model<IUser>('User', userSchema);
