import type {
  ApiErrorResponse,
  CreateGenerationRequest,
  CreateGenerationResponse,
  GetGenerationResponse,
  HealthResponse,
} from '@batik-ai/shared';

const DEFAULT_API_BASE_URL = 'http://localhost:3000/api/v1';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
export const API_BASE_URL = (rawBaseUrl && rawBaseUrl.length > 0 ? rawBaseUrl : DEFAULT_API_BASE_URL).replace(
  /\/+$/,
  '',
);

const HEALTH_URL = `${API_BASE_URL.replace(/\/v\d+$/, '')}/health`;

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errorBody = payload as Partial<ApiErrorResponse> | null;
    const message =
      errorBody?.error?.message ?? `Permintaan gagal dengan status HTTP ${response.status}.`;
    const code = errorBody?.error?.code ?? 'HTTP_ERROR';
    throw new ApiClientError(message, response.status, code);
  }

  return payload as T;
}

export function fetchHealth(): Promise<HealthResponse> {
  return requestJson<HealthResponse>(HEALTH_URL, { method: 'GET' });
}

export function createGeneration(
  input: CreateGenerationRequest,
): Promise<CreateGenerationResponse> {
  return requestJson<CreateGenerationResponse>(`${API_BASE_URL}/generations`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function fetchGenerationById(id: string): Promise<GetGenerationResponse> {
  return requestJson<GetGenerationResponse>(
    `${API_BASE_URL}/generations/${encodeURIComponent(id)}`,
    { method: 'GET' },
  );
}
