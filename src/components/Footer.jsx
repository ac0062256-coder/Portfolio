import { navLinks, profile, socialLinks } from '../data/portfolio'

function FooterIcon({ icon }) {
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

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            Mohan<span>.</span>
          </a>
          <p className="footer__text">
            Software developer portfolio focused on Playwright automation, backend readiness, and recruiter-friendly execution quality.
          </p>
        </div>

        <div className="footer__nav">
          <h3>Navigate</h3>
          <div className="footer__links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__contact">
          <h3>Contact</h3>
          <div className="footer__contact-links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href}>
                <FooterIcon icon={link.icon} />
                {link.label}
              </a>
            ))}
          </div>
          <p className="footer__location">{profile.location}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} {profile.name}. Designed and built in React.</p>
      </div>
    </footer>
  )
}
