import { BackendStatusBadge } from '../components/BackendStatusBadge';
import { GenerationStatusCard } from '../components/GenerationStatusCard';
import { PromptForm } from '../components/PromptForm';
import { useGeneration } from '../hooks/useGeneration';
import { MainLayout } from '../layouts/MainLayout';

export function GeneratorPage() {
  const { health, healthError, generation, isSubmitting, errorMessage, submitPrompt } =
    useGeneration();

  const cloudUnconfigured =
    health !== null &&
    (!health.integrations.aiCloudConfigured || !health.integrations.databaseCloudConfigured);

  return (
    <MainLayout
      headerAction={<BackendStatusBadge health={health} healthError={healthError} />}
    >
      {cloudUnconfigured ? (
        <div className="alert alert--warn" role="status">
          Layanan AI cloud atau database cloud belum dikonfigurasi pada backend. Pengajuan
          generasi akan mengembalikan error sampai endpoint dan kredensial provider diatur.
        </div>
      ) : null}

      <PromptForm isSubmitting={isSubmitting} onSubmit={submitPrompt} />

      {errorMessage ? (
        <div className="alert alert--error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      {generation ? <GenerationStatusCard generation={generation} /> : null}
    </MainLayout>
  );
}
