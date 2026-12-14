import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  OctagonX,
  type LucideIcon,
} from 'lucide-react';
import type {
  HazardCategory,
  PassabilityStatus,
  VehicleClass,
  VerificationState,
} from '@/types';

export interface PassabilityMeta {
  status: PassabilityStatus;
  label: string;
  shortLabel: string;
  guidance: string;
  icon: LucideIcon;
  badgeClasses: string;
  dotColorClass: string;
  accentBorderClass: string;
  strokeColor: string;
  dashArray?: string;
}

export const PASSABILITY_META: Record<PassabilityStatus, PassabilityMeta> = {
  passable: {
    status: 'passable',
    label: 'Passable',
    shortLabel: 'Passable',
    guidance: 'The road can be used normally by this type of vehicle.',
    icon: CheckCircle2,
    badgeClasses:
      'bg-[#ecfdf3] text-[#14532d] border-[#86efac] dark:bg-[#122d1e] dark:text-[#8ce0ae] dark:border-[#296b46]',
    dotColorClass: 'bg-[#1e7a46]',
    accentBorderClass: 'border-l-[#1e7a46]',
    strokeColor: '#1e7a46',
  },
  caution: {
    status: 'caution',
    label: 'Passable with Caution',
    shortLabel: 'With Caution',
    guidance:
      'Drive slowly. The road is damaged or partly blocked, so check that your vehicle can pass.',
    icon: AlertTriangle,
    badgeClasses:
      'bg-[#fff8eb] text-[#78350f] border-[#f5c372] dark:bg-[#31220d] dark:text-[#f7c779] dark:border-[#7d531b]',
    dotColorClass: 'bg-[#c2781a]',
    accentBorderClass: 'border-l-[#c2781a]',
    strokeColor: '#c2781a',
    dashArray: '10 6',
  },
  impassable: {
    status: 'impassable',
    label: 'Impassable',
    shortLabel: 'Impassable',
    guidance: 'The road is blocked or too dangerous to use. Take another route.',
    icon: OctagonX,
    badgeClasses:
      'bg-[#fef2f2] text-[#7f1d1d] border-[#fca5a5] dark:bg-[#341616] dark:text-[#fca5a5] dark:border-[#822b2b]',
    dotColorClass: 'bg-[#b91c1c]',
    accentBorderClass: 'border-l-[#b91c1c]',
    strokeColor: '#b91c1c',
    dashArray: '4 6',
  },
  unknown: {
    status: 'unknown',
    label: 'Unknown / Not Recently Assessed',
    shortLabel: 'Unknown / Stale',
    guidance: 'There is no recent verified report for this road.',
    icon: HelpCircle,
    badgeClasses:
      'bg-[#f1f5f9] text-[#334155] border-[#cbd5e1] dark:bg-[#1e262a] dark:text-[#cbd5e1] dark:border-[#475569]',
    dotColorClass: 'bg-[#64748b]',
    accentBorderClass: 'border-l-[#64748b]',
    strokeColor: '#64748b',
    dashArray: '2 6',
  },
};

export const VEHICLE_CLASS_LABELS: Record<VehicleClass, string> = {
  pedestrian: 'Pedestrian',
  motorcycle: 'Motorcycle / Moto',
  passenger_car: 'Passenger Car',
  four_by_four: '4x4 / High-Clearance',
  light_truck: 'Light Commercial Truck',
  heavy_truck: 'Heavy Truck',
};

export const HAZARD_CATEGORY_LABELS: Record<HazardCategory, string> = {
  washout: 'Road / Culvert Washout',
  landslide: 'Landslide / Slope Slip',
  deep_mud: 'Deep Mud / Waterlogging',
  bridge_culvert: 'Bridge / Culvert Damage',
  surface_damage: 'Severe Rutting / Potholes',
  obstruction: 'Fallen Tree / Obstruction',
};

export const VERIFICATION_STATE_LABELS: Record<
  VerificationState,
  { label: string; tone: 'neutral' | 'amber' | 'passable' | 'impassable'; note: string }
> = {
  unverified: {
    label: 'Sample: Awaiting Review',
    tone: 'amber',
    note: 'New report that has not been reviewed yet (demo).',
  },
  pending_review: {
    label: 'Sample: Pending Verification',
    tone: 'amber',
    note: 'Waiting for an operator to review it (demo).',
  },
  verified: {
    label: 'Sample: Verified (Demo)',
    tone: 'passable',
    note: 'Verified in this demo only. This is not an official RTDA verification.',
  },
  stale: {
    label: 'Sample: Not Recently Assessed',
    tone: 'neutral',
    note: 'The last report is too old to rely on (demo).',
  },
  rejected: {
    label: 'Sample: Dismissed',
    tone: 'impassable',
    note: 'Dismissed as invalid or duplicate (demo).',
  },
};
