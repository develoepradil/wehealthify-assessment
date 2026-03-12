import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../../models';
import type { LoginResult } from '../../types';
import { env } from '../../config/env';

export async function login(username: string, password: string): Promise<LoginResult> {
  const user = await User.findOne({ username }).select('+passwordHash').exec();
  if (!user) throw new Error('Invalid credentials');
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error('Invalid credentials');
  const token = jwt.sign(
    { userId: user._id.toString(), clinicId: user.clinicId.toString() },
    env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  return {
    token,
    user: {
      id: user._id.toString(),
      username: user.username,
      clinicId: user.clinicId.toString(),
    },
  };
}
