import React from 'react';
import ReactDOM from 'react-dom/client';

import './styles/globals.css';
import { SymbolInfoProvider } from './contexts/symbol-info-context/index.tsx';
import App from './App.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SymbolInfoProvider>
      <App />
    </SymbolInfoProvider>
  </React.StrictMode>,
);
