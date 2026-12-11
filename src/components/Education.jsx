import { certificates, education } from '../data/portfolio'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section className="section education" id="education">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">Education</span>
          <h2 className="section__title">Academic foundation and supporting certifications.</h2>
        </div>
        <p className="section__lead">
          Education and certification history presented with cleaner hierarchy and a stronger timeline treatment.
        </p>
      </Reveal>

      <div className="education__layout">
        <div className="timeline">
          {education.map((item, index) => (
            <Reveal key={item.degree} className="timeline__item" delay={index * 80}>
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__content">
                <span className="timeline__period">{item.period}</span>
                <h3 className="timeline__degree">{item.degree}</h3>
                <p className="timeline__school">{item.school}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="certificates" delay={180}>
          <h3 className="certificates__title">Certifications</h3>
          <div className="certificates__grid">
            {certificates.map((cert) => (
              <div key={cert.title} className="certificate-card">
                <div className="certificate-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 15l-2 5 2-1 2 1-2-5z" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <div>
                  <h4 className="certificate-card__title">{cert.title}</h4>
                  <p className="certificate-card__issuer">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
