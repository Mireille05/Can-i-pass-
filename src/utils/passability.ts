import type {
  PassabilityStatus,
  RoadIncidentReport,
  RoadSegmentSummary,
  VehicleClass,
} from '@/types';

type VehiclePassability = RoadSegmentSummary['vehiclePassability'];

const SEVERITY: Record<Exclude<PassabilityStatus, 'unknown'>, number> = {
  passable: 0,
  caution: 1,
  impassable: 2,
};

/**
 * Condition to display for a report: the operator's verified condition when
 * there is one, otherwise what the traveller originally reported.
 */
export function getIncidentCondition(incident: RoadIncidentReport): PassabilityStatus {
  return incident.verifiedStatus ?? incident.reportedStatus;
}

/**
 * Vehicle statuses after a road's condition is verified.
 *
 * Only information that was actually provided is used:
 * - Assessed vehicles take the verified condition.
 * - Earlier restrictions at least as strict still apply, unless the road improved.
 * - Other vehicles become 'unknown' when the road has changed and nothing was
 *   said about them, rather than keeping an outdated status.
 * - On a passable road, vehicles without a remaining restriction are passable.
 *
 * @param assessedVehicles Vehicles the report covers. Omit when an operator sets
 *   the condition of the whole road, which applies to every vehicle.
 */
export function resolveVehiclePassability(
  segment: Pick<RoadSegmentSummary, 'status' | 'vehiclePassability'>,
  verifiedStatus: PassabilityStatus,
  assessedVehicles?: VehicleClass[]
): VehiclePassability {
  const roadUnchanged = segment.status === verifiedStatus;
  if (roadUnchanged && !assessedVehicles) return segment.vehiclePassability;

  const roadImproved =
    verifiedStatus !== 'unknown' &&
    segment.status !== 'unknown' &&
    SEVERITY[verifiedStatus] < SEVERITY[segment.status];

  const resolve = (vehicle: VehicleClass): PassabilityStatus => {
    if (verifiedStatus === 'unknown') return 'unknown';

    const previous = segment.vehiclePassability[vehicle];
    if (
      !roadImproved &&
      previous !== 'unknown' &&
      SEVERITY[previous] >= SEVERITY[verifiedStatus]
    ) {
      return previous;
    }

    const isAssessed = !assessedVehicles || assessedVehicles.includes(vehicle);
    if (isAssessed || verifiedStatus === 'passable') return verifiedStatus;

    // Not covered by this report: an existing assessment only still holds if the
    // road has not changed, and nothing is passable on an impassable road.
    const stillHolds =
      roadUnchanged && !(verifiedStatus === 'impassable' && previous === 'passable');
    return stillHolds ? previous : 'unknown';
  };

  return {
    pedestrian: resolve('pedestrian'),
    motorcycle: resolve('motorcycle'),
    passenger_car: resolve('passenger_car'),
    four_by_four: resolve('four_by_four'),
    light_truck: resolve('light_truck'),
    heavy_truck: resolve('heavy_truck'),
  };
}
