import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // pulls in Tailwind — required, not optional

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);