const TOKEN_KEY = 'wh_token';
const API_BASE = '/api/v1';

function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export interface LoginResponse {
  token: string;
  user: { id: string; username: string; clinicId: string };
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: headers(false),
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Login failed');
  return data as LoginResponse;
}

function headers(includeAuth = true): HeadersInit {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (includeAuth) {
    const t = getToken();
    if (t) h['Authorization'] = `Bearer ${t}`;
  }
  return h;
}

export async function getOutcomes(): Promise<Outcome[]> {
  const res = await fetch(`${API_BASE}/outcomes`, { headers: headers() });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error('Failed to fetch outcomes');
  return res.json();
}

export interface CreateOutcomeBody {
  patientIdentifier: string;
  painScore: number;
  mobilityScore: number;
  dateRecorded?: string;
}

export interface Outcome {
  _id: string;
  patientIdentifier: string;
  painScore: number;
  mobilityScore: number;
  dateRecorded: string;
  clinicId: string;
}

export async function createOutcome(body: CreateOutcomeBody): Promise<Outcome> {
  const res = await fetch(`${API_BASE}/outcomes`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error ?? 'Failed to create outcome');
  }
  return res.json();
}
