import { useState, type FormEvent } from 'react';
import { PROMPT_MAX_LENGTH, PROMPT_MIN_LENGTH } from '@batik-ai/shared';

interface PromptFormProps {
  isSubmitting: boolean;
  onSubmit: (prompt: string) => Promise<void>;
}

export function PromptForm({ isSubmitting, onSubmit }: PromptFormProps) {
  const [prompt, setPrompt] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = prompt.trim();

    if (trimmed.length < PROMPT_MIN_LENGTH) {
      setValidationError(`Prompt minimal ${PROMPT_MIN_LENGTH} karakter.`);
      return;
    }

    if (trimmed.length > PROMPT_MAX_LENGTH) {
      setValidationError(`Prompt maksimal ${PROMPT_MAX_LENGTH} karakter.`);
      return;
    }

    setValidationError(null);
    void onSubmit(trimmed);
  };

  return (
    <section className="card" aria-labelledby="prompt-heading">
      <form className="prompt-form" onSubmit={handleSubmit}>
        <label id="prompt-heading" htmlFor="batik-prompt" className="prompt-label">
          Deskripsi Motif Batik
        </label>
        <textarea
          id="batik-prompt"
          className="prompt-textarea"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Contoh: Motif batik parang klasik dengan nuansa biru indigo dan emas"
          maxLength={PROMPT_MAX_LENGTH}
          disabled={isSubmitting}
        />
        {validationError ? (
          <div className="alert alert--error" role="alert">
            {validationError}
          </div>
        ) : null}
        <div className="prompt-footer">
          <span className="helper-text">
            {prompt.trim().length}/{PROMPT_MAX_LENGTH} karakter
          </span>
          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? 'Memproses...' : 'Generate Motif'}
          </button>
        </div>
      </form>
    </section>
  );
}
