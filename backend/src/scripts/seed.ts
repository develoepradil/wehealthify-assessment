import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Clinic, User, Outcome } from '../models';
import { connectDB } from '../config/database';

async function seed(): Promise<void> {
  await connectDB();

  const clinicAlpha = await Clinic.findOneAndUpdate(
    { slug: 'clinic-alpha' },
    { name: 'Clinic Alpha', slug: 'clinic-alpha' },
    { upsert: true, new: true }
  );
  const clinicBeta = await Clinic.findOneAndUpdate(
    { slug: 'clinic-beta' },
    { name: 'Clinic Beta', slug: 'clinic-beta' },
    { upsert: true, new: true }
  );

  const hash = await bcrypt.hash('password123', 12);
  await User.findOneAndUpdate(
    { username: 'alice@alpha.com' },
    {
      username: 'alice@alpha.com',
      email: 'alice@alpha.com',
      passwordHash: hash,
      clinicId: clinicAlpha._id,
    },
    { upsert: true }
  );
  await User.findOneAndUpdate(
    { username: 'bob@beta.com' },
    {
      username: 'bob@beta.com',
      email: 'bob@beta.com',
      passwordHash: hash,
      clinicId: clinicBeta._id,
    },
    { upsert: true }
  );

  const userAlpha = await User.findOne({ username: 'alice@alpha.com' }).exec();
  const userBeta = await User.findOne({ username: 'bob@beta.com' }).exec();
  if (!userAlpha || !userBeta) throw new Error('Users not found after seed');

  await Outcome.deleteMany({ clinicId: clinicAlpha._id });
  await Outcome.deleteMany({ clinicId: clinicBeta._id });
  await Outcome.insertMany([
    {
      patientIdentifier: 'P001',
      painScore: 3,
      mobilityScore: 7,
      dateRecorded: new Date(),
      clinicId: clinicAlpha._id,
      recordedBy: userAlpha._id,
    },
    {
      patientIdentifier: 'P002',
      painScore: 5,
      mobilityScore: 5,
      dateRecorded: new Date(),
      clinicId: clinicAlpha._id,
      recordedBy: userAlpha._id,
    },
    {
      patientIdentifier: 'P003',
      painScore: 2,
      mobilityScore: 8,
      dateRecorded: new Date(),
      clinicId: clinicBeta._id,
      recordedBy: userBeta._id,
    },
    {
      patientIdentifier: 'P004',
      painScore: 6,
      mobilityScore: 4,
      dateRecorded: new Date(),
      clinicId: clinicBeta._id,
      recordedBy: userBeta._id,
    },
  ]);

  console.log(
    'Seed done. Credentials: alice@alpha.com / password123 (Clinic Alpha), bob@beta.com / password123 (Clinic Beta)'
  );
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
