import { highlights, profile, socialLinks } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import heroGraphic from '../assets/hero.png'
import ProfileImage from './ProfileImage'

function SocialIcon({ icon }) {
  if (icon === 'phone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default function Hero() {
  const typedRole = useTypewriter(profile.roles, 85, 2200)

  return (
    <section className="hero" id="home">
      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__eyebrow hero__anim" style={{ animationDelay: '0.05s' }}>
            <span className="hero__eyebrow-dot" />
            {profile.availability}
          </div>
          <div className="hero__intro hero__anim" style={{ animationDelay: '0.14s' }}>
            <span className="hero__intro-label">Software portfolio</span>
            <span className="hero__intro-rule" aria-hidden="true" />
          </div>
          <h1 className="hero__title hero__anim" style={{ animationDelay: '0.22s' }}>
            Building reliable automation and modern backend-ready software.
          </h1>
          <p className="hero__role hero__anim" style={{ animationDelay: '0.3s' }}>
            <span className="hero__role-text">{typedRole}</span>
            <span className="hero__cursor" aria-hidden="true">|</span>
          </p>
          <p className="hero__subtitle hero__anim" style={{ animationDelay: '0.38s' }}>
            {profile.tagline}
          </p>
          <div className="hero__chips hero__anim" style={{ animationDelay: '0.46s' }}>
            {profile.specialties.map((item) => (
              <span key={item} className="hero__chip">
                {item}
              </span>
            ))}
          </div>
          <div className="hero__actions hero__anim" style={{ animationDelay: '0.54s' }}>
            <a href="#projects" className="btn btn--primary">
              Explore projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact me
            </a>
          </div>
          <div className="hero__meta hero__anim" style={{ animationDelay: '0.62s' }}>
            <div className="hero__social">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} aria-label={link.label} className="hero__social-link">
                  <SocialIcon icon={link.icon} />
                </a>
              ))}
            </div>
            <p className="hero__location">{profile.location}</p>
          </div>

          <div className="hero__proof hero__anim" style={{ animationDelay: '0.7s' }}>
            <div className="hero__proof-card">
              <span className="hero__proof-label">Focused areas</span>
              <strong>Automation, backend delivery, structured workflows</strong>
            </div>
            <div className="hero__proof-card hero__proof-card--accent">
              <span className="hero__proof-label">Best-fit roles</span>
              <strong>QA Automation, Java Backend, Software Developer</strong>
            </div>
          </div>
        </div>

        <div className="hero__visual hero__anim" style={{ animationDelay: '0.24s' }} aria-hidden="true">
          <img src={heroGraphic} alt="" className="hero__graphic" />
          <div className="hero__avatar-glow" />
          <div className="hero__avatar-shell">
            <div className="hero__avatar">
              <ProfileImage className="hero__portrait" decorative priority />
              <div className="hero__avatar-ring" />
            </div>
          </div>
          <div className="hero__orbit hero__orbit--1" />
          <div className="hero__orbit hero__orbit--2" />
          <div className="hero__float hero__float--1">Java</div>
          <div className="hero__float hero__float--2">SQL</div>
          <div className="hero__float hero__float--3">Playwright</div>
        </div>
      </div>

      <div className="hero__stats hero__anim" style={{ animationDelay: '0.7s' }}>
        {highlights.map((item) => (
          <div key={item.label} className="hero__stat-card">
            <span className="hero__stat-value">{item.value}</span>
            <span className="hero__stat-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
