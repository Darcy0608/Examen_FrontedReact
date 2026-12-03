// main.jsx — PUNTO DE ENTRADA
// Crea la raíz de React dentro de <div id="root"> (index.html).
// Envuelve la app con <BrowserRouter> para habilitar las rutas.
// Importa los estilos globales (CSS puro).

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
