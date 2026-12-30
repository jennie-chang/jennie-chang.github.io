import { asset } from '../asset'
import { projectGroups } from '../data'

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">03 — Selected Projects</div>
            <h2 className="section-title">
              Things I&apos;ve <em>built.</em>
            </h2>
          </div>
          <p className="section-sub" />
        </div>

        {projectGroups.map((group) => (
          <div className="proj-category" key={group.label}>
            <div className="proj-category-label">{group.label}</div>
            <div className="proj-grid">
              {group.projects.map((project) => (
                <div className="proj-card" key={project.title}>
                  <div className={`proj-card-img${project.imageClass ? ` ${project.imageClass}` : ''}`}>
                    <img src={asset(project.image)} alt={project.alt} />
                  </div>
                  <div className="proj-card-body">
                    <span className="project-tag">{project.tag}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    <a href={project.href} className="btn-link proj-btn">
                      View Project <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
