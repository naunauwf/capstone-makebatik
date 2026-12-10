import {
  PROMPT_MAX_LENGTH,
  PROMPT_MIN_LENGTH,
  type CreateGenerationRequest,
  type GenerationRecord,
} from '@batik-ai/shared';
import { AppError } from '../../errors/app-error';
import type { GenerationRepository } from '../../repositories/generation.repository';
import type { AiProvider } from '../ai/ai-provider';

export interface GenerationServiceDeps {
  aiProvider: AiProvider;
  generationRepository: GenerationRepository;
}

export class GenerationService {
  private readonly aiProvider: AiProvider;
  private readonly generationRepository: GenerationRepository;

  constructor(deps: GenerationServiceDeps) {
    this.aiProvider = deps.aiProvider;
    this.generationRepository = deps.generationRepository;
  }

  async createGeneration(request: CreateGenerationRequest): Promise<GenerationRecord> {
    const prompt = request.prompt.trim();

    if (prompt.length < PROMPT_MIN_LENGTH || prompt.length > PROMPT_MAX_LENGTH) {
      throw new AppError(
        400,
        'INVALID_PROMPT',
        `Prompt harus memiliki panjang ${PROMPT_MIN_LENGTH} sampai ${PROMPT_MAX_LENGTH} karakter.`,
      );
    }

    const parameters = request.parameters ?? {};
    const now = new Date().toISOString();

    const record = await this.generationRepository.create({
      id: crypto.randomUUID(),
      prompt,
      parameters,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    });

    try {
      const result = await this.aiProvider.submitGeneration({ prompt, parameters });
      return await this.generationRepository.update(record.id, {
        status: result.status,
        imageUrl: result.imageUrl,
        providerJobId: result.providerJobId,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const safeCode = error instanceof AppError ? error.code : 'AI_GENERATION_FAILED';
      const safeMessage =
        error instanceof AppError
          ? error.message
          : 'Terjadi kesalahan saat memproses permintaan ke layanan AI cloud.';

      await this.generationRepository
        .update(record.id, {
          status: 'failed',
          errorCode: safeCode,
          errorMessage: safeMessage,
          updatedAt: new Date().toISOString(),
        })
        .catch(() => undefined);

      throw error;
    }
  }

  async getGenerationById(id: string): Promise<GenerationRecord> {
    const record = await this.generationRepository.findById(id);
    if (!record) {
      throw new AppError(404, 'GENERATION_NOT_FOUND', 'Generasi motif tidak ditemukan.');
    }

    const canPollProvider =
      (record.status === 'pending' || record.status === 'processing') &&
      record.providerJobId !== null &&
      typeof this.aiProvider.getGenerationStatus === 'function';

    if (!canPollProvider || !this.aiProvider.getGenerationStatus || !record.providerJobId) {
      return record;
    }

    const latest = await this.aiProvider.getGenerationStatus(record.providerJobId);
    if (latest.status === record.status && latest.imageUrl === record.imageUrl) {
      return record;
    }

    return this.generationRepository.update(record.id, {
      status: latest.status,
      imageUrl: latest.imageUrl,
      errorCode: latest.errorCode,
      errorMessage: latest.errorMessage,
      updatedAt: new Date().toISOString(),
    });
  }

  async listGenerations(): Promise<GenerationRecord[]> {
    return this.generationRepository.list();
  }
}
