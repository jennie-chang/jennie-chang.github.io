import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ProjectsPage } from './Projects'
import { projects } from './data'
import './index.css'

import { NotFound } from './components/NotFound'

const path = location.pathname.replace(/(?:\/index\.html|\/)$/, '') || '/'
const known = ['/', '/work', '/project', '/contact'].includes(path)
const project = projects.find(item => path === '/project/' + item.slug)
const catalogue = path === '/projects'
if (!known) document.title = (project?.title ?? (catalogue ? 'Projects' : '404')) + ' — Jennie Chang'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {known ? <App /> : catalogue || project ? <ProjectsPage project={project} /> : <NotFound />}
  </StrictMode>,
)
