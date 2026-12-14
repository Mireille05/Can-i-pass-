import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  CheckSquare,
  ClipboardList,
  Compass,
  FileSearch,
  Home,
  Info,
  Layers,
  Map as MapIcon,
  Network,
  Route,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import type { NavItemConfig } from '@/types';

/**
 * Route paths and navigation items for both portals.
 */
export const ROUTES = {
  public: {
    home: '/',
    map: '/map',
    report: '/report',
    routes: '/routes',
    alerts: '/alerts',
    about: '/about',
  },
  operations: {
    overview: '/ops',
    network: '/ops/network',
    reports: '/ops/reports',
    verification: '/ops/verification',
    map: '/ops/map',
    accessImpact: '/ops/access-impact',
    handover: '/ops/handover',
    analytics: '/ops/analytics',
    users: '/ops/users',
    auditLogs: '/ops/audit-logs',
  },
} as const;

export const PUBLIC_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'public-home',
    label: 'Home',
    path: ROUTES.public.home,
    icon: Home,
    description: 'Road status summary and map',
    end: true,
  },
  {
    id: 'public-map',
    label: 'Explore Roads',
    path: ROUTES.public.map,
    icon: MapIcon,
    description: 'Road list and map with filters and road details',
  },
  {
    id: 'public-report',
    label: 'Report an Issue',
    path: ROUTES.public.report,
    icon: AlertTriangle,
    description: 'Report a road condition or hazard',
  },
  {
    id: 'public-routes',
    label: 'Alternative Routes',
    path: ROUTES.public.routes,
    icon: Route,
    description: 'Find a way around blocked roads (planned)',
  },
  {
    id: 'public-alerts',
    label: 'Alerts',
    path: ROUTES.public.alerts,
    icon: Bell,
    description: 'Notices about road condition changes (planned)',
  },
  {
    id: 'public-about',
    label: 'About',
    path: ROUTES.public.about,
    icon: Info,
    description: 'What Can I Pass? does and who it is for',
  },
];

export const OPERATIONS_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'ops-overview',
    label: 'Overview',
    path: ROUTES.operations.overview,
    icon: Activity,
    description: 'Report counts, recent activity and road status summary',
    end: true,
  },
  {
    id: 'ops-network',
    label: 'Road Network',
    path: ROUTES.operations.network,
    icon: Network,
    description: 'List of feeder roads and their details',
  },
  {
    id: 'ops-reports',
    label: 'Reports',
    path: ROUTES.operations.reports,
    icon: ClipboardList,
    description: 'View and review road condition reports',
  },
  {
    id: 'ops-verification',
    label: 'Verification',
    path: ROUTES.operations.verification,
    icon: CheckSquare,
    description: 'Review reports that are waiting for verification',
  },
  {
    id: 'ops-map',
    label: 'Monitoring Map',
    path: ROUTES.operations.map,
    icon: Layers,
    description: 'Map of roads and reported incidents',
  },
  {
    id: 'ops-access-impact',
    label: 'Access Impact',
    path: ROUTES.operations.accessImpact,
    icon: Compass,
    description: 'Communities cut off from schools, clinics and markets',
  },
  {
    id: 'ops-handover',
    label: 'Defect Handover',
    path: ROUTES.operations.handover,
    icon: Wrench,
    description: 'Send verified road defects to engineers',
  },
  {
    id: 'ops-analytics',
    label: 'Analytics',
    path: ROUTES.operations.analytics,
    icon: BarChart3,
    description: 'Report statistics and trends',
  },
  {
    id: 'ops-users',
    label: 'User Management',
    path: ROUTES.operations.users,
    icon: Users,
    description: 'Staff accounts and roles',
  },
  {
    id: 'ops-audit-logs',
    label: 'Audit Logs',
    path: ROUTES.operations.auditLogs,
    icon: FileSearch,
    description: 'History of reviews and system changes',
  },
];

export const PORTAL_LABELS = {
  public: {
    name: 'Traveller Portal',
    shortName: 'Traveller',
    badge: 'Public Portal',
    icon: Compass,
  },
  operations: {
    name: 'Operations Portal',
    shortName: 'Operations',
    badge: 'Operations (Demo)',
    icon: ShieldCheck,
  },
} as const;
