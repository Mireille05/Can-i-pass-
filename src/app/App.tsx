import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@/app/ThemeContext';
import { OperationsDataProvider } from '@/features/operations';
import { appRouter } from './router';

export function App() {
  return (
    <ThemeProvider>
      <OperationsDataProvider>
        <RouterProvider router={appRouter} />
      </OperationsDataProvider>
    </ThemeProvider>
  );
}
