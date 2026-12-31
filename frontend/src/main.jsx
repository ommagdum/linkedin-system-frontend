import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fontsource/geist-mono/500.css";
import "@fontsource/instrument-serif/400-italic.css";
import { AppProviders } from './app/providers';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProviders>
          <App />
    </AppProviders>
  </StrictMode>,
)
