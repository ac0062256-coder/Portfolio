import { profile } from '../data/portfolio'
import ProfileImage from './ProfileImage'
import Reveal from './Reveal'

function ContactIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  }

  if (type === 'location') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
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

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <Reveal className="section__header section__header--split">
        <div>
          <span className="section__label">Contact</span>
          <h2 className="section__title">A recruiter-friendly close with clear next steps.</h2>
        </div>
        <p className="section__lead">
          Available for software development, backend engineering, and automation-focused opportunities.
        </p>
      </Reveal>

      <div className="contact__layout">
        <Reveal className="contact__intro-card" delay={80}>
          <div className="contact__photo-wrap">
            <ProfileImage className="contact__portrait" />
          </div>
          <p className="contact__intro-label">Currently open to opportunities</p>
          <h3 className="contact__intro-title">{profile.title}</h3>
          <p className="contact__intro-text">
            I’m interested in roles where I can contribute to automation quality, backend delivery, and structured product execution with clean engineering practices.
          </p>
        </Reveal>

        <Reveal className="contact__card" delay={140}>
          <div className="contact__details">
            <a href={`mailto:${profile.email}`} className="contact__detail">
              <span className="contact__detail-icon">
                <ContactIcon type="email" />
              </span>
              <span>
                <strong>Email</strong>
                <em>{profile.email}</em>
              </span>
            </a>

            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact__detail">
              <span className="contact__detail-icon">
                <ContactIcon type="phone" />
              </span>
              <span>
                <strong>Phone</strong>
                <em>{profile.phone}</em>
              </span>
            </a>

            <div className="contact__detail contact__detail--static">
              <span className="contact__detail-icon">
                <ContactIcon type="location" />
              </span>
              <span>
                <strong>Location</strong>
                <em>{profile.location}</em>
              </span>
            </div>
          </div>

          <div className="contact__actions">
            <a href={`mailto:${profile.email}`} className="btn btn--primary contact__btn">
              Start a conversation
            </a>
            <a href="#projects" className="btn btn--ghost contact__btn">
              Review my work
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
