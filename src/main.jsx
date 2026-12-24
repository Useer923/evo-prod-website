import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Polices hébergées sur le site : rien n'est demandé à Google
import '@fontsource-variable/montserrat'
import '@fontsource-variable/inter'
import './styles/tokens.css'
import './styles/reset.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Page prérendue : React la reprend telle quelle. Sinon (développement, ou adresse inconnue
// servie avec le HTML de l'accueil), il la construit de zéro.
if (root.dataset.route === (location.pathname.replace(/\/+$/, '') || '/')) hydrateRoot(root, app)
else createRoot(root).render(app)
