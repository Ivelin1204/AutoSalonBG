import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import App from './App';
import './styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Липсва елемент #root в index.html');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
