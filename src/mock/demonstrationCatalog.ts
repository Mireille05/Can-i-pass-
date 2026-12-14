import type {
  OperationalActivityItem,
  PlannedModuleSpec,
  RoadIncidentReport,
  RoadSegmentSummary,
  VehicleClass,
} from '@/types';

/**
 * Sample data for the prototype.
 *
 * Everything in this file is made up for demonstration. The road names, IDs,
 * reports and conditions are not real and do not come from RTDA.
 */

export interface VehicleGuidanceItem {
  vehicleClass: VehicleClass;
  label: string;
  clearanceNote: string;
}

export const SAMPLE_VEHICLE_CLASSES: VehicleGuidanceItem[] = [
  {
    vehicleClass: 'pedestrian',
    label: 'Pedestrian',
    clearanceNote:
      'Can use footpaths and narrow shoulders; affected by flooding and washed-out bridges.',
  },
  {
    vehicleClass: 'motorcycle',
    label: 'Motorcycle / Moto',
    clearanceNote:
      'Affected by deep mud, loose gravel and steep ruts.',
  },
  {
    vehicleClass: 'passenger_car',
    label: 'Passenger Car',
    clearanceNote:
      'Standard ground clearance; affected by ruts, potholes and standing water.',
  },
  {
    vehicleClass: 'four_by_four',
    label: '4x4 / High-Clearance',
    clearanceNote:
      'Better grip and ground clearance; still blocked if a bridge or culvert fails.',
  },
  {
    vehicleClass: 'light_truck',
    label: 'Light Commercial Truck',
    clearanceNote:
      'Carries market goods; affected by soft shoulders and weight limits on bridges.',
  },
  {
    vehicleClass: 'heavy_truck',
    label: 'Heavy Truck',
    clearanceNote:
      'Needs a firm surface, full road width and a bridge that can carry its weight.',
  },
];

export const SAMPLE_ROAD_SEGMENTS: RoadSegmentSummary[] = [
  {
    id: 'SAMPLE-SEG-01',
    name: 'Sample Ridge Feeder Corridor 01',
    sampleDistrict: 'Sample Zone: North Highlands',
    corridorContext: 'Highland Agricultural Link (Illustrative)',
    surfaceType: 'Compacted laterite (sample)',
    lengthKm: 8.4,
    status: 'passable',
    reportedConditionSummary:
      'Sample note: Dry, compacted surface with working side drains; all vehicles can pass normally.',
    verificationState: 'verified',
    lastUpdatedIso: '2026-12-10T14:30:00Z',
    lastUpdatedDisplay: 'Sample: 2 hours ago',
    supportingReportCount: 3,
    isSampleData: true,
    coordinates: [
      [-1.565, 29.625],
      [-1.592, 29.662],
      [-1.621, 29.698],
      [-1.648, 29.731],
    ],
    vehiclePassability: {
      pedestrian: 'passable',
      motorcycle: 'passable',
      passenger_car: 'passable',
      four_by_four: 'passable',
      light_truck: 'passable',
      heavy_truck: 'passable',
    },
  },
  {
    id: 'SAMPLE-SEG-02',
    name: 'Sample Valley Crossing Link 02',
    sampleDistrict: 'Sample Zone: Central-West Slope',
    corridorContext: 'Steep Clay Gradient (Illustrative)',
    surfaceType: 'Gravel & clay mix (sample)',
    lengthKm: 6.1,
    status: 'caution',
    reportedConditionSummary:
      'Sample note: Ruts and wet clay on the slope after rain; passable for motorcycles and 4x4, caution for standard cars, blocked for heavy trucks.',
    verificationState: 'pending_review',
    lastUpdatedIso: '2026-12-10T13:15:00Z',
    lastUpdatedDisplay: 'Sample: 3 hours ago',
    supportingReportCount: 2,
    isSampleData: true,
    coordinates: [
      [-1.835, 29.52],
      [-1.868, 29.568],
      [-1.894, 29.615],
      [-1.915, 29.658],
    ],
    vehiclePassability: {
      pedestrian: 'passable',
      motorcycle: 'passable',
      passenger_car: 'caution',
      four_by_four: 'passable',
      light_truck: 'caution',
      heavy_truck: 'impassable',
    },
  },
  {
    id: 'SAMPLE-SEG-03',
    name: 'Sample Culvert Approach 03',
    sampleDistrict: 'Sample Zone: Southern Stream Basin',
    corridorContext: 'Stream Crossing Approach (Illustrative)',
    surfaceType: 'Unpaved earth & timber deck (sample)',
    lengthKm: 4.7,
    status: 'impassable',
    reportedConditionSummary:
      'Sample note: Culvert washed out; vehicles cannot cross, and pedestrians can only use the footbridge.',
    verificationState: 'verified',
    lastUpdatedIso: '2026-12-10T15:45:00Z',
    lastUpdatedDisplay: 'Sample: 50 minutes ago',
    supportingReportCount: 4,
    isSampleData: true,
    coordinates: [
      [-2.245, 29.71],
      [-2.275, 29.748],
      [-2.304, 29.782],
      [-2.328, 29.815],
    ],
    vehiclePassability: {
      pedestrian: 'caution',
      motorcycle: 'impassable',
      passenger_car: 'impassable',
      four_by_four: 'impassable',
      light_truck: 'impassable',
      heavy_truck: 'impassable',
    },
  },
  {
    id: 'SAMPLE-SEG-04',
    name: 'Sample Market Access Spur 04',
    sampleDistrict: 'Sample Zone: Central Plateau',
    corridorContext: 'Market Connector Spur (Illustrative)',
    surfaceType: 'Stone-pitched feeder (sample)',
    lengthKm: 5.3,
    status: 'passable',
    reportedConditionSummary:
      'Sample note: Stone-paved slope is firm and clear; slight erosion at the edge does not block light vehicles.',
    verificationState: 'verified',
    lastUpdatedIso: '2026-12-10T12:00:00Z',
    lastUpdatedDisplay: 'Sample: 4 hours ago',
    supportingReportCount: 2,
    isSampleData: true,
    coordinates: [
      [-1.965, 29.915],
      [-1.992, 29.958],
      [-2.022, 30.002],
      [-2.045, 30.041],
    ],
    vehiclePassability: {
      pedestrian: 'passable',
      motorcycle: 'passable',
      passenger_car: 'passable',
      four_by_four: 'passable',
      light_truck: 'passable',
      heavy_truck: 'caution',
    },
  },
  {
    id: 'SAMPLE-SEG-05',
    name: 'Sample Eastern Savanna Track 05',
    sampleDistrict: 'Sample Zone: Eastern Lowlands',
    corridorContext: 'Rural Track Connector (Illustrative)',
    surfaceType: 'Graded earth (sample)',
    lengthKm: 11.2,
    status: 'unknown',
    reportedConditionSummary:
      'Sample note: The last report is too old to rely on; the condition is unknown until the road is checked again.',
    verificationState: 'stale',
    lastUpdatedIso: '2026-12-05T14:00:00Z',
    lastUpdatedDisplay: 'Sample: 5 days ago (stale)',
    supportingReportCount: 1,
    isSampleData: true,
    coordinates: [
      [-1.815, 30.295],
      [-1.845, 30.352],
      [-1.878, 30.405],
      [-1.908, 30.455],
    ],
    vehiclePassability: {
      pedestrian: 'unknown',
      motorcycle: 'unknown',
      passenger_car: 'unknown',
      four_by_four: 'unknown',
      light_truck: 'unknown',
      heavy_truck: 'unknown',
    },
  },
  {
    id: 'SAMPLE-SEG-06',
    name: 'Sample Escarpment Connector 06',
    sampleDistrict: 'Sample Zone: Western Escarpment',
    corridorContext: 'Escarpment Ridge Road (Illustrative)',
    surfaceType: 'Laterite & drainage bars (sample)',
    lengthKm: 7.5,
    status: 'caution',
    reportedConditionSummary:
      'Sample note: Only one narrow lane is open past a small landslide; light vehicles can pass with caution, but heavy trucks are restricted.',
    verificationState: 'pending_review',
    lastUpdatedIso: '2026-12-10T14:05:00Z',
    lastUpdatedDisplay: 'Sample: 2 hours ago',
    supportingReportCount: 2,
    isSampleData: true,
    coordinates: [
      [-2.045, 29.312],
      [-2.074, 29.345],
      [-2.105, 29.378],
      [-2.132, 29.406],
    ],
    vehiclePassability: {
      pedestrian: 'passable',
      motorcycle: 'passable',
      passenger_car: 'caution',
      four_by_four: 'caution',
      light_truck: 'impassable',
      heavy_truck: 'impassable',
    },
  },
  {
    id: 'SAMPLE-SEG-07',
    name: 'Sample North-East Agricultural Link 07',
    sampleDistrict: 'Sample Zone: North-East Hills',
    corridorContext: 'Cooperative Transport Link (Illustrative)',
    surfaceType: 'Compacted gravel (sample)',
    lengthKm: 9.0,
    status: 'passable',
    reportedConditionSummary:
      'Sample note: Smooth, compacted gravel; open to all vehicles.',
    verificationState: 'verified',
    lastUpdatedIso: '2026-12-10T15:10:00Z',
    lastUpdatedDisplay: 'Sample: 1 hour ago',
    supportingReportCount: 2,
    isSampleData: true,
    coordinates: [
      [-1.535, 30.12],
      [-1.568, 30.165],
      [-1.598, 30.208],
      [-1.622, 30.245],
    ],
    vehiclePassability: {
      pedestrian: 'passable',
      motorcycle: 'passable',
      passenger_car: 'passable',
      four_by_four: 'passable',
      light_truck: 'passable',
      heavy_truck: 'passable',
    },
  },
];

export const SAMPLE_INCIDENTS: RoadIncidentReport[] = [
  {
    id: 'SAMPLE-INC-101',
    segmentId: 'SAMPLE-SEG-03',
    roadName: 'Sample Culvert Approach 03',
    sampleDistrict: 'Sample Zone: Southern Stream Basin',
    hazardCategory: 'washout',
    reportedStatus: 'impassable',
    affectedVehicles: ['motorcycle', 'passenger_car', 'four_by_four', 'light_truck', 'heavy_truck'],
    summary:
      'Sample report: The embankment next to the culvert was washed away by overnight rain; vehicles cannot cross.',
    coordinates: [-2.288, 29.764],
    verificationState: 'verified',
    reportedAtIso: '2026-12-10T15:45:00Z',
    reportedAtDisplay: 'Sample: 50 mins ago',
    reporterType: 'Sample Community Reporter',
    isSampleData: true,
    verificationNote: 'Sample review note: Confirmed by 2 sample reports.',
  },
  {
    id: 'SAMPLE-INC-102',
    segmentId: 'SAMPLE-SEG-02',
    roadName: 'Sample Valley Crossing Link 02',
    sampleDistrict: 'Sample Zone: Central-West Slope',
    hazardCategory: 'deep_mud',
    reportedStatus: 'caution',
    affectedVehicles: ['passenger_car', 'light_truck', 'heavy_truck'],
    summary:
      'Sample report: Wet clay on the uphill bend is making two-wheel-drive vehicles slip.',
    coordinates: [-1.874, 29.582],
    verificationState: 'pending_review',
    reportedAtIso: '2026-12-10T13:15:00Z',
    reportedAtDisplay: 'Sample: 3 hours ago',
    reporterType: 'Sample Transport Operator',
    isSampleData: true,
  },
  {
    id: 'SAMPLE-INC-103',
    segmentId: 'SAMPLE-SEG-06',
    roadName: 'Sample Escarpment Connector 06',
    sampleDistrict: 'Sample Zone: Western Escarpment',
    hazardCategory: 'landslide',
    reportedStatus: 'caution',
    affectedVehicles: ['light_truck', 'heavy_truck'],
    summary:
      'Sample report: A small landslide has narrowed the road to one lane; heavy vehicles are blocked.',
    coordinates: [-2.089, 29.362],
    verificationState: 'unverified',
    reportedAtIso: '2026-12-10T14:05:00Z',
    reportedAtDisplay: 'Sample: 2 hours ago',
    reporterType: 'Sample Moto Rider',
    isSampleData: true,
  },
  {
    id: 'SAMPLE-INC-104',
    segmentId: 'SAMPLE-SEG-04',
    roadName: 'Sample Market Access Spur 04',
    sampleDistrict: 'Sample Zone: Central Plateau',
    hazardCategory: 'surface_damage',
    reportedStatus: 'passable',
    affectedVehicles: ['heavy_truck'],
    summary:
      'Sample report: Some stones at the road edge have moved near the ditch; normal traffic is not affected.',
    coordinates: [-2.006, 29.98],
    verificationState: 'verified',
    reportedAtIso: '2026-12-10T12:00:00Z',
    reportedAtDisplay: 'Sample: 4 hours ago',
    reporterType: 'Sample Field Observer',
    isSampleData: true,
    verificationNote: 'Sample review note: Light vehicles can pass normally.',
  },
  {
    id: 'SAMPLE-INC-105',
    segmentId: 'SAMPLE-SEG-05',
    roadName: 'Sample Eastern Savanna Track 05',
    sampleDistrict: 'Sample Zone: Eastern Lowlands',
    hazardCategory: 'bridge_culvert',
    reportedStatus: 'unknown',
    affectedVehicles: ['passenger_car', 'light_truck', 'heavy_truck'],
    summary:
      'Sample report: An earlier report of wear on the timber deck is now out of date and needs checking again.',
    coordinates: [-1.862, 30.378],
    verificationState: 'stale',
    reportedAtIso: '2026-12-05T14:00:00Z',
    reportedAtDisplay: 'Sample: 5 days ago',
    reporterType: 'Sample Community Reporter',
    isSampleData: true,
  },
];

export const SAMPLE_OPERATIONAL_ACTIVITY: OperationalActivityItem[] = [
  {
    id: 'ACT-01',
    timestampDisplay: 'Sample: 50 mins ago',
    actorRole: 'Sample Verifier',
    actionSummary: 'Marked SAMPLE-INC-101 as Verified (Demo) on Sample Culvert Approach 03',
    targetId: 'SAMPLE-INC-101',
    status: 'impassable',
    isSampleData: true,
  },
  {
    id: 'ACT-02',
    timestampDisplay: 'Sample: 2 hours ago',
    actorRole: 'Sample Report Intake',
    actionSummary: 'Received landslide report SAMPLE-INC-103 on Sample Escarpment Connector 06',
    targetId: 'SAMPLE-INC-103',
    status: 'caution',
    isSampleData: true,
  },
  {
    id: 'ACT-03',
    timestampDisplay: 'Sample: 3 hours ago',
    actorRole: 'Sample Reviewer',
    actionSummary: 'Queued SAMPLE-INC-102 for review (wet clay and ruts)',
    targetId: 'SAMPLE-INC-102',
    status: 'caution',
    isSampleData: true,
  },
  {
    id: 'ACT-04',
    timestampDisplay: 'Sample: 4 hours ago',
    actorRole: 'Sample Verifier',
    actionSummary: 'Confirmed the road is passable on Sample Market Access Spur 04',
    targetId: 'SAMPLE-INC-104',
    status: 'passable',
    isSampleData: true,
  },
];

export const PLANNED_MODULES: Record<string, PlannedModuleSpec> = {
  'public-routes': {
    id: 'public-routes',
    portal: 'public',
    title: 'Alternative Routes',
    path: '/routes',
    summary:
      'Will suggest other routes when a feeder road is blocked or unsuitable for the chosen vehicle.',
    plannedCapabilities: [
      'Compare routes between two places for a chosen vehicle type',
      'Avoid roads marked Impassable or Passable with Caution',
      'Show how recent the reports are along each route',
    ],
    backendDependencies: [
      'PostGIS and pgRouting road network that uses the current passability of each road',
      'Spring Boot endpoint that calculates routes',
    ],
  },
  'public-alerts': {
    id: 'public-alerts',
    portal: 'public',
    title: 'Road Condition Alerts',
    path: '/alerts',
    summary:
      'Will notify travellers when the verified condition of a road changes.',
    plannedCapabilities: [
      'List of verified condition changes and road closures',
      'Filters for area, severity and affected vehicles',
      'Options for travellers and transport operators to choose which alerts they receive',
    ],
    backendDependencies: [
      'Spring Boot API for alert subscriptions and sending notifications',
      'An event raised when the verification state of a report changes',
    ],
  },
  'ops-network': {
    id: 'ops-network',
    portal: 'operations',
    title: 'Road Network Inventory',
    path: '/ops/network',
    summary:
      'Will list the feeder roads in the system with their surface types, bridges and culverts.',
    plannedCapabilities: [
      'Register of road segments with their map geometry',
      'Surface type, drainage structures and important roads',
      'Current condition and when it was last checked',
    ],
    backendDependencies: [
      'PostGIS road network dataset and an API for managing road segments',
    ],
  },
  'ops-access-impact': {
    id: 'ops-access-impact',
    portal: 'operations',
    title: 'Community Access Impact',
    path: '/ops/access-impact',
    summary:
      'Will show which communities lose access to schools, health facilities and markets when a road is blocked.',
    plannedCapabilities: [
      'Find the facilities that cannot be reached because of impassable roads',
      'Help set repair priorities by facility type and how long access is lost',
      'Export summaries for maintenance planning',
    ],
    backendDependencies: [
      'PostGIS facility locations and queries for which roads reach them',
    ],
  },
  'ops-handover': {
    id: 'ops-handover',
    portal: 'operations',
    title: 'Defect Handover to Engineers',
    path: '/ops/handover',
    summary:
      'Will send verified road defects to the responsible engineers and track the repairs.',
    plannedCapabilities: [
      'Create a defect record with location, severity and photos',
      'Assign the defect to an engineering team',
      'Track the repair and update the road condition when it is finished',
    ],
    backendDependencies: [
      'Spring Boot API for defects and assignments',
    ],
  },
  'ops-analytics': {
    id: 'ops-analytics',
    portal: 'operations',
    title: 'Operations Analytics',
    path: '/ops/analytics',
    summary:
      'Will show how long reviews take, when roads are most often blocked and how quickly defects are fixed.',
    plannedCapabilities: [
      'Average review time and age of reports',
      'How often each road is blocked and how long repairs take',
      'Export reports that compare time periods',
    ],
    backendDependencies: [
      'Spring Boot statistics endpoints using PostgreSQL data',
    ],
  },
  'ops-users': {
    id: 'ops-users',
    portal: 'operations',
    title: 'User & Role Management',
    path: '/ops/users',
    summary:
      'Will let administrators manage staff accounts and what each role can do.',
    plannedCapabilities: [
      'Roles for Verifier, Engineer, Manager and Administrator',
      'Assign staff to the areas they cover',
      'Create and disable accounts, and end active sessions',
    ],
    backendDependencies: [
      'Spring Boot login, role-based access control and user API',
    ],
  },
  'ops-audit-logs': {
    id: 'ops-audit-logs',
    portal: 'operations',
    title: 'System Audit Logs',
    path: '/ops/audit-logs',
    summary:
      'Will keep a permanent record of reviews, condition changes, handovers and administrator actions.',
    plannedCapabilities: [
      'Log of who changed what, and when',
      'Filters for page, action, role and road',
      'Export for managers',
    ],
    backendDependencies: [
      'PostgreSQL audit table that only allows new entries, and an API to search it',
    ],
  },
};
