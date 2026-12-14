// Utilisé seulement au build, par scripts/prerender.js
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export const render = route => renderToString(
  <StaticRouter location={route}>
    <App />
  </StaticRouter>
)
