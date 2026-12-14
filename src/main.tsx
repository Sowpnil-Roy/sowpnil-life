import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { migrateLegacyChecklist } from './lib/money';
import { getSettings } from './lib/settings';
import { initVoices } from './lib/speech';
// Design er font (app er bhitore, tai offline eo chole)
import '@fontsource/baloo-da-2/bengali-500.css';
import '@fontsource/baloo-da-2/bengali-600.css';
import '@fontsource/baloo-da-2/bengali-700.css';
import '@fontsource/baloo-da-2/bengali-800.css';
import '@fontsource/baloo-da-2/latin-500.css';
import '@fontsource/baloo-da-2/latin-600.css';
import '@fontsource/baloo-da-2/latin-700.css';
import '@fontsource/baloo-da-2/latin-800.css';
import '@fontsource/black-han-sans/korean-400.css';
import '@fontsource/black-han-sans/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import './index.css';
import './sticker.css';

initVoices();
// Purono "First 30 Days" er tick → Arrival Setup (render er age, jate shob page notun data pay)
migrateLegacyChecklist();
// Theme ager theke boshao, jate dark mode e prothome sada flash na hoy
const theme = getSettings().theme;
if (theme !== 'auto') document.documentElement.dataset.theme = theme;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
