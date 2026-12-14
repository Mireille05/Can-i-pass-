import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Database,
  Layers,
  OctagonX,
  ShieldAlert,
} from 'lucide-react';
import { OPERATIONS_NAV_ITEMS, ROUTES } from '@/app/routes';
import {
  Badge,
  ButtonLink,
  Card,
  CardBody,
  CardHeader,
  NoticeBanner,
  PageHeader,
  PassabilityBadge,
} from '@/components';
import { useOperationsData } from '@/features/operations';
import { useDocumentTitle } from '@/hooks';
import type { PassabilityStatus } from '@/types';
import { PASSABILITY_META, getApiClientConfig } from '@/utils';

export function OperationsOverviewPage() {
  useDocumentTitle('Operations Overview');
  const { segments, incidents, activities } = useOperationsData();
  const apiConfig = getApiClientConfig();

  const totalReports = incidents.length;
  const awaitingVerification = incidents.filter(
    (inc) =>
      inc.verificationState === 'unverified' ||
      inc.verificationState === 'pending_review'
  ).length;
  const verifiedIncidents = incidents.filter(
    (inc) => inc.verificationState === 'verified'
  ).length;
  const impassableSegments = segments.filter(
    (seg) => seg.status === 'impassable'
  ).length;

  const networkCounts: Record<PassabilityStatus, number> = {
    passable: segments.filter((s) => s.status === 'passable').length,
    caution: segments.filter((s) => s.status === 'caution').length,
    impassable: segments.filter((s) => s.status === 'impassable').length,
    unknown: segments.filter((s) => s.status === 'unknown').length,
  };

  const operationalModules = OPERATIONS_NAV_ITEMS.filter(
    (item) => item.id !== 'ops-overview'
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations Portal"
        title="Operations Overview"
        description="A summary of reports, reviews and road conditions."
        meta={<Badge tone="amber">Sample Data</Badge>}
        actions={
          <div className="flex flex-wrap gap-2">
            <ButtonLink
              to={ROUTES.operations.verification}
              variant="primary"
              size="md"
            >
              Review Verification Queue
            </ButtonLink>
            <ButtonLink
              to={ROUTES.operations.map}
              variant="outline"
              size="md"
              leftIcon={<Layers className="h-4 w-4" />}
            >
              Monitoring Map
            </ButtonLink>
          </div>
        }
      />

      <NoticeBanner
        tone="caution"
        title="No Login or Backend Yet"
      >
        The figures below come from sample data and changes made in this browser session.
        Anyone can open this portal because login and the backend have not been built.
      </NoticeBanner>

      {/* Summary counts */}
      <section
        aria-label="Report and road summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              Total Reports
            </span>
            <ClipboardList
              className="h-4 w-4 text-[#245b50] dark:text-[#66c4af]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-3xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
            {totalReports}
          </p>
          <p className="mt-1 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            Sample reports and reports submitted in this session
          </p>
        </Card>

        <Card className="border-l-4 border-l-[#c2781a] p-5 dark:border-l-[#e7a35b]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              Awaiting Verification
            </span>
            <Clock
              className="h-4 w-4 text-[#c2781a] dark:text-[#e7a35b]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-3xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
            {awaitingVerification}
          </p>
          <p className="mt-1 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            Reports not reviewed yet or marked pending
          </p>
        </Card>

        <Card className="border-l-4 border-l-[#1e7a46] p-5 dark:border-l-[#28a05e]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              Verified Incidents
            </span>
            <CheckCircle2
              className="h-4 w-4 text-[#1e7a46] dark:text-[#8ce0ae]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-3xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
            {verifiedIncidents}
          </p>
          <p className="mt-1 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            Reports marked as verified
          </p>
        </Card>

        <Card className="border-l-4 border-l-[#b91c1c] p-5 dark:border-l-[#e04848]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
              Impassable Roads
            </span>
            <OctagonX
              className="h-4 w-4 text-[#b91c1c] dark:text-[#fca5a5]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-3xl font-bold text-[#1f2623] dark:text-[#f2efe7]">
            {impassableSegments}
          </p>
          <p className="mt-1 text-xs text-[#55635d] dark:text-[#9eb3a5]">
            Out of {segments.length} sample roads
          </p>
        </Card>
      </section>

      {/* Recent activity and road conditions */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader
            title="Recent Activity"
            subtitle="Reports received and reviewed, newest first"
            action={
              <ButtonLink
                to={ROUTES.operations.reports}
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                All Reports
              </ButtonLink>
            }
          />
          <CardBody className="p-0">
            <ul className="divide-y divide-[#e2e6e0] dark:divide-[#2a3933]">
              {activities.slice(0, 6).map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Activity
                        className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                        {item.actorRole}
                      </span>
                      <span className="font-mono text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                        {item.targetId}
                      </span>
                    </div>
                    <p className="text-xs text-[#303a36] dark:text-[#d5dfd8]">
                      {item.actionSummary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    {item.status && <PassabilityBadge status={item.status} compact />}
                    <span className="text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                      {item.timestampDisplay}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader
            title="Road Conditions"
            subtitle="Number of sample roads in each condition"
            action={<Badge tone="neutral">Sample Data</Badge>}
          />
          <CardBody className="space-y-4">
            <div className="space-y-2.5">
              {(['passable', 'caution', 'impassable', 'unknown'] as const).map(
                (statusKey) => {
                  const meta = PASSABILITY_META[statusKey];
                  const count = networkCounts[statusKey];
                  const pct =
                    segments.length > 0
                      ? Math.round((count / segments.length) * 100)
                      : 0;

                  return (
                    <div key={statusKey} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <PassabilityBadge status={statusKey} compact />
                        <span className="font-mono font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                          {count} / {segments.length} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-[2px] bg-[#ede7da] dark:bg-[#26342e]">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: meta.strokeColor,
                          }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>

            <div className="grid gap-2 border-t border-[#e2e6e0] pt-4 text-xs sm:grid-cols-2 dark:border-[#2a3933]">
              <div className="rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] p-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
                <div className="flex items-center gap-1.5 font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                  <Database
                    className="h-3.5 w-3.5 text-[#245b50] dark:text-[#66c4af]"
                    aria-hidden="true"
                  />
                  <span>API Status</span>
                </div>
                <p className="mt-1 text-[#55635d] dark:text-[#9eb3a5]">
                  {apiConfig.isConfigured ? apiConfig.baseUrl : 'Not connected (Demo)'}
                </p>
              </div>
              <div className="rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] p-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
                <div className="flex items-center gap-1.5 font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
                  <span>Access Control</span>
                </div>
                <p className="mt-1 text-[#55635d] dark:text-[#9eb3a5]">
                  No login yet
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Links to the other pages */}
      <Card>
        <CardHeader
          title="Operations Portal Pages"
          subtitle="Pages that are available now and pages that are planned."
        />
        <CardBody>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {operationalModules.map((mod) => {
              const Icon = mod.icon;
              const isImplemented =
                mod.id === 'ops-reports' ||
                mod.id === 'ops-verification' ||
                mod.id === 'ops-map';

              return (
                <div
                  key={mod.id}
                  className="flex flex-col justify-between rounded-[4px] border border-[#c7d2ca] bg-[#faf8f3] p-4 dark:border-[#2a3933] dark:bg-[#1f2b26]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <Icon
                          className="h-4 w-4 text-[#245b50] dark:text-[#66c4af]"
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                          {mod.label}
                        </h3>
                      </div>
                      <Badge tone={isImplemented ? 'brand' : 'neutral'}>
                        {isImplemented ? 'Available' : 'Planned'}
                      </Badge>
                    </div>
                    <p className="text-xs leading-relaxed text-[#55635d] dark:text-[#9eb3a5]">
                      {mod.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-2">
                    <ButtonLink
                      to={mod.path}
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      {isImplemented ? 'Open Page' : 'View Plan'}
                    </ButtonLink>
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
