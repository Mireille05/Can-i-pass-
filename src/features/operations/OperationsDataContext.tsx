import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  SAMPLE_INCIDENTS,
  SAMPLE_OPERATIONAL_ACTIVITY,
  SAMPLE_ROAD_SEGMENTS,
} from '@/mock/demonstrationCatalog';
import type {
  ConditionReportDraft,
  OperationalActivityItem,
  PassabilityStatus,
  RoadIncidentReport,
  RoadSegmentSummary,
  VerificationState,
} from '@/types';
import {
  PASSABILITY_META,
  VERIFICATION_STATE_LABELS,
  getIncidentCondition,
  resolveVehiclePassability,
} from '@/utils';

interface OperationsDataContextValue {
  segments: RoadSegmentSummary[];
  /** Every report, including dismissed ones. For the Operations portal. */
  incidents: RoadIncidentReport[];
  /** Reports shown to travellers: everything except dismissed reports. */
  publicIncidents: RoadIncidentReport[];
  activities: OperationalActivityItem[];
  submitReport: (draft: ConditionReportDraft) => RoadIncidentReport;
  updateIncidentVerification: (
    incidentId: string,
    nextState: VerificationState,
    note?: string,
    updatedCondition?: PassabilityStatus
  ) => void;
  updateSegmentStatus: (
    segmentId: string,
    nextStatus: PassabilityStatus,
    note?: string
  ) => void;
}

const OperationsDataContext = createContext<OperationsDataContextValue | null>(null);

/**
 * Holds the roads, reports and activity shared by both portals.
 *
 * There is no backend yet, so everything is kept in React state: it starts from
 * the sample data and is lost when the page is refreshed.
 */
export function OperationsDataProvider({ children }: { children: ReactNode }) {
  const [segments, setSegments] = useState<RoadSegmentSummary[]>(SAMPLE_ROAD_SEGMENTS);
  const [incidents, setIncidents] = useState<RoadIncidentReport[]>(SAMPLE_INCIDENTS);
  const [activities, setActivities] = useState<OperationalActivityItem[]>(
    SAMPLE_OPERATIONAL_ACTIVITY
  );

  const publicIncidents = useMemo(
    () => incidents.filter((inc) => inc.verificationState !== 'rejected'),
    [incidents]
  );

  const submitReport = useCallback((draft: ConditionReportDraft): RoadIncidentReport => {
    const nextNumber = 106 + Math.floor(Math.random() * 800);
    const id = `SAMPLE-INC-${nextNumber}`;
    const coords: [number, number] = draft.coordinates
      ? [draft.coordinates.latitude, draft.coordinates.longitude]
      : [-1.9403, 29.8739];

    const newIncident: RoadIncidentReport = {
      id,
      segmentId: draft.segmentId || 'SAMPLE-UNMAPPED',
      roadName: draft.roadName,
      sampleDistrict: draft.sampleDistrict,
      hazardCategory: draft.hazardCategory,
      reportedStatus: draft.reportedStatus,
      affectedVehicles: draft.affectedVehicles,
      summary: draft.hazardSummary,
      coordinates: coords,
      verificationState: 'unverified',
      reportedAtIso: draft.observedAtIso,
      reportedAtDisplay: 'Sample: Just submitted (session)',
      reporterType: 'Sample Traveller Submission',
      photoFileName: draft.photoFileName,
      photoPreviewUrl: draft.photoPreviewUrl,
      isSampleData: true,
    };

    setIncidents((prev) => [newIncident, ...prev]);

    if (draft.segmentId) {
      setSegments((prev) =>
        prev.map((seg) =>
          seg.id === draft.segmentId
            ? {
                ...seg,
                supportingReportCount: seg.supportingReportCount + 1,
                lastUpdatedDisplay: 'Sample: New report (session)',
              }
            : seg
        )
      );
    }

    setActivities((prev) => [
      {
        id: `ACT-${Date.now()}`,
        timestampDisplay: 'Just now (session)',
        actorRole: 'Public Report Intake (Demo)',
        actionSummary: `Received ${id} for ${draft.roadName}`,
        targetId: id,
        status: draft.reportedStatus,
        isSampleData: true,
      },
      ...prev,
    ]);

    return newIncident;
  }, []);

  const updateIncidentVerification = useCallback(
    (
      incidentId: string,
      nextState: VerificationState,
      note?: string,
      updatedCondition?: PassabilityStatus
    ) => {
      const targetIncident = incidents.find((inc) => inc.id === incidentId);
      if (!targetIncident) return;

      const verifiedStatus =
        nextState === 'verified'
          ? (updatedCondition ?? getIncidentCondition(targetIncident))
          : undefined;

      setIncidents((prev) =>
        prev.map((inc) =>
          inc.id === incidentId
            ? {
                ...inc,
                verificationState: nextState,
                verifiedStatus,
                verificationNote: note?.trim() || inc.verificationNote,
              }
            : inc
        )
      );

      if (verifiedStatus && targetIncident.segmentId !== 'SAMPLE-UNMAPPED') {
        setSegments((prev) =>
          prev.map((seg) =>
            seg.id === targetIncident.segmentId
              ? {
                  ...seg,
                  status: verifiedStatus,
                  verificationState: 'verified',
                  vehiclePassability: resolveVehiclePassability(
                    seg,
                    verifiedStatus,
                    targetIncident.affectedVehicles
                  ),
                  // Never leave a description that contradicts the verified condition
                  reportedConditionSummary:
                    verifiedStatus === targetIncident.reportedStatus
                      ? targetIncident.summary
                      : note?.trim() ||
                        `Sample note: Operations reviewed ${incidentId} and confirmed this road as "${PASSABILITY_META[verifiedStatus].label}".`,
                  lastUpdatedDisplay: 'Sample: Verified in session',
                }
              : seg
          )
        );
      }

      const stateLabel = VERIFICATION_STATE_LABELS[nextState].label;
      setActivities((prev) => [
        {
          id: `ACT-${Date.now()}`,
          timestampDisplay: 'Just now (session)',
          actorRole: 'Operations Verifier (Demo)',
          actionSummary: `Updated ${incidentId} to ${stateLabel}`,
          targetId: incidentId,
          status: verifiedStatus ?? targetIncident.reportedStatus,
          isSampleData: true,
        },
        ...prev,
      ]);
    },
    [incidents]
  );

  const updateSegmentStatus = useCallback(
    (segmentId: string, nextStatus: PassabilityStatus, note?: string) => {
      setSegments((prev) =>
        prev.map((seg) =>
          seg.id === segmentId
            ? {
                ...seg,
                status: nextStatus,
                verificationState: 'verified',
                vehiclePassability: resolveVehiclePassability(seg, nextStatus),
                reportedConditionSummary:
                  note?.trim() ||
                  (seg.status === nextStatus
                    ? seg.reportedConditionSummary
                    : `Sample note: Operations set this road to "${PASSABILITY_META[nextStatus].label}". No further details were recorded.`),
                lastUpdatedDisplay: 'Sample: Updated in session',
              }
            : seg
        )
      );

      const statusLabel = PASSABILITY_META[nextStatus].label;
      setActivities((prev) => [
        {
          id: `ACT-${Date.now()}`,
          timestampDisplay: 'Just now (session)',
          actorRole: 'Operations Status Update (Demo)',
          actionSummary: `Updated ${segmentId} road condition to ${statusLabel}`,
          targetId: segmentId,
          status: nextStatus,
          isSampleData: true,
        },
        ...prev,
      ]);
    },
    []
  );

  return (
    <OperationsDataContext.Provider
      value={{
        segments,
        incidents,
        publicIncidents,
        activities,
        submitReport,
        updateIncidentVerification,
        updateSegmentStatus,
      }}
    >
      {children}
    </OperationsDataContext.Provider>
  );
}

export function useOperationsData(): OperationsDataContextValue {
  const ctx = useContext(OperationsDataContext);
  if (!ctx) {
    throw new Error('useOperationsData must be used inside OperationsDataProvider');
  }
  return ctx;
}
