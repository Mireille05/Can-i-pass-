import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { OperationsLayout, TravellerLayout } from '@/layouts';
import { OperationsMonitoringMapPage } from '@/pages/operations/OperationsMonitoringMapPage';
import { OperationsOverviewPage } from '@/pages/operations/OperationsOverviewPage';
import { OperationsReportsPage } from '@/pages/operations/OperationsReportsPage';
import { AboutPage } from '@/pages/public/AboutPage';
import { ExploreRoadsPage } from '@/pages/public/ExploreRoadsPage';
import { LandingPage } from '@/pages/public/LandingPage';
import { ReportIssuePage } from '@/pages/public/ReportIssuePage';
import { ModulePlaceholderPage } from '@/pages/shared/ModulePlaceholderPage';
import { NotFoundPage } from '@/pages/shared/NotFoundPage';

export const appRouter = createBrowserRouter([
  {
    path: ROUTES.public.home,
    element: <TravellerLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'map',
        element: <ExploreRoadsPage />,
      },
      {
        path: 'report',
        element: <ReportIssuePage />,
      },
      {
        path: 'routes',
        element: <ModulePlaceholderPage moduleId="public-routes" />,
      },
      {
        path: 'alerts',
        element: <ModulePlaceholderPage moduleId="public-alerts" />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
  {
    path: ROUTES.operations.overview,
    element: <OperationsLayout />,
    children: [
      {
        index: true,
        element: <OperationsOverviewPage />,
      },
      {
        path: 'network',
        element: <ModulePlaceholderPage moduleId="ops-network" />,
      },
      {
        path: 'reports',
        element: <OperationsReportsPage key="all" mode="all" />,
      },
      {
        path: 'verification',
        element: <OperationsReportsPage key="verification" mode="verification" />,
      },
      {
        path: 'map',
        element: <OperationsMonitoringMapPage />,
      },
      {
        path: 'access-impact',
        element: <ModulePlaceholderPage moduleId="ops-access-impact" />,
      },
      {
        path: 'handover',
        element: <ModulePlaceholderPage moduleId="ops-handover" />,
      },
      {
        path: 'analytics',
        element: <ModulePlaceholderPage moduleId="ops-analytics" />,
      },
      {
        path: 'users',
        element: <ModulePlaceholderPage moduleId="ops-users" />,
      },
      {
        path: 'audit-logs',
        element: <ModulePlaceholderPage moduleId="ops-audit-logs" />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
