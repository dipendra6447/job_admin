/* ============================================
   main.jsx — Entry point
   Import Bootstrap, design system, global styles
   ============================================ */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Bootstrap CSS */
import 'bootstrap/dist/css/bootstrap.min.css';

/* Design system & global styles */
import './styles/variables.css';
import './styles/global.css';

/* App */
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
