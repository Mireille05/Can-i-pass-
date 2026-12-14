import { Compass, ShieldCheck } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import { Badge, ButtonLink, Card, CardBody } from '@/components';
import { useDocumentTitle } from '@/hooks';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="mx-auto max-w-xl py-12">
      <Card>
        <CardBody className="space-y-5 p-6 sm:p-8">
          <Badge tone="neutral">404 — Page Not Found</Badge>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
              This page does not exist
            </h1>
            <p className="text-sm leading-relaxed text-[#303a36] dark:text-[#d5dfd8]">
              The page you are looking for could not be found. Use one of the links below to
              continue.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink
              to={ROUTES.public.home}
              variant="primary"
              leftIcon={<Compass className="h-4 w-4" />}
            >
              Traveller Portal Home
            </ButtonLink>
            <ButtonLink
              to={ROUTES.operations.overview}
              variant="outline"
              leftIcon={<ShieldCheck className="h-4 w-4" />}
            >
              Operations Portal
            </ButtonLink>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
