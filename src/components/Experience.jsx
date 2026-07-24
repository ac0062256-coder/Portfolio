import { experience } from '../data/portfolio'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">Experience</span>
          <h2 className="section__title">Hands-on work shaped around automation, reliability, and backend growth.</h2>
        </div>
        <p className="section__lead">
          Experience presented as real execution areas, with emphasis on outcomes, system behavior, and delivery quality.
        </p>
      </Reveal>

      <div className="experience__list">
        {experience.map((item, index) => (
          <Reveal key={item.title} className="experience__card" delay={index * 90}>
            <div className="experience__meta">
              <span className={`experience__accent experience__accent--${item.accent}`} />
              <div>
                <p className="experience__role">{item.role}</p>
                <h3 className="experience__title">{item.title}</h3>
                <p className="experience__period">{item.period}</p>
              </div>
            </div>
            <p className="experience__summary">{item.summary}</p>
            <ul className="experience__outcomes">
              {item.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <div className="experience__stack">
              {item.stack.map((tech) => (
                <span key={tech} className="experience__chip">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
