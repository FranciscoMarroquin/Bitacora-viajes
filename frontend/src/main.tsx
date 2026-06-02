import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
<<<<<<< HEAD
import './index.css';

=======

// ¡Esta es la línea crítica que recupera tu diseño de Arquitecto! [cite: 102]
import './index.css'; 

>>>>>>> 865c9b3 (fix: importar estilos globales y UI)
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    {/* El enrutador maestro que Cristian necesita para que funcione el AuthContext */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);