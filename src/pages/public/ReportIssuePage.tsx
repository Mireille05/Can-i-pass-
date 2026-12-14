import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Trash2,
  Upload,
} from 'lucide-react';
import { ROUTES } from '@/app/routes';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  CardBody,
  FormField,
  NoticeBanner,
  PageHeader,
  PassabilityBadge,
  SelectInput,
  TextArea,
  TextInput,
} from '@/components';
import { useOperationsData } from '@/features/operations';
import { LocationPickerMap } from '@/features/reporting';
import { useDocumentTitle } from '@/hooks';
import type {
  HazardCategory,
  PassabilityStatus,
  RoadIncidentReport,
  VehicleClass,
} from '@/types';
import {
  HAZARD_CATEGORY_LABELS,
  VEHICLE_CLASS_LABELS,
  cn,
} from '@/utils';

const STATUS_OPTIONS: Array<{ value: PassabilityStatus; label: string }> = [
  { value: 'passable', label: 'Passable' },
  { value: 'caution', label: 'Passable with Caution' },
  { value: 'impassable', label: 'Impassable' },
  { value: 'unknown', label: 'Unknown / Needs Assessment' },
];

const HAZARD_OPTIONS = (Object.keys(HAZARD_CATEGORY_LABELS) as HazardCategory[]).map(
  (key) => ({
    value: key,
    label: HAZARD_CATEGORY_LABELS[key],
  })
);

const ALL_VEHICLES: VehicleClass[] = [
  'pedestrian',
  'motorcycle',
  'passenger_car',
  'four_by_four',
  'light_truck',
  'heavy_truck',
];

interface FormErrors {
  roadName?: string;
  sampleDistrict?: string;
  affectedVehicles?: string;
  hazardSummary?: string;
}

function StepSectionHeader({
  step,
  title,
  subtitle,
}: {
  step: number;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-[#e2e6e0] bg-[#faf8f3] px-5 py-4 dark:border-[#2a3933] dark:bg-[#1f2b26]">
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#245b50] text-xs font-bold text-white dark:bg-[#2e7667]">
        {step}
      </span>
      <div>
        <h2 className="text-base font-semibold text-[#1f2623] dark:text-[#f2efe7]">
          {title}
        </h2>
        <p className="text-xs text-[#55635d] dark:text-[#9eb3a5]">{subtitle}</p>
      </div>
    </div>
  );
}

/**
 * Report page (/report): a four-step form for reporting a road problem.
 */
export function ReportIssuePage() {
  useDocumentTitle('Report a Road Issue');
  const { segments, submitReport } = useOperationsData();

  const [selectedSegmentId, setSelectedSegmentId] = useState('');
  const [roadName, setRoadName] = useState('');
  const [sampleDistrict, setSampleDistrict] = useState('');
  const [latitude, setLatitude] = useState(-1.9403);
  const [longitude, setLongitude] = useState(29.8739);

  const [reportedStatus, setReportedStatus] = useState<PassabilityStatus>('caution');
  const [hazardCategory, setHazardCategory] = useState<HazardCategory>('washout');
  const [affectedVehicles, setAffectedVehicles] = useState<VehicleClass[]>([
    'passenger_car',
    'light_truck',
    'heavy_truck',
  ]);
  const [hazardSummary, setHazardSummary] = useState('');
  const [photoFileName, setPhotoFileName] = useState<string | undefined>();
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | undefined>();
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedReport, setSubmittedReport] = useState<RoadIncidentReport | null>(
    null
  );

  const corridorOptions = segments.map((s) => ({
    value: s.id,
    label: `${s.name} (${s.sampleDistrict})`,
  }));

  const handleSegmentSelect = (segmentId: string) => {
    setSelectedSegmentId(segmentId);
    const match = segments.find((s) => s.id === segmentId);
    if (match) {
      setRoadName(match.name);
      setSampleDistrict(match.sampleDistrict);
      const mid = match.coordinates[Math.floor(match.coordinates.length / 2)];
      if (mid) {
        setLatitude(mid[0]);
        setLongitude(mid[1]);
      }
      setErrors((prev) => ({
        ...prev,
        roadName: undefined,
        sampleDistrict: undefined,
      }));
    }
  };

  const toggleVehicle = (vehicle: VehicleClass) => {
    setAffectedVehicles((prev) => {
      const next = prev.includes(vehicle)
        ? prev.filter((item) => item !== vehicle)
        : [...prev, vehicle];
      if (next.length > 0) {
        setErrors((e) => ({ ...e, affectedVehicles: undefined }));
      }
      return next;
    });
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoFileName(`${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setPhotoFileName(undefined);
    setPhotoPreviewUrl(undefined);
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (roadName.trim().length < 3) {
      nextErrors.roadName = 'Enter the road name (at least 3 characters).';
    }
    if (sampleDistrict.trim().length < 2) {
      nextErrors.sampleDistrict = 'Enter the district or area.';
    }
    if (affectedVehicles.length === 0) {
      nextErrors.affectedVehicles = 'Select at least one affected vehicle type.';
    }
    if (hazardSummary.trim().length < 10) {
      nextErrors.hazardSummary =
        'Describe what you saw (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const created = submitReport({
      segmentId: selectedSegmentId || undefined,
      roadName: roadName.trim(),
      sampleDistrict: sampleDistrict.trim(),
      coordinates: { latitude, longitude },
      hazardCategory,
      reportedStatus,
      affectedVehicles,
      hazardSummary: hazardSummary.trim(),
      observedAtIso: new Date().toISOString(),
      photoFileName,
      photoPreviewUrl,
    });

    setSubmittedReport(created);
  };

  const resetForm = () => {
    setSelectedSegmentId('');
    setRoadName('');
    setSampleDistrict('');
    setLatitude(-1.9403);
    setLongitude(29.8739);
    setReportedStatus('caution');
    setHazardCategory('washout');
    setAffectedVehicles(['passenger_car', 'light_truck', 'heavy_truck']);
    setHazardSummary('');
    clearPhoto();
    setErrors({});
    setSubmittedReport(null);
  };

  if (submittedReport) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader
          eyebrow="Traveller Portal"
          title="Report Submitted"
          description="Your report has been added to this browser session."
          meta={<Badge tone="passable">Saved for This Session</Badge>}
        />

        <Card>
          <CardBody className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-[#1e7a46] dark:text-[#8ce0ae]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#1f2623] dark:text-[#f2efe7]">
                  Report {submittedReport.id} Ready for Review
                </h2>
                <p className="text-sm text-[#303a36] dark:text-[#d5dfd8]">
                  Submitted for <strong>{submittedReport.roadName}</strong> (
                  {submittedReport.sampleDistrict}).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-[4px] border border-[#e2e6e0] bg-[#faf8f3] p-3 text-xs dark:border-[#2a3933] dark:bg-[#1f2b26]">
              <PassabilityBadge status={submittedReport.reportedStatus} />
              <Badge tone="amber">Sample: Awaiting Review</Badge>
              <span className="font-mono text-[#55635d] dark:text-[#9eb3a5]">
                Pin: {submittedReport.coordinates[0].toFixed(4)},{' '}
                {submittedReport.coordinates[1].toFixed(4)}
              </span>
            </div>

            <NoticeBanner tone="info" title="Not Saved Permanently">
              You can now see this report in the Operations Portal and on the Monitoring
              Map. It will be lost if you refresh the page, because the system does not have
              a database yet.
            </NoticeBanner>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" onClick={resetForm}>
                Submit Another Report
              </Button>
              <ButtonLink to={ROUTES.operations.reports} variant="secondary">
                View in Operations Reports
              </ButtonLink>
              <ButtonLink to={ROUTES.public.map} variant="outline">
                Return to Explore Roads
              </ButtonLink>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        eyebrow="Traveller Portal"
        title="Report a Road Problem"
        description="Tell other travellers about a road problem. The report is then reviewed in the Operations Portal."
        meta={<Badge tone="amber">Demo Form</Badge>}
      />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Step 1: Location */}
        <Card>
          <StepSectionHeader
            step={1}
            title="Location"
            subtitle="Enter the road and mark the location on the map."
          />
          <CardBody className="space-y-4">
            <FormField
              id="report-corridor"
              label="Choose a Sample Road (Optional)"
              hint="This fills in the road name, area and map location for you."
            >
              <SelectInput
                id="report-corridor"
                value={selectedSegmentId}
                onChange={(e) => handleSegmentSelect(e.target.value)}
                placeholder="Select a sample road, or enter the details below…"
                options={corridorOptions}
              />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="report-road-name"
                label="Road or Track Name"
                required
                error={errors.roadName}
              >
                <TextInput
                  id="report-road-name"
                  value={roadName}
                  onChange={(e) => {
                    setRoadName(e.target.value);
                    if (errors.roadName) setErrors((p) => ({ ...p, roadName: undefined }));
                  }}
                  placeholder="e.g. Feeder road near the stream crossing"
                  hasError={Boolean(errors.roadName)}
                />
              </FormField>

              <FormField
                id="report-district"
                label="District or Area"
                required
                error={errors.sampleDistrict}
              >
                <TextInput
                  id="report-district"
                  value={sampleDistrict}
                  onChange={(e) => {
                    setSampleDistrict(e.target.value);
                    if (errors.sampleDistrict) {
                      setErrors((p) => ({ ...p, sampleDistrict: undefined }));
                    }
                  }}
                  placeholder="e.g. Sample Zone / Sector name"
                  hasError={Boolean(errors.sampleDistrict)}
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#303a36] dark:text-[#d5dfd8]">
                  <MapPin className="h-3.5 w-3.5 text-[#c76d50]" aria-hidden="true" />
                  Location on Map
                </span>
                <span className="font-mono text-xs text-[#55635d] dark:text-[#9eb3a5]">
                  Lat {latitude.toFixed(5)}, Lng {longitude.toFixed(5)}
                </span>
              </div>
              <LocationPickerMap
                latitude={latitude}
                longitude={longitude}
                onChange={(lat, lng) => {
                  setLatitude(lat);
                  setLongitude(lng);
                }}
                className="h-[230px] sm:h-[260px]"
              />
            </div>
          </CardBody>
        </Card>

        {/* Step 2: Condition and vehicles */}
        <Card>
          <StepSectionHeader
            step={2}
            title="Road Condition & Affected Vehicles"
            subtitle="Describe the road condition, the type of problem and the vehicles it affects."
          />
          <CardBody className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="report-status" label="Road Condition" required>
                <SelectInput
                  id="report-status"
                  value={reportedStatus}
                  onChange={(e) => setReportedStatus(e.target.value as PassabilityStatus)}
                  options={STATUS_OPTIONS}
                />
              </FormField>

              <FormField id="report-hazard" label="Main Problem" required>
                <SelectInput
                  id="report-hazard"
                  value={hazardCategory}
                  onChange={(e) => setHazardCategory(e.target.value as HazardCategory)}
                  options={HAZARD_OPTIONS}
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-medium text-[#1f2623] dark:text-[#f2efe7]">
                Affected Vehicle Types{' '}
                <span className="text-[#b91c1c] dark:text-[#f87171]">*</span>
              </span>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_VEHICLES.map((vehicle) => {
                  const checked = affectedVehicles.includes(vehicle);
                  return (
                    <label
                      key={vehicle}
                      className={cn(
                        'flex cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-2.5 text-xs font-medium transition-colors',
                        checked
                          ? 'border-[#245b50] bg-[#edf4f2] text-[#1b473e] dark:border-[#66c4af] dark:bg-[#1a3730] dark:text-[#a7e3d4]'
                          : 'border-[#c7d2ca] bg-white text-[#303a36] hover:bg-[#faf8f3] dark:border-[#374a42] dark:bg-[#111815] dark:text-[#d5dfd8] dark:hover:bg-[#1f2b26]'
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleVehicle(vehicle)}
                        className="h-4 w-4 accent-[#245b50]"
                      />
                      <span>{VEHICLE_CLASS_LABELS[vehicle]}</span>
                    </label>
                  );
                })}
              </div>
              {errors.affectedVehicles && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#b91c1c] dark:text-[#fca5a5]"
                >
                  {errors.affectedVehicles}
                </p>
              )}
            </div>
          </CardBody>
        </Card>

        {/* Step 3: Description and photo */}
        <Card>
          <StepSectionHeader
            step={3}
            title="Description & Photo"
            subtitle="Add useful details, such as how deep the water is or how much of the road is blocked. A photo is optional."
          />
          <CardBody className="space-y-4">
            <FormField
              id="report-summary"
              label="Description"
              required
              error={errors.hazardSummary}
              hint="Describe the damage and anything other travellers should know."
            >
              <TextArea
                id="report-summary"
                rows={4}
                value={hazardSummary}
                onChange={(e) => {
                  setHazardSummary(e.target.value);
                  if (errors.hazardSummary) {
                    setErrors((p) => ({ ...p, hazardSummary: undefined }));
                  }
                }}
                placeholder="Example: The road next to the culvert has washed away on the east side. Motorcycles can cross slowly but cars cannot."
                hasError={Boolean(errors.hazardSummary)}
              />
            </FormField>

            <div className="space-y-2">
              <span className="block text-sm font-medium text-[#1f2623] dark:text-[#f2efe7]">
                Photo (Optional)
              </span>

              {!photoPreviewUrl ? (
                <label
                  htmlFor="report-photo"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-[#a9bdae] bg-[#faf8f3] px-4 py-6 text-center transition-colors hover:border-[#245b50] hover:bg-[#edf4f2] dark:border-[#374a42] dark:bg-[#1f2b26] dark:hover:border-[#66c4af] dark:hover:bg-[#1a3730]"
                >
                  <Upload
                    className="h-5 w-5 text-[#245b50] dark:text-[#66c4af]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                    Choose a photo from your device
                  </span>
                  <span className="text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                    PNG or JPEG. The photo stays in your browser and is not uploaded.
                  </span>
                  <input
                    id="report-photo"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
              ) : (
                <div className="flex flex-col gap-3 rounded-[6px] border border-[#c7d2ca] bg-[#faf8f3] p-3 sm:flex-row sm:items-center sm:justify-between dark:border-[#374a42] dark:bg-[#1f2b26]">
                  <div className="flex items-center gap-3">
                    <img
                      src={photoPreviewUrl}
                      alt="Preview of the selected road photo"
                      className="h-16 w-24 rounded-[4px] border border-[#c7d2ca] object-cover dark:border-[#374a42]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                        {photoFileName}
                      </p>
                      <p className="text-[11px] text-[#55635d] dark:text-[#9eb3a5]">
                        Attached to this report
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearPhoto}
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </CardBody>
        </Card>

        {/* Step 4: Submit */}
        <Card>
          <StepSectionHeader
            step={4}
            title="Check & Submit"
            subtitle="Your report will be marked as awaiting review until an operator checks it."
          />
          <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#55635d] dark:text-[#9eb3a5]">
              <span>Selected condition:</span>
              <PassabilityBadge status={reportedStatus} compact />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink to={ROUTES.public.map} variant="outline" size="md">
                Cancel
              </ButtonLink>
              <Button
                type="submit"
                variant="accent"
                size="md"
                leftIcon={<AlertTriangle className="h-4 w-4" />}
              >
                Submit Report
              </Button>
            </div>
          </CardBody>
        </Card>
      </form>
    </div>
  );
}
