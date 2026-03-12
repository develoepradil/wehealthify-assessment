import rateLimit from 'express-rate-limit';

const WINDOW_MS = 15 * 60 * 1000;

export const generalLimiter = rateLimit({
  windowMs: WINDOW_MS,
  max: 100,
  message: { code: 429, message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: WINDOW_MS,
  max: 10,
  message: { code: 429, message: 'Too many login attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
