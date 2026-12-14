import { ArrowLeft, Construction, Layers, Server } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import {
  Badge,
  ButtonLink,
  Card,
  CardBody,
  CardHeader,
  NoticeBanner,
  PageHeader,
} from '@/components';
import { useDocumentTitle } from '@/hooks';
import { PLANNED_MODULES } from '@/mock/demonstrationCatalog';

export interface ModulePlaceholderPageProps {
  moduleId: string;
}

/**
 * Page shown for features that are planned but not built yet.
 */
export function ModulePlaceholderPage({ moduleId }: ModulePlaceholderPageProps) {
  const spec = PLANNED_MODULES[moduleId];

  useDocumentTitle(spec ? spec.title : 'Not Yet Implemented');

  if (!spec) {
    return (
      <NoticeBanner tone="critical" title="Page Details Not Found">
        There are no details for <code>{moduleId}</code>.
      </NoticeBanner>
    );
  }

  const isOperations = spec.portal === 'operations';
  const overviewPath = isOperations ? ROUTES.operations.overview : ROUTES.public.home;
  const overviewLabel = isOperations
    ? 'Back to Operations Overview'
    : 'Back to Home';

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isOperations ? 'Operations Portal' : 'Traveller Portal'}
        title={spec.title}
        description={spec.summary}
        meta={
          <Badge tone="amber" icon={<Construction className="h-3.5 w-3.5" />}>
            Not Yet Implemented
          </Badge>
        }
        actions={
          <ButtonLink
            to={overviewPath}
            variant="outline"
            size="md"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
          >
            {overviewLabel}
          </ButtonLink>
        }
      />

      <NoticeBanner
        tone="info"
        title="This Feature Is Planned"
      >
        This part of <strong>Can I Pass?</strong> has not been built yet. This page
        describes what it is planned to do and what it needs from the backend.
      </NoticeBanner>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Planned Features"
            subtitle="What this page is expected to do"
          />
          <CardBody>
            <ul className="space-y-2.5 text-sm text-[#303a36] dark:text-[#d5dfd8]">
              {spec.plannedCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Layers
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#245b50] dark:text-[#66c4af]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="What It Depends On"
            subtitle="Backend and data needed before it can be built"
          />
          <CardBody>
            <ul className="space-y-2.5 text-sm text-[#303a36] dark:text-[#d5dfd8]">
              {spec.backendDependencies.map((dep) => (
                <li key={dep} className="flex items-start gap-2.5">
                  <Server
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#c76d50] dark:text-[#e08b70]"
                    aria-hidden="true"
                  />
                  <span>{dep}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
