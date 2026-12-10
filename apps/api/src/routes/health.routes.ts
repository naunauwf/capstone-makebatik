import { Elysia } from 'elysia';
import type { HealthResponse } from '@batik-ai/shared';
import type { AppConfig } from '../config/env';

export function createHealthRoutes(config: AppConfig) {
  return new Elysia({ name: 'health-routes' }).get('/api/health', (): HealthResponse => {
    return {
      status: 'ok',
      service: 'batik-ai-api',
      timestamp: new Date().toISOString(),
      integrations: {
        aiCloudConfigured: config.aiCloudConfigured,
        databaseCloudConfigured: config.databaseCloudConfigured,
      },
    };
  });
}
