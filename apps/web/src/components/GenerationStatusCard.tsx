import type { GenerationRecord } from '@batik-ai/shared';

interface GenerationStatusCardProps {
  generation: GenerationRecord;
}

export function GenerationStatusCard({ generation }: GenerationStatusCardProps) {
  return (
    <section className="card" aria-live="polite">
      <div className="prompt-footer">
        <strong>Status Generasi: {generation.status}</strong>
        <span className="helper-text">ID: {generation.id}</span>
      </div>
      <p className="helper-text">Prompt: {generation.prompt}</p>
      {generation.errorMessage ? (
        <div className="alert alert--error" role="alert">
          {generation.errorMessage}
        </div>
      ) : null}
      {generation.imageUrl ? (
        <img
          className="result-image"
          src={generation.imageUrl}
          alt={`Hasil motif batik untuk prompt: ${generation.prompt}`}
        />
      ) : null}
    </section>
  );
}
