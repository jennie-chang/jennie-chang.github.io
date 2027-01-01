import { useState } from 'react'
import { Thread } from './components/Thread'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import type { MDXContent } from 'mdx/types'
import { navItems, projects, type Project } from './data'
import { navigate, pathFor } from './scroll'
import { Metric } from './components/Metric'
import { ExternalArrow } from './components/Icons'
import { Comparison } from './Story'
import './projects.css'

const articles = import.meta.glob<MDXContent>('./project/*/index.mdx', { eager: true, import: 'default' })

export function Navigation({ current, home = false }: { current: string; home?: boolean }) {
  return <div className="site-nav"><nav>
    {navItems.map(({ id, label }) => (
      <a key={id} href={id === 'project' ? '/projects' : pathFor(id)}
        onClick={(home || id === 'contact') && id !== 'project' ? event => navigate(event, id) : undefined}
        aria-current={current === id ? 'location' : undefined}>{label}</a>
    ))}
  </nav></div>
}

export function ProjectList({ featured = false }) {
  return (featured ? projects.slice(0, 3) : projects).map(p => (
    <a className="project" key={p.slug} href={'/project/' + p.slug}>
      <div>
        <b><img className="mark" src={`/marks/${p.mark}.png`} alt=""/>{p.title}</b>
        <small><Metric text={p.description}/></small>
      </div>
      <ExternalArrow/>
    </a>
  ))
}

function CaseStudy({ project }: { project: Project }) {
  const Article = articles[`./project/${project.slug}/index.mdx`]
  function Page({ n, end }: { n: number; end?: number }) {
    return <a className="source-page" href={`${project.href}#page=${n}`} target="_blank" rel="noreferrer">
      {end ? `pp. ${n}–${end}` : `p. ${n}`}
    </a>
  }
  function Pages({ slides }: { slides: Record<string, string> }) {
    return <div className="preview-pages">
      {Object.entries(slides).map(([page, caption]) => {
        const src = `/slides/${project.slug}/${page}.jpg`
        return <figure key={page}>
          <a href={src} target="_blank" rel="noreferrer" aria-label={`Enlarge page ${page} — ${caption}`}>
            <img src={src} loading="lazy" width="1440" height="809" alt={caption}/>
          </a>
          <figcaption><Page n={Number(page)}/> · {caption}</figcaption>
        </figure>
      })}
    </div>
  }
  return <article>
    <a href="/projects">← All projects</a>
    <h1><img className="mark" src={`/marks/${project.mark}.png`} alt=""/>{project.title}</h1>
    <p>{project.description}</p>
    <Article components={{ Page, Pages, Comparison }}/>
    {project.href && <div className="actions work-actions"><a href={project.href} download>Download PDF ↓</a></div>}
  </article>
}

export function ProjectsPage({ project }: { project?: Project }) {
  const [current,setCurrent]=useState('project')
  return <>
    <Navigation current={current}/>
    <main className="portfolio" id="top">
      {project ? <CaseStudy project={project}/> : <><Thread catalogue setCurrent={setCurrent}/><h1>All projects<span>.</span></h1><ProjectList/></>}
      <Contact loop={!!project} />
    </main>
    <Footer />
  </>
}
