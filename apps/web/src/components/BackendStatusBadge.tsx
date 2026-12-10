import type { HealthResponse } from '@batik-ai/shared';

interface BackendStatusBadgeProps {
  health: HealthResponse | null;
  healthError: string | null;
}

export function BackendStatusBadge({ health, healthError }: BackendStatusBadgeProps) {
  if (healthError) {
    return <span className="badge badge--error">API offline</span>;
  }

  if (!health) {
    return <span className="badge badge--warn">Memeriksa API...</span>;
  }

  const ready =
    health.integrations.aiCloudConfigured && health.integrations.databaseCloudConfigured;

  if (ready) {
    return <span className="badge badge--ok">API & Cloud terhubung</span>;
  }

  return <span className="badge badge--warn">API aktif (integrasi cloud menunggu konfigurasi)</span>;
}
