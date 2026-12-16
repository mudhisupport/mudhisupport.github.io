import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faChevronDown,
  faEnvelope,
  faFileLines,
  faHeadset,
  faLaptop,
  faPenRuler,
  faPrint,
  faStar,
  faTags,
  faUserTie,
} from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'
import RequestDialog from './components/RequestDialog'
import normalizeWhatsAppNumber from './utils/normalizeWhatsAppNumber'
import './App.css'

const currentYear = new Date().getFullYear()
const apiBaseUrl = (import.meta.env.VITE_API_URL || 'https://serve-i09s.onrender.com').replace(/\/+$/, '')

const highlights = [
  { icon: faFileLines, title: 'Document Services', detail: 'Printing & Copying', color: 'blue' },
  { icon: faLaptop, title: 'Digital Services', detail: 'Online Assistance', color: 'green' },
  { icon: faUserTie, title: 'Professional Support', detail: 'Fast & Reliable', color: 'purple' },
  { icon: faTags, title: 'Affordable Prices', detail: 'Best Value', color: 'gold' },
]

const serviceIcons = {
  document: faPrint,
  digital: faLaptop,
  stationery: faPenRuler,
}

function App() {
  const [config, setConfig] = useState(null)
  const [error, setError] = useState('')
  const [requestService, setRequestService] = useState(undefined)
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false

    async function loadConfig() {
      try {
        const baseUrl = `${import.meta.env.BASE_URL}config/`
        const [contentResponse, servicesResponse, formsResponse, resourcesResponse, settingsResponse] = await Promise.all([
          fetch(`${baseUrl}content.json`),
          fetch(`${baseUrl}services.json`),
          fetch(`${baseUrl}forms.json`),
          fetch(`${baseUrl}resources.json`),
          fetch(`${baseUrl}settings.json`),
        ])
        const responses = [contentResponse, servicesResponse, formsResponse, resourcesResponse, settingsResponse]
        if (responses.some((response) => !response.ok)) {
          throw new Error('Some website configuration files could not be loaded.')
        }
        const [content, services, forms, resources, settings] = await Promise.all(
          responses.map((response) => response.json()),
        )
        if (!cancelled) setConfig({ content, services, forms, resources, settings })
      } catch (loadError) {
        if (!cancelled) setError(loadError.message)
      }
    }

    loadConfig()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function checkApi() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/health`)
        if (!response.ok) {
          throw new Error(`API health check failed (HTTP ${response.status}).`)
        }
        const health = await response.json()
        if (health.status !== 'ok' || health.service !== 'mester-server') {
          throw new Error('The configured API returned an unexpected health response.')
        }
        if (!cancelled) setApiStatus('connected')
      } catch {
        if (!cancelled) setApiStatus('unavailable')
      }
    }

    checkApi()
    return () => { cancelled = true }
  }, [])

  const activeServices = config?.services.filter((service) => service.status === 'active') ?? []
  const whatsappNumber = normalizeWhatsAppNumber(config?.settings.whatsappNumber ?? '')
  const contactEmail = config?.settings.email?.trim() ?? ''

  function openRequest(service = null) {
    setRequestService(service)
  }

  return (
    <div className="customer-site">
      <header className="site-header">
        <a className="customer-brand" href="#home" aria-label="Mester Stationary home">
          <span className="brand-mark">M</span>
          <span>MESTER <small>STATIONARY</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <details className="services-nav">
            <summary>Services <FontAwesomeIcon className="nav-chevron" icon={faChevronDown} aria-hidden="true" /></summary>
            <div className="services-menu">
              <a href="#services">All services</a>
              {activeServices.map((service) => (
                <a href={`#service-${service.id}`} key={service.id} onClick={(event) => {
                  const menu = event.currentTarget.closest('details')
                  if (menu) menu.open = false
                }}>
                  {service.name}
                </a>
              ))}
            </div>
          </details>
          <a href="#resources">Resources</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button className="help-button" type="button" onClick={() => openRequest()}><FontAwesomeIcon icon={faHeadset} aria-hidden="true" /> Get Help</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">YOUR ONE-STOP STATIONARY &amp; DIGITAL SERVICES</p>
            <h1>{config?.content.homepage.title ?? 'MESTER STATIONARY'}</h1>
            <h2>{config?.content.homepage.subtitle ?? 'Professional Services, Made Easy'}</h2>
            <p className="hero-description">
              {config?.content.homepage.description ?? 'Get quality stationary services and digital assistance with just a few clicks.'}
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#services">Explore Services <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></a>
              <a className="secondary-button" href="#contact">Contact Us</a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-yellow-shape" />
            <div className="visual-books">
              <span className="book book-blue" />
              <span className="book book-orange" />
              <span className="book book-navy" />
            </div>
            <div className="pencil-holder">
              <span className="pencil pencil-one" />
              <span className="pencil pencil-two" />
              <span className="pencil pencil-three" />
              <span className="pencil pencil-four" />
              <span className="pencil pencil-five" />
              <span className="holder-body" />
            </div>
            <div className="plant">
              <span className="leaf leaf-one" />
              <span className="leaf leaf-two" />
              <span className="leaf leaf-three" />
              <span className="leaf leaf-four" />
              <span className="plant-pot" />
            </div>
            <FontAwesomeIcon className="visual-sparkle sparkle-one" icon={faStar} />
            <FontAwesomeIcon className="visual-sparkle sparkle-two" icon={faStar} />
          </div>
        </section>

        {error && <p className="config-error" role="alert">{error}</p>}

        <section className="highlight-grid" aria-label="Why choose Mester Stationary">
          {highlights.map((highlight) => (
            <article className="highlight-card" key={highlight.title}>
              <span className={`highlight-icon ${highlight.color}`}><FontAwesomeIcon icon={highlight.icon} aria-hidden="true" /></span>
              <strong>{highlight.title}</strong>
              <span>{highlight.detail}</span>
            </article>
          ))}
        </section>

        <section className="services-section" id="services">
          <div className="section-intro">
            <p className="eyebrow">WHAT WE OFFER</p>
            <h2>Our Services</h2>
            <p>Choose from our wide range of services.</p>
          </div>
          <div className="service-grid">
            {activeServices.map((service) => (
              <article className="service-card" id={`service-${service.id}`} key={service.id}>
                <span className="service-icon"><FontAwesomeIcon icon={serviceIcons[service.icon] ?? faFileLines} aria-hidden="true" /></span>
                <p className="service-category">{service.category}</p>
                <h3>{service.name}</h3>
                <p className="service-description">{service.description}</p>
                <button className="text-link" type="button" onClick={() => openRequest(service)}>Request service <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></button>
              </article>
            ))}
            {!error && config && activeServices.length === 0 && (
              <p className="empty-state">No services are available yet.</p>
            )}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark" aria-hidden="true">M</div>
          <div>
            <p className="eyebrow">ABOUT MESTER STATIONARY</p>
            <h2>{config?.content.about.title ?? 'Reliable support for every task.'}</h2>
            <p>{config?.content.about.description ?? 'We make stationery and digital services simple, accessible, and reliable.'}</p>
          </div>
        </section>

        <section className="resources-section" id="resources">
          <div className="resources-heading">
            <div>
              <p className="eyebrow">USEFUL INFORMATION</p>
              <h2>Resources</h2>
            </div>
            <p>Guides and helpful links for our customers.</p>
          </div>
          <div className="resource-list">
            {config?.resources.map((resource) => (
              <a className="resource-item" href={resource.url} key={resource.id} target="_blank" rel="noreferrer">
                <span><strong>{resource.title}</strong><small>{resource.description}</small></span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
            ))}
            {!error && config?.resources.length === 0 && <p className="empty-state">Resources will be added soon.</p>}
          </div>
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <p className="eyebrow">WE’RE HERE TO HELP</p>
            <h2>{config?.content.contact.title ?? 'How can we help you today?'}</h2>
            <p>{config?.content.contact.description ?? 'Get in touch with us for information about our services.'}</p>
          </div>
          <div className="contact-banner-actions">
            {whatsappNumber && (
              <a
                className="contact-method whatsapp"
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello, I would like to know more about your services.')}`}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" /> WhatsApp
              </a>
            )}
            {contactEmail && (
              <a
                className="contact-method email"
                href={`mailto:${contactEmail}?subject=${encodeURIComponent('Contact Mester Stationary')}`}
              >
                <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /> Email
              </a>
            )}
            <button className="contact-button" type="button" onClick={() => openRequest()}>Contact Us</button>
          </div>
        </section>
      </main>

      {requestService !== undefined && (
        <RequestDialog
          service={requestService}
          forms={config?.forms ?? []}
          settings={config?.settings ?? { whatsappNumber: '', email: '' }}
          onClose={() => setRequestService(undefined)}
        />
      )}

      <footer className="site-footer">
        <span>© {currentYear} Mester Stationary</span>
        <span>{config?.content.footer ?? 'Professional services, made easy.'}</span>
        <span>Server: {apiStatus === 'checking' ? 'Connecting…' : apiStatus === 'connected' ? 'Connected' : 'Unavailable'}</span>
      </footer>
    </div>
  )
}

export default App
