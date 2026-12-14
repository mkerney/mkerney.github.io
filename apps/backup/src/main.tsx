import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRouter } from '@/App';
import { ThemeProvider } from '@/shared/hooks/useTheme';
import { ToastProvider } from '@/shared/hooks/useToast';
import { restoreSpaRoute } from '@/shared/utils/spa-fallback';
import '@/shared/styles/globals.css';

restoreSpaRoute();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <AppRouter />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);
