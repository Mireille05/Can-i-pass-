/**
 * Main data types: roads, reports and passability statuses.
 * The planned backend is expected to use the same structure.
 */

export type PassabilityStatus = 'passable' | 'caution' | 'impassable' | 'unknown';

export type VehicleClass =
  | 'pedestrian'
  | 'motorcycle'
  | 'passenger_car'
  | 'four_by_four'
  | 'light_truck'
  | 'heavy_truck';

export type VehicleFilterValue = VehicleClass | 'all';

export type VerificationState =
  | 'unverified'
  | 'pending_review'
  | 'verified'
  | 'stale'
  | 'rejected';

export type HazardCategory =
  | 'washout'
  | 'landslide'
  | 'deep_mud'
  | 'bridge_culvert'
  | 'surface_damage'
  | 'obstruction';

export interface GeoCoordinate {
  latitude: number;
  longitude: number;
}

export interface RoadSegmentSummary {
  id: string;
  name: string;
  sampleDistrict: string;
  corridorContext: string;
  surfaceType: string;
  lengthKm: number;
  status: PassabilityStatus;
  reportedConditionSummary: string;
  verificationState: VerificationState;
  lastUpdatedIso: string | null;
  lastUpdatedDisplay: string;
  supportingReportCount: number;
  isSampleData: boolean;
  coordinates: [number, number][];
  vehiclePassability: Record<VehicleClass, PassabilityStatus>;
}

export interface RoadIncidentReport {
  id: string;
  segmentId: string;
  roadName: string;
  sampleDistrict: string;
  hazardCategory: HazardCategory;
  /** What the traveller reported. Kept as evidence; never overwritten by a review. */
  reportedStatus: PassabilityStatus;
  /** Condition confirmed by an operator. Only set while the report is verified. */
  verifiedStatus?: PassabilityStatus;
  affectedVehicles: VehicleClass[];
  summary: string;
  coordinates: [number, number];
  verificationState: VerificationState;
  reportedAtIso: string;
  reportedAtDisplay: string;
  reporterType: string;
  photoPreviewUrl?: string;
  photoFileName?: string;
  isSampleData: boolean;
  verificationNote?: string;
}

export interface OperationalActivityItem {
  id: string;
  timestampDisplay: string;
  actorRole: string;
  actionSummary: string;
  targetId: string;
  status?: PassabilityStatus;
  isSampleData: boolean;
}

export interface ConditionReportDraft {
  segmentId?: string;
  roadName: string;
  sampleDistrict: string;
  coordinates?: GeoCoordinate;
  hazardCategory: HazardCategory;
  reportedStatus: PassabilityStatus;
  affectedVehicles: VehicleClass[];
  hazardSummary: string;
  observedAtIso: string;
  photoFileName?: string;
  photoPreviewUrl?: string;
}
