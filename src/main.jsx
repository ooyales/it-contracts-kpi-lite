import React from 'react';
import ReactDOM from 'react-dom/client';
import ITContractsKPIDashboard from './ITContractsKPIDashboard';

// Global reset
const style = document.createElement('style');
style.textContent = `
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0a1018; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #2a3a4e; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #3a4a5e; }
`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ITContractsKPIDashboard />
  </React.StrictMode>
);
