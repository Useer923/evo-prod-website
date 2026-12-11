import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Polices hébergées sur le site : rien n'est demandé à Google
import '@fontsource-variable/montserrat'
import '@fontsource-variable/inter'
import './styles/tokens.css'
import './styles/reset.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)