import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './touchTargets.css';

const mountEl = document.getElementById('analytics-root') || document.getElementById('root');
if (mountEl) {
  createRoot(mountEl).render(<App />);
}
