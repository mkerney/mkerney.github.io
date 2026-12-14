import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/App';
import { ThemeProvider } from '@/hooks/useTheme';
import '@/styles/globals.css';

// Deep links that came back through 404.html carry ?p=<path>. This site is one page,
// so drop the parameter and keep the URL clean.
const params = new URLSearchParams(window.location.search);
if (params.has('p')) {
  window.history.replaceState(null, '', window.location.pathname + window.location.hash);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
