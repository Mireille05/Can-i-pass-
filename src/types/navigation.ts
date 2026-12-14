import type { LucideIcon } from 'lucide-react';

export type PortalId = 'public' | 'operations';

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  description: string;
  end?: boolean;
}

export interface PlannedModuleSpec {
  id: string;
  portal: PortalId;
  title: string;
  path: string;
  summary: string;
  plannedCapabilities: string[];
  backendDependencies: string[];
}
