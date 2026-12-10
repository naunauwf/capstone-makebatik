import { useCallback, useEffect, useState } from 'react';
import type { GenerationRecord, HealthResponse } from '@batik-ai/shared';
import {
  ApiClientError,
  createGeneration,
  fetchGenerationById,
  fetchHealth,
} from '../services/apiClient';

interface UseGenerationState {
  health: HealthResponse | null;
  healthError: string | null;
  generation: GenerationRecord | null;
  isSubmitting: boolean;
  errorMessage: string | null;
}

export function useGeneration() {
  const [state, setState] = useState<UseGenerationState>({
    health: null,
    healthError: null,
    generation: null,
    isSubmitting: false,
    errorMessage: null,
  });

  const refreshHealth = useCallback(async () => {
    try {
      const health = await fetchHealth();
      setState((prev) => ({ ...prev, health, healthError: null }));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Backend tidak dapat dihubungi.';
      setState((prev) => ({ ...prev, health: null, healthError: message }));
    }
  }, []);

  useEffect(() => {
    let active = true;

    void fetchHealth()
      .then((health) => {
        if (active) {
          setState((prev) => ({ ...prev, health, healthError: null }));
        }
      })
      .catch((error: unknown) => {
        if (active) {
          const message =
            error instanceof Error ? error.message : 'Backend tidak dapat dihubungi.';
          setState((prev) => ({ ...prev, health: null, healthError: message }));
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const activeGenerationId = state.generation?.id ?? null;
  const activeGenerationStatus = state.generation?.status ?? null;

  useEffect(() => {
    if (
      !activeGenerationId ||
      (activeGenerationStatus !== 'pending' && activeGenerationStatus !== 'processing')
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      void fetchGenerationById(activeGenerationId)
        .then(({ generation }) => {
          setState((prev) => ({ ...prev, generation }));
        })
        .catch((error: unknown) => {
          const message =
            error instanceof Error ? error.message : 'Gagal mengambil status generasi.';
          setState((prev) => ({ ...prev, errorMessage: message }));
        });
    }, 3000);

    return () => window.clearInterval(timer);
  }, [activeGenerationId, activeGenerationStatus]);

  const submitPrompt = useCallback(async (prompt: string) => {
    setState((prev) => ({
      ...prev,
      isSubmitting: true,
      errorMessage: null,
    }));

    try {
      const { generation } = await createGeneration({ prompt, parameters: {} });
      setState((prev) => ({
        ...prev,
        generation,
        isSubmitting: false,
      }));
    } catch (error) {
      const message =
        error instanceof ApiClientError || error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat mengirim permintaan.';
      setState((prev) => ({
        ...prev,
        isSubmitting: false,
        errorMessage: message,
      }));
    }
  }, []);

  return {
    ...state,
    refreshHealth,
    submitPrompt,
  };
}
