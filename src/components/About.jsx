import { focusPillars, languages, profile } from '../data/portfolio'
import ProfileImage from './ProfileImage'
import Reveal from './Reveal'

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">About</span>
          <h2 className="section__title">A cleaner story around delivery, depth, and growth.</h2>
        </div>
        <p className="section__lead">{profile.intro}</p>
      </Reveal>

      <div className="about__layout">
        <Reveal className="about__panel" delay={80}>
          <div className="about__photo-frame">
            <ProfileImage className="about__portrait" />
          </div>
          <div className="about__identity">
            <p className="about__name">{profile.name}</p>
            <p className="about__title">{profile.title}</p>
            <div className="about__languages">
              {languages.map((lang) => (
                <span key={lang} className="about__lang-chip">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="about__narrative" delay={140}>
          <p>
            I focus on practical software execution: automation that reduces manual
            work, backend logic that stays maintainable, and interfaces that remain
            usable under real-world conditions.
          </p>
          <p>
            My recent work centers on Playwright automation, Java application logic,
            structured data handling, and performance-aware workflow delivery.
          </p>
        </Reveal>
      </div>

      <div className="about__pillars">
        {focusPillars.map((pillar, index) => (
          <Reveal key={pillar.title} className="about__pillar" delay={180 + index * 70}>
            <span className="about__pillar-index">{String(index + 1).padStart(2, '0')}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
