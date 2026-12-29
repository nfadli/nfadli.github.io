import { useState } from 'react'
import { profile, type ContactLink } from '../data/profile'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

function ContactIcon({ kind }: { kind: ContactLink['kind'] }) {
  if (kind === 'email') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    )
  }

  if (kind === 'github') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    )
  }

  if (kind === 'linkedin') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }

  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l11.73 16h4.27L8.27 4H4Z" />
      <path d="M4 20l6.77-6.77M13.23 10.77 20 4" />
    </svg>
  )
}

export function Footer() {
  const [copied, setCopied] = useState(false)
  const emailContact = profile.contacts.find((contact) => contact.kind === 'email')

  async function handleCopyEmail() {
    if (!emailContact || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(emailContact.value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div id="products" className="footer-block footer-products">
          <div className="section-header footer-section-header">
            <span className="section-kicker">02 · Products</span>
            <h2 className="section-title">Selected Projects</h2>
            <p className="section-subtitle">
              Tools, experiments, and web products built by {profile.brand}.
            </p>
          </div>

          <ul className="products-grid">
            {profile.products.map((product) => (
              <li key={product.name}>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="product-card"
                >
                  <div className="product-card-top">
                    <span className="product-tag">{product.tag}</span>
                    <svg
                      className="product-arrow"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div id="contact" className="footer-block footer-contact">
          <div className="contact-grid">
            <div className="contact-intro">
              <span className="section-kicker">03 · Contact</span>
              <h2 className="section-title">Let&apos;s build something together.</h2>
              <p className="section-subtitle">
                Reach out for collaborations, product work, or AI prototyping.
              </p>

              {emailContact && (
                <div className="contact-actions">
                  <a href={emailContact.href} className="btn btn-primary">
                    Send an Email
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyEmail}
                  >
                    {copied ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
              )}
            </div>

            <ul className="contact-list">
              {profile.contacts.map((contact) => {
                const isExternal = !contact.href.startsWith('mailto:')
                return (
                  <li key={contact.label}>
                    <a
                      href={contact.href}
                      className="contact-row"
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                    >
                      <span className="contact-icon">
                        <ContactIcon kind={contact.kind} />
                      </span>
                      <span className="contact-meta">
                        <span className="contact-label">{contact.label}</span>
                        <span className="contact-value">{contact.value}</span>
                      </span>
                      <svg
                        className="contact-arrow"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} {profile.brand}. All rights reserved.
          </p>
          <a href="#top" className="back-to-top">
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
