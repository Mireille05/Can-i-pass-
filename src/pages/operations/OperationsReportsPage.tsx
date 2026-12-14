import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IncidentDetailPanel,
  NoticeBanner,
  PageHeader,
  PassabilityBadge,
  SelectInput,
  TextInput,
} from '@/components';
import { useOperationsData } from '@/features/operations';
import { useDocumentTitle } from '@/hooks';
import type {
  PassabilityStatus,
  RoadIncidentReport,
  VerificationState,
} from '@/types';
import {
  HAZARD_CATEGORY_LABELS,
  VERIFICATION_STATE_LABELS,
  cn,
  getIncidentCondition,
} from '@/utils';

export interface OperationsReportsPageProps {
  mode?: 'all' | 'verification';
}

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Road Conditions' },
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Not Recently Assessed' },
];

const CONDITION_UPDATE_OPTIONS = [
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Not Recently Assessed' },
];

const VERIFICATION_FILTER_OPTIONS = [
  { value: 'all', label: 'All Verification States' },
  { value: 'awaiting', label: 'Awaiting Verification (Unverified / Pending)' },
  { value: 'verified', label: 'Verified (Demo)' },
  { value: 'stale', label: 'Stale / Needs Update' },
  { value: 'rejected', label: 'Dismissed' },
];

interface ReportReviewFormProps {
  incident: RoadIncidentReport;
  onReview: (
    incidentId: string,
    nextState: VerificationState,
    note: string,
    condition: PassabilityStatus
  ) => void;
}

/**
 * Review controls for one report. Render with key={incident.id} so an unsaved
 * note or condition is discarded when a different report is selected.
 */
function ReportReviewForm({ incident, onReview }: ReportReviewFormProps) {
  const [reviewNote, setReviewNote] = useState('');
  const [reviewedCondition, setReviewedCondition] = useState<PassabilityStatus>(
    getIncidentCondition(incident)
  );

  const handleVerificationAction = (nextState: VerificationState) => {
    onReview(incident.id, nextState, reviewNote, reviewedCondition);
    setReviewNote('');
    if (nextState !== 'verified') {
      setReviewedCondition(incident.reportedStatus);
    }
  };

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor="verified-condition-select"
          className="mb-1 block text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]"
        >
          Road Condition (Demo Review)
        </label>
        <SelectInput
          id="verified-condition-select"
          value={reviewedCondition}
          onChange={(e) =>
            setReviewedCondition(e.target.value as PassabilityStatus)
          }
          options={CONDITION_UPDATE_OPTIONS}
        />
      </div>

      <div>
        <label
          htmlFor="verification-note"
          className="mb-1 block text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]"
        >
          Review Note (Optional)
        </label>
        <TextInput
          id="verification-note"
          value={reviewNote}
          onChange={(e) => setReviewNote(e.target.value)}
          placeholder="Add a note about your decision…"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          size="sm"
          leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
          onClick={() => handleVerificationAction('verified')}
        >
          Verify (Demo)
        </Button>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Clock className="h-3.5 w-3.5" />}
          onClick={() => handleVerificationAction('pending_review')}
        >
          Mark Pending
        </Button>
        <Button
          variant="danger"
          size="sm"
          leftIcon={<XCircle className="h-3.5 w-3.5" />}
          onClick={() => handleVerificationAction('rejected')}
        >
          Dismiss
        </Button>
      </div>
    </div>
  );
}

/**
 * Report list (/ops/reports) and verification queue (/ops/verification).
 * Both use this page; the queue starts with reports that still need a review.
 */
export function OperationsReportsPage({
  mode = 'all',
}: OperationsReportsPageProps) {
  const isVerificationQueue = mode === 'verification';
  useDocumentTitle(
    isVerificationQueue ? 'Verification Queue' : 'Report Management'
  );

  const { incidents, updateIncidentVerification } = useOperationsData();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PassabilityStatus | 'all'>('all');
  const [verificationFilter, setVerificationFilter] = useState<string>(
    isVerificationQueue ? 'awaiting' : 'all'
  );
  const [districtFilter, setDistrictFilter] = useState('all');
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(
    incidents[0]?.id ?? null
  );

  const districtOptions = useMemo(() => {
    const unique = Array.from(new Set(incidents.map((i) => i.sampleDistrict)));
    return [
      { value: 'all', label: 'All Sample Zones' },
      ...unique.map((d) => ({ value: d, label: d })),
    ];
  }, [incidents]);

  const filteredIncidents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return incidents.filter((inc) => {
      const matchesStatus =
        statusFilter === 'all' || getIncidentCondition(inc) === statusFilter;
      const matchesDistrict =
        districtFilter === 'all' || inc.sampleDistrict === districtFilter;
      const matchesVerification =
        verificationFilter === 'all' ||
        (verificationFilter === 'awaiting'
          ? inc.verificationState === 'unverified' ||
            inc.verificationState === 'pending_review'
          : inc.verificationState === verificationFilter);
      const matchesSearch =
        !q ||
        inc.id.toLowerCase().includes(q) ||
        inc.roadName.toLowerCase().includes(q) ||
        inc.sampleDistrict.toLowerCase().includes(q) ||
        inc.summary.toLowerCase().includes(q);

      return (
        matchesStatus &&
        matchesDistrict &&
        matchesVerification &&
        matchesSearch
      );
    });
  }, [incidents, searchQuery, statusFilter, districtFilter, verificationFilter]);

  const selectedIncident =
    filteredIncidents.find((i) => i.id === selectedIncidentId) ??
    filteredIncidents[0] ??
    null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations Portal"
        title={
          isVerificationQueue
            ? 'Verification Queue'
            : 'Road Condition Reports'
        }
        description={
          isVerificationQueue
            ? 'Review reports that are waiting, correct the road condition if needed, and verify or dismiss them.'
            : 'Search, filter and review the submitted road condition reports.'
        }
        meta={<Badge tone="amber">Sample Data</Badge>}
      />

      <NoticeBanner tone="info" title="Changes Are Not Saved Permanently">
        Your reviews update both portals straight away, but they are lost when the page is
        refreshed because there is no database yet.
      </NoticeBanner>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <label htmlFor="ops-report-search" className="sr-only">
              Search reports
            </label>
            <Search
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#55635d] dark:text-[#9eb3a5]"
              aria-hidden="true"
            />
            <TextInput
              id="ops-report-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search report ID, road, or summary…"
              className="pl-9 pr-8"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-2.5 right-2.5 text-[#55635d] hover:text-[#1f2623] dark:text-[#9eb3a5] dark:hover:text-[#f2efe7]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lg:col-span-3">
            <SelectInput
              aria-label="Filter by verification state"
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              options={VERIFICATION_FILTER_OPTIONS}
            />
          </div>

          <div className="lg:col-span-3">
            <SelectInput
              aria-label="Filter by reported road condition"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PassabilityStatus | 'all')
              }
              options={STATUS_OPTIONS}
            />
          </div>

          <div className="lg:col-span-2">
            <SelectInput
              aria-label="Filter by sample zone"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              options={districtOptions}
            />
          </div>
        </div>
      </Card>

      {/* Report list and details */}
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <Card>
            <div className="flex items-center justify-between border-b border-[#e2e6e0] bg-[#faf8f3] px-4 py-3 dark:border-[#2a3933] dark:bg-[#1f2b26]">
              <h2 className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                Condition Reports ({filteredIncidents.length})
              </h2>
              {verificationFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setVerificationFilter('all')}
                  className="text-xs font-semibold text-[#245b50] hover:underline dark:text-[#66c4af]"
                >
                  Show All Reports
                </button>
              )}
            </div>

            {filteredIncidents.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  title="No reports match your filters"
                  description="Clear your search or change the filters to see more reports."
                  action={
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSearchQuery('');
                        setStatusFilter('all');
                        setVerificationFilter('all');
                        setDistrictFilter('all');
                      }}
                    >
                      Reset Filters
                    </Button>
                  }
                />
              </div>
            ) : (
              <>
                {/* Table for wide screens */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#e2e6e0] bg-[#faf8f3] text-[11px] font-semibold uppercase tracking-wider text-[#55635d] dark:border-[#2a3933] dark:bg-[#1f2b26] dark:text-[#9eb3a5]">
                        <th className="px-3 py-2.5">Report</th>
                        <th className="px-3 py-2.5">Road &amp; Problem</th>
                        <th className="px-3 py-2.5">Status &amp; Review</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e6e0] dark:divide-[#2a3933]">
                      {filteredIncidents.map((inc) => {
                        const isSelected = inc.id === selectedIncident?.id;
                        const verificationMeta =
                          VERIFICATION_STATE_LABELS[inc.verificationState];

                        return (
                          <tr
                            key={inc.id}
                            className={cn(
                              'transition-colors',
                              isSelected
                                ? 'bg-[#edf4f2] dark:bg-[#1a3730]'
                                : 'hover:bg-[#faf8f3] dark:hover:bg-[#1f2b26]'
                            )}
                          >
                            <td className="px-3 py-3 align-top whitespace-nowrap">
                              <div className="font-mono font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                                {inc.id}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                                {inc.reportedAtDisplay}
                              </div>
                            </td>
                            <td className="px-3 py-3 align-top">
                              <div className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                                {inc.roadName}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                                {HAZARD_CATEGORY_LABELS[inc.hazardCategory]} &bull;{' '}
                                {inc.sampleDistrict}
                              </div>
                            </td>
                            <td className="px-3 py-3 align-top">
                              <div className="flex flex-col items-start gap-1.5">
                                <PassabilityBadge
                                  status={getIncidentCondition(inc)}
                                  compact
                                  className="whitespace-nowrap"
                                />
                                <Badge
                                  tone={verificationMeta.tone}
                                  className="whitespace-nowrap"
                                >
                                  {verificationMeta.label}
                                </Badge>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-right align-top whitespace-nowrap">
                              <Button
                                variant={isSelected ? 'primary' : 'outline'}
                                size="sm"
                                leftIcon={<Eye className="h-3.5 w-3.5" />}
                                onClick={() => setSelectedIncidentId(inc.id)}
                              >
                                {isSelected ? 'Selected' : 'View'}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* List for small screens */}
                <ul className="divide-y divide-[#e2e6e0] md:hidden dark:divide-[#2a3933]">
                  {filteredIncidents.map((inc) => {
                    const isSelected = inc.id === selectedIncident?.id;
                    const verificationMeta =
                      VERIFICATION_STATE_LABELS[inc.verificationState];

                    return (
                      <li key={inc.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedIncidentId(inc.id)}
                          className={cn(
                            'w-full space-y-2 px-4 py-3.5 text-left',
                            isSelected
                              ? 'bg-[#edf4f2] dark:bg-[#1a3730]'
                              : 'bg-white dark:bg-[#18221e]'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                              {inc.id}
                            </span>
                            <PassabilityBadge status={getIncidentCondition(inc)} compact />
                          </div>
                          <p className="text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                            {inc.roadName}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Badge tone={verificationMeta.tone}>
                              {verificationMeta.label}
                            </Badge>
                            <span className="text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                              {inc.reportedAtDisplay}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </Card>
        </div>

        {/* Selected report and review form */}
        <div className="xl:col-span-5">
          {selectedIncident ? (
            <IncidentDetailPanel
              incident={selectedIncident}
              actions={
                <ReportReviewForm
                  key={selectedIncident.id}
                  incident={selectedIncident}
                  onReview={updateIncidentVerification}
                />
              }
            />
          ) : (
            <EmptyState
              title="No report selected"
              description="Select a report from the list to review its details and verification status."
            />
          )}
        </div>
      </div>
    </div>
  );
}
