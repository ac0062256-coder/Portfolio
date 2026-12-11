import { projects } from '../data/portfolio'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">Projects</span>
          <h2 className="section__title">Projects presented with clearer business value and technical ownership.</h2>
        </div>
        <p className="section__lead">
          Each project card highlights the problem space, responsibilities, and the technologies behind the implementation.
        </p>
      </Reveal>

      <div className="projects__grid">
        {projects.map((project, index) => (
          <Reveal key={project.title} className="project-card" delay={index * 80}>
            <div className="project-card__preview">
              <div className="project-card__chrome" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="project-card__preview-top">
                <span className="project-card__eyebrow">{project.preview.eyebrow}</span>
                <span className="project-card__preview-stat">{project.preview.stat}</span>
              </div>
              <div className="project-card__preview-lines">
                {project.preview.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>

            <div className="project-card__body">
              <div className="project-card__head">
                <div>
                  <span className="project-card__category">{project.category}</span>
                  <h3 className="project-card__title">{project.title}</h3>
                </div>
                <div className="project-card__number">{String(index + 1).padStart(2, '0')}</div>
              </div>

              <p className="project-card__desc">{project.description}</p>

              <div className="project-card__section">
                <h4>Key features</h4>
                <ul className="project-card__list">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card__section">
                <h4>Responsibilities</h4>
                <ul className="project-card__list">
                  {project.responsibilities.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card__achievements">
                {project.achievements.map((item) => (
                  <span key={item} className="project-card__achievement">
                    {item}
                  </span>
                ))}
              </div>

              <ul className="project-card__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <p className="project-card__availability">{project.availability}</p>

              <div className="project-card__links">
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-card__action project-card__action--primary">
                    Live demo
                  </a>
                ) : null}
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__action">
                    GitHub
                  </a>
                ) : null}
                {!project.link && !project.github ? (
                  <a href="#contact" className="project-card__action project-card__action--primary">
                    {project.ctaLabel || 'Request details'}
                  </a>
                ) : null}
                {project.link && project.caseStudyLabel ? (
                  <a href="#contact" className="project-card__action">
                    {project.caseStudyLabel}
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
