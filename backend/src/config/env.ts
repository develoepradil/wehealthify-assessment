function getEnv(key: string, defaultValue?: string): string {
    const value = process.env[key] ?? defaultValue;
    if (value === undefined) throw new Error(`Missing required env: ${key}`);
    return value;
}

export const env = {
    NODE_ENV: process.env.NODE_ENV ?? "development",
    PORT: Number(process.env.PORT) || 3001,
    MONGODB_URI: getEnv("MONGODB_URI"),
    JWT_SECRET: getEnv("JWT_SECRET"),
} as const;

export type Env = typeof env;
