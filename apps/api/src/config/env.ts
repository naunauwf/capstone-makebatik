export interface AppConfig {
  port: number;
  webOrigins: string[];
  aiApiBaseUrl: string | null;
  aiApiKey: string | null;
  aiModelId: string | null;
  aiRequestTimeoutMs: number;
  databaseUrl: string | null;
  aiCloudConfigured: boolean;
  databaseCloudConfigured: boolean;
}

function parseOptionalString(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

function parsePositiveInt(value: string | undefined, fallback: number, name: string): number {
  if (!value || value.trim().length === 0) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Environment variable ${name} must be a positive integer.`);
  }

  return parsed;
}

function parseWebOrigins(value: string | undefined): string[] {
  const raw = value?.trim() || 'http://localhost:5173';
  const origins = raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item !== '*');

  if (origins.length === 0) {
    throw new Error('WEB_ORIGIN must define at least one explicit non-wildcard origin.');
  }

  return origins;
}

export function loadEnvConfig(env: Record<string, string | undefined> = process.env): AppConfig {
  const port = parsePositiveInt(env.PORT, 3000, 'PORT');
  if (port > 65535) {
    throw new Error('Environment variable PORT must be <= 65535.');
  }

  const webOrigins = parseWebOrigins(env.WEB_ORIGIN);
  const aiApiBaseUrl = parseOptionalString(env.AI_API_BASE_URL);
  const aiApiKey = parseOptionalString(env.AI_API_KEY);
  const aiModelId = parseOptionalString(env.AI_MODEL_ID);
  const aiRequestTimeoutMs = parsePositiveInt(
    env.AI_REQUEST_TIMEOUT_MS,
    30_000,
    'AI_REQUEST_TIMEOUT_MS',
  );
  const databaseUrl = parseOptionalString(env.DATABASE_URL);

  return {
    port,
    webOrigins,
    aiApiBaseUrl,
    aiApiKey,
    aiModelId,
    aiRequestTimeoutMs,
    databaseUrl,
    aiCloudConfigured: Boolean(aiApiBaseUrl && aiApiKey),
    databaseCloudConfigured: Boolean(databaseUrl),
  };
}
