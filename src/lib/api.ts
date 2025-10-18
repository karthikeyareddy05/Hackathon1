// Lightweight API client for frontend
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export type SignInPayload = { email: string; password: string };
export type SignUpPayload = { email: string; password: string; name?: string };

export function setToken(token: string) {
  localStorage.setItem('accessToken', token);
}

export function getToken(): string | null {
  return localStorage.getItem('accessToken');
}

export function clearToken() {
  localStorage.removeItem('accessToken');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = (data && (data.error || data.message)) || 'Request failed';
    throw new Error(message);
  }
  return data as T;
}

export async function signIn(payload: SignInPayload): Promise<{ accessToken: string }> {
  return request('/auth/signin', { method: 'POST', body: JSON.stringify(payload) });
}

export async function signUp(payload: SignUpPayload): Promise<{ accessToken: string }> {
  return request('/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
}

export function getGoogleStartUrl(state?: string) {
  const url = new URL('/auth/google', API_BASE);
  if (state) url.searchParams.set('state', state);
  return url.toString();
}

export type MeResponse = {
  id?: string;
  email: string;
  name?: string;
  provider?: string;
  createdAt?: string;
  updatedAt?: string;
  phone?: string;
  avatarUrl?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  servicesCount?: number;
  teamUsersCount?: number;
  technicianRating?: number;
};

export async function me(): Promise<MeResponse> {
  return request('/me', { method: 'GET' });
}

export type CreateOrderResponse = {
  key: string;
  order: {
    id: string;
    amount: number;
    currency: string;
  };
};

export async function createOrder(params: { amount: number; currency?: string; receipt?: string; plan?: string; notes?: Record<string, string> }): Promise<CreateOrderResponse> {
  return request('/payments/create-order', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export type UpdateMePayload = Partial<{
  name: string;
  phone: string;
  avatarUrl: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  servicesCount: number;
  teamUsersCount: number;
  technicianRating: number;
}>;

export async function updateMe(payload: UpdateMePayload): Promise<MeResponse> {
  return request('/me', { method: 'PUT', body: JSON.stringify(payload) });
}
