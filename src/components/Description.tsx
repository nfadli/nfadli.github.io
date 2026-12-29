import { profile } from '../data/profile'
import './Description.css'

export function Description() {
  return (
    <section id="about" className="section hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <p className="hero-eyebrow">
            {profile.brand} · {profile.role}
          </p>

          <h1 id="hero-heading" className="hero-title">
            {profile.headline}
          </h1>

          <div className="hero-description">
            {profile.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">
              View Products
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <aside className="profile-card" aria-label="Profile snapshot">
          <div className="profile-card-top">
            <span className="profile-monogram" aria-hidden="true">
              {profile.brand}
            </span>
            <span className="profile-location">{profile.location}</span>
          </div>

          <dl className="highlight-list">
            {profile.highlights.map((item) => (
              <div key={item.label} className="highlight-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="profile-card-footer">
            <span className="profile-pill">AI</span>
            <span className="profile-pill">TypeScript</span>
            <span className="profile-pill">React</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
