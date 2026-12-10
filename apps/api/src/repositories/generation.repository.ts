import type {
  GenerationParameters,
  GenerationRecord,
  GenerationStatus,
} from '@batik-ai/shared';
import { AppError } from '../errors/app-error';

export interface CreateGenerationInput {
  id: string;
  prompt: string;
  parameters: GenerationParameters;
  status: GenerationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateGenerationInput {
  status?: GenerationStatus;
  imageUrl?: string | null;
  providerJobId?: string | null;
  errorCode?: string | null;
  errorMessage?: string | null;
  updatedAt: string;
}

export interface GenerationRepository {
  create(input: CreateGenerationInput): Promise<GenerationRecord>;
  findById(id: string): Promise<GenerationRecord | null>;
  list(): Promise<GenerationRecord[]>;
  update(id: string, input: UpdateGenerationInput): Promise<GenerationRecord>;
}

/**
 * Placeholder repository used until a cloud database provider and schema are configured.
 * Never replaces the cloud database with a local SQLite or in-memory store.
 */
export class UnconfiguredCloudDatabaseRepository implements GenerationRepository {
  private createNotConfiguredError(): AppError {
    return new AppError(
      503,
      'DATABASE_NOT_CONFIGURED',
      'Database cloud belum dikonfigurasi. Tentukan provider database cloud dan atur kredensial server-side terlebih dahulu.',
    );
  }

  async create(): Promise<GenerationRecord> {
    throw this.createNotConfiguredError();
  }

  async findById(): Promise<GenerationRecord | null> {
    throw this.createNotConfiguredError();
  }

  async list(): Promise<GenerationRecord[]> {
    throw this.createNotConfiguredError();
  }

  async update(): Promise<GenerationRecord> {
    throw this.createNotConfiguredError();
  }
}
