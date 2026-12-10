import { Elysia } from 'elysia';
import type { ApiErrorResponse } from '@batik-ai/shared';
import { loadEnvConfig, type AppConfig } from './config/env';
import { AppError } from './errors/app-error';
import { createCorsPlugin } from './plugins/cors';
import {
  UnconfiguredCloudDatabaseRepository,
  type GenerationRepository,
} from './repositories/generation.repository';
import { createHealthRoutes } from './routes/health.routes';
import { createGenerationsRoutes } from './routes/v1/generations.routes';
import { UnconfiguredAiProvider, type AiProvider } from './services/ai/ai-provider';
import { GenerationService } from './services/generations/generation.service';

export interface CreateAppOptions {
  config?: AppConfig;
  aiProvider?: AiProvider;
  generationRepository?: GenerationRepository;
}

export function createApp(options: CreateAppOptions = {}) {
  const config = options.config ?? loadEnvConfig();
  const aiProvider = options.aiProvider ?? new UnconfiguredAiProvider();
  const generationRepository =
    options.generationRepository ?? new UnconfiguredCloudDatabaseRepository();

  const generationService = new GenerationService({
    aiProvider,
    generationRepository,
  });

  return new Elysia()
    .use(createCorsPlugin(config.webOrigins))
    .onError(({ code, error, set }): ApiErrorResponse => {
      if (error instanceof AppError) {
        set.status = error.status;
        return {
          error: {
            code: error.code,
            message: error.message,
          },
        };
      }

      if (code === 'VALIDATION') {
        set.status = 400;
        return {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Payload permintaan tidak valid.',
          },
        };
      }

      if (code === 'NOT_FOUND') {
        set.status = 404;
        return {
          error: {
            code: 'NOT_FOUND',
            message: 'Endpoint tidak ditemukan.',
          },
        };
      }

      set.status = 500;
      return {
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Terjadi kesalahan internal pada server.',
        },
      };
    })
    .use(createHealthRoutes(config))
    .use(createGenerationsRoutes(generationService));
}
