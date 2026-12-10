import { Elysia, t } from 'elysia';
import {
  PROMPT_MAX_LENGTH,
  PROMPT_MIN_LENGTH,
  type CreateGenerationResponse,
  type GetGenerationResponse,
  type ListGenerationsResponse,
} from '@batik-ai/shared';
import type { GenerationService } from '../../services/generations/generation.service';

export function createGenerationsRoutes(generationService: GenerationService) {
  return new Elysia({
    name: 'generations-routes',
    prefix: '/api/v1/generations',
  })
    .post(
      '/',
      async ({ body, set }): Promise<CreateGenerationResponse> => {
        const generation = await generationService.createGeneration({
          prompt: body.prompt,
          parameters: body.parameters,
        });

        set.status = generation.status === 'succeeded' ? 201 : 202;
        return { generation };
      },
      {
        body: t.Object({
          prompt: t.String({
            minLength: PROMPT_MIN_LENGTH,
            maxLength: PROMPT_MAX_LENGTH,
          }),
          parameters: t.Optional(t.Record(t.String(), t.Unknown())),
        }),
      },
    )
    .get('/', async (): Promise<ListGenerationsResponse> => {
      const generations = await generationService.listGenerations();
      return { generations };
    })
    .get(
      '/:id',
      async ({ params }): Promise<GetGenerationResponse> => {
        const generation = await generationService.getGenerationById(params.id);
        return { generation };
      },
      {
        params: t.Object({
          id: t.String({ minLength: 1 }),
        }),
      },
    );
}
