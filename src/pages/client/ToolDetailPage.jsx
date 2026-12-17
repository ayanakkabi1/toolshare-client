import { useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../../composants/PageStates';
import { DetailItem, PageTitle, StatusBadge } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useCatalog } from '../../hooks/client/queries';

export function ToolDetailPage() {
  const { equipmentId } = useParams();
  const tools = useCatalog();
  const tool = tools.data?.find((t) => idOf(t) === equipmentId);

  if (tools.isPending) return <LoadingState />;
  if (tools.isError) return <ErrorState error={tools.error} />;
  if (!tool) return <EmptyState>Matériel introuvable.</EmptyState>;

  return (
    <section className="w-full max-w-2xl">
      <PageTitle
        eyebrow="Espace client"
        title={tool.name}
        description={`Référence : ${tool.reference}`}
      />
      <div className="card p-6">
        <p className="text-gray-600 mb-4">{tool.description}</p>
        <div className="grid grid-cols-2 gap-4">
          <DetailItem label="Catégorie">{tool.category}</DetailItem>
          <DetailItem label="Statut"><StatusBadge status={tool.status} /></DetailItem>
        </div>
      </div>
    </section>
  );
}
