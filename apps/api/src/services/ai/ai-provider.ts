import type { GenerationParameters, GenerationStatus } from '@batik-ai/shared';
import { AppError } from '../../errors/app-error';

export interface AiGenerationInput {
  prompt: string;
  parameters: GenerationParameters;
}

export interface AiGenerationOutput {
  status: Extract<GenerationStatus, 'pending' | 'processing' | 'succeeded'>;
  imageUrl: string | null;
  providerJobId: string | null;
}

export interface AiProviderStatusOutput {
  status: GenerationStatus;
  imageUrl: string | null;
  errorCode: string | null;
  errorMessage: string | null;
}

export interface AiProvider {
  submitGeneration(input: AiGenerationInput): Promise<AiGenerationOutput>;
  getGenerationStatus?(providerJobId: string): Promise<AiProviderStatusOutput>;
}

/**
 * Placeholder AI provider used until the official cloud inference endpoint
 * and request/response contract are provided.
 */
export class UnconfiguredAiProvider implements AiProvider {
  private createNotConfiguredError(): AppError {
    return new AppError(
      503,
      'AI_PROVIDER_NOT_CONFIGURED',
      'Layanan AI cloud belum dikonfigurasi. Atur endpoint inference resmi dan API key pada environment backend.',
    );
  }

  async submitGeneration(): Promise<AiGenerationOutput> {
    throw this.createNotConfiguredError();
  }
}
