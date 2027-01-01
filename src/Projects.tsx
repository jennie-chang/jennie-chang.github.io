import { ActionButton } from './components/ActionButton'
import { LogoSticker } from './components/LogoSticker'
import { PageLayout } from './components/PageLayout'
import type { MDXContent } from 'mdx/types'
import { projects, type Project } from './data'
import { Metric } from './components/Metric'
import { ExternalArrow } from './components/Icons'
import { Comparison } from './Story'
import './projects.css'

const articles = import.meta.glob<MDXContent>('./project/*/index.mdx', { eager: true, import: 'default' })

export function ProjectList({ featured = false }) {
  return (featured ? projects.slice(0, 3) : projects).map(p => (
    <a className="project" key={p.slug} href={'/project/' + p.slug}>
      <div>
        <b><LogoSticker mark={p.mark}/>{p.title}</b>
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
    <h1><LogoSticker mark={project.mark}/>{project.title}</h1>
    <p>{project.description}</p>
    <Article components={{ Page, Pages, Comparison }}/>
    {project.href && <div className="actions work-actions"><ActionButton href={project.href} download>Download PDF</ActionButton></div>}
  </article>
}

export function ProjectsPage({ project }: { project?: Project }) {
  return <PageLayout>
    {project ? <CaseStudy project={project}/> : <><h1>All projects<span>.</span></h1><ProjectList/></>}
  </PageLayout>
}
