export const GENERATION_STATUSES = [
  'pending',
  'processing',
  'succeeded',
  'failed',
] as const;

export type GenerationStatus = (typeof GENERATION_STATUSES)[number];

export const PROMPT_MIN_LENGTH = 3;
export const PROMPT_MAX_LENGTH = 500;

export type GenerationParameters = Record<string, unknown>;

export interface CreateGenerationRequest {
  prompt: string;
  parameters?: GenerationParameters;
}

export interface GenerationRecord {
  id: string;
  prompt: string;
  parameters: GenerationParameters;
  status: GenerationStatus;
  imageUrl: string | null;
  providerJobId: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGenerationResponse {
  generation: GenerationRecord;
}

export interface GetGenerationResponse {
  generation: GenerationRecord;
}

export interface ListGenerationsResponse {
  generations: GenerationRecord[];
}

export interface HealthIntegrationStatus {
  aiCloudConfigured: boolean;
  databaseCloudConfigured: boolean;
}

export interface HealthResponse {
  status: 'ok';
  service: string;
  timestamp: string;
  integrations: HealthIntegrationStatus;
}

export interface ApiErrorDetail {
  code: string;
  message: string;
}

export interface ApiErrorResponse {
  error: ApiErrorDetail;
}
