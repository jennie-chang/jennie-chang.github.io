import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

import { NotFound } from './components/NotFound'

const path = location.pathname.replace(/(?:\/index\.html|\/)$/, '') || '/'
const known = ['/', '/work', '/project', '/contact'].includes(path)
if (!known) document.title = '404 — Jennie Chang'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {known ? <App /> : <NotFound />}
  </StrictMode>,
)
