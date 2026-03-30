import React from 'react';
import ReactDOM from 'react-dom/client';

import './styles/index.css';
import './i18n';

import { Router } from './app/router';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root container not found');
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>,
);
