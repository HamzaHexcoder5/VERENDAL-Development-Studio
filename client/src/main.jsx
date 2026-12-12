import { createRoot } from 'react-dom/client';
import './styles/tailwind.css';
import App from './App.jsx';

// No <StrictMode>: the motion kit attaches window-level listeners (wheel, scroll)
// exactly once, the same way the template's inline scripts did.
createRoot(document.getElementById('root')).render(<App />);
