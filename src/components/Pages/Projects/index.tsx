import './projects.css';
import JoyalukkasLogo from '../../../assets/Joyalukkas.png'
import MuftiLogo from '../../../assets/mufti.png'
import PharmasourceLogo from '../../../assets/Pharmasource.png'
import AsicsLogo from '../../../assets/Asics.png'
import WildcraftLogo from '../../../assets/Wildcraft.png'
import NaturesBasketLogo from '../../../assets/NaturesBasket.png'

const PROJECTS = [
  {
    id: '01',
    name: 'Joyalukkas Jewellery Shopping',
    logo : JoyalukkasLogo,
    tagline: 'A World of Jewellery, One Tap Away, Explore your favourite Jewellery within India.',
    type: 'Mobile App',
    status: 'Live',
    year: '2025',
    description:
      'A feature-rich jewellery e-commerce app offering seamless product discovery, personalised shopping, secure payments, store integration, order tracking, and real-time notifications. Built to deliver a premium and reliable jewellery shopping experience.',
    tech: ['React Native', 'Redux Toolkit', 'Payu','Razorpay', 'Firebase', 'Mo-engage', 'GA4 - Analytics'],
    metrics: [
      { n: '5L+', l: 'Active Users' },
      { n: '4.7★', l: 'Play Store' },
      { n: '4.7★', l: 'App Store' },
      { n: '99%', l: 'Faster Checkout' },
    ],
    links: { 
      live: 'https://play.google.com/store/apps/details?id=com.joyalukkas.mcstaging.twa&hl=en_IN', 
      // github: '#' 
    },
    accent: '#840614',
  },
  {
    id: '02',
    name: 'Joyalukkas Jewellery - Global',
    logo : JoyalukkasLogo,
    tagline: 'A Global Jewellery Experience, Designed for Everyone.',
    type: 'Mobile App',
    status: 'Live',
    year: '2026',
    description:
      'A global jewellery shopping platform designed for seamless browsing, product discovery, secure checkout, order management, and personalised experiences. Built to provide a consistent and premium digital jewellery experience across markets.',
     tech: ['React Native', 'TypeScript', 'Redux ToolKit', 'Tap Pay', 'Stripe','Google Maps', 'Apple Maps','Graphql', 'Firebase', 'Mo-engage'],
    metrics: [
       { n: '5L+', l: 'Active Users' },
      { n: '4.7★', l: 'Play Store' },
      { n: '4.6★', l: 'App Store' },
      { n: '99%', l: 'Faster Checkout' },
    ],
    links: { live: 'https://play.google.com/store/apps/details?id=app.bank.joyalukasapp&hl=en_IN', github: '#' },
    accent: '#840614',
  },
  {
    id: '03',
    name: "Nature's Basket Gourmet App",
    logo : NaturesBasketLogo,
    tagline: 'A Premium Grocery Experience, Designed for Modern Living.',
    type: 'Mobile App',
    status: 'Live',
    year: '2023',
    description:
      'A premium grocery and gourmet food shopping app featuring curated products, personalised discovery, seamless checkout, order tracking, and convenient delivery management. Built to make premium grocery shopping effortless and engaging.',
      tech: ['React Native','Typescript', 'Firebase', 'React Query', 'Reanimated', 'Google Maps', 'Live Location'],

    metrics: [
      { n: '10L+', l: 'Downloads' },
      { n: '4.1★', l: 'Play Store' },
      { n: '3.6★', l: 'App Store' },
      { n: '95%', l: 'Faster Checkout' },
    ],
    links: { live: 'https://play.google.com/store/apps/details?id=com.godrej.naturesbasketltd&hl=en_IN', github: '#' },
    accent: '#21074e',
  },
  {
    id: '04',
    name: 'Wildcraft Shopping',
    logo : WildcraftLogo,
    tagline: 'Gear Up for Every Adventure.',
    type: 'Mobile App',
    status: 'Live',
    year: '2023',
    description:
      'A feature-rich outdoor and lifestyle shopping app offering intuitive product discovery, category browsing, secure payments, order tracking, and personalised shopping experiences. Built for a fast, seamless, and mobile-first retail experience.',
    tech: ['React Native', 'Expo', 'Firebase', 'Zustand', 'Live - Search', 'Insider - Tracking'],
    metrics: [
      { n: '5L+', l: 'Downloads' },
      { n: '4.1★', l: 'Play Store' },
      { n: '3.6★', l: 'App Store' },
      { n: '95%', l: 'Faster Checkout' },
    ],
    links: {
      live: 'https://play.google.com/store/search?q=wildcraft%20shoppin&c=apps&hl=en_IN',
      github: 'https://apps.apple.com/in/app/wildcraft-online-shopping-app/id1453009632',
    },
    accent: '#e35205',
  },
  {
    id: '05',
    name: 'Asics India',
    logo : AsicsLogo,
    tagline: 'Find your next home, not just a listing.',
    type: 'Mobile App',
    status: 'Live',
    year: '2023',
    description:
      'A performance-focused sports and footwear shopping app enabling customers to explore products, discover collections, manage orders, and complete secure purchases. Built to deliver a smooth and engaging digital shopping experience for athletes and enthusiasts..',
    tech: ['React Native', 'TypeScript', 'Firebase', 'Redux Toolkit', 'Social Login', 'Security & Encription'],

    metrics: [
      { n: '2–3 sec', l: 'Launch Time' },
      { n: '~60 FPS', l: 'FSFrame Rate (FPS)' },
      { n: '1-2 sec', l: 'Screen Load Time' },
      { n: '< 500 ms', l: 'API Response Time' },
    ],
    links: {
      live: 'https://play.google.com/store/apps/details?id=com.asics.india&hl=en_IN',
      github: 'https://apps.apple.com/in/app/asics-india/id6778295821',
    },
    accent: '#070769',
  },
  {
    id: '06',
    name: 'Mufti Jeans',
    logo : MuftiLogo,
    tagline: 'Find your next home, not just a listing.',
    type: 'Mobile App',
    status: 'Live',
    year: '2023',
    description:
      'A modern fashion e-commerce app designed for effortless browsing, product discovery, secure checkout, order tracking, and personalised shopping. Built to deliver a fast and seamless digital fashion experience.',
      tech: ['React Native', 'TypeScript', 'Firebase', 'Redux Toolkit', 'ShipRocket - Login & Checkout', 'Security & Encription'],
    metrics: [
      { n: '10k+', l: 'Active Users' },
      { n: 'Shiprocket', l: 'Powered Checkout' },
      { n: '~60 FPS', l: 'FSFrame Rate (FPS)' },
      { n: '1-2 sec', l: 'Screen Load Time' },
      { n: '< 500 ms', l: 'API Response Time' },
      { n: '< 1–2%', l: 'Network Failure Rate' },
      { n: 'Stable', l: 'Memory Usage' },

    ],
    links: {
      live: 'https://play.google.com/store/search?q=mufti%20jeans&c=apps&hl=en_IN',
      github: 'https://apps.apple.com/in/app/mufti-jeans/id6793793635',
    },
    accent: '#7d797aa0',
  },
  {
    id: '07',
    name: 'Pharma Source',
    logo : PharmasourceLogo,
    tagline: 'Find your next home, not just a listing.',
    type: 'Mobile App',
    status: 'Live',
    year: '2023',
    description:
      'A comprehensive healthcare and pharmacy platform designed for seamless medicine discovery, product browsing, secure ordering, prescription management, and order tracking. Built to make accessing essential healthcare products simple, reliable, and convenient.',
    tech: ['React Native', 'TypeScript', 'Magento'],
    metrics: [
      { n: '100+', l: 'Active Users' },
      { n: '1-2 sec', l: 'Screen Load Time' },
      { n: '< 500 ms', l: 'API Response Time' },
      { n: '< 1–2%', l: 'Network Failure Rate' },
    ],
    links: { live: 'https://play.google.com/store/apps/details?id=in.pharmasource.app&hl=en_IN', github: '#' },
    accent: '#6b80e7',
  },
];

const STATUS_COLOR: Record<string, string> = {
  Live: '#22c55e',
  'In Progress': '#f59e0b',
  Completed: '#6b7280',
};

const Projects = () => {
  return (
    <main className="projects-page">

      {/* ── Header ── */}
      <section className="projects-header">
        <div className="projects-header-left">
          <p className="projects-eyebrow">Selected Work</p>
          <h1 className="projects-title">
            Things I've<br /><em>built &amp; shipped.</em>
          </h1>
        </div>
        <div className="projects-header-right">
          <p className="projects-subtitle">
            A curated collection of web and mobile products — from concept
            to production. Each one built with care for performance,
            design, and the people using them.
          </p>
          <div className="projects-count-row">
            {[
              { n: `${PROJECTS.length}`, l: 'Projects' },
              { n: '2', l: 'Platforms' },
              { n: '3+', l: 'Years' },
            ].map(({ n, l }) => (
              <div key={l} className="projects-count">
                <span className="projects-count-n">{n}</span>
                <span className="projects-count-l">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="projects-divider" />

      {/* ── Filter pills ── */}
      <div className="projects-filters">
        {['All', 'Web App', 'Mobile App'].map((f) => (
          <button key={f} className={`filter-pill ${f === 'All' ? 'filter-pill--active' : ''}`}>
            {f}
          </button>
        ))}
      </div>

      {/* ── Project list ── */}
      <div className="projects-list">
        {PROJECTS.map((p) => (
          <article key={p.id} className="project-row">

            <div className="project-row-left">
              <div className="project-id-col">
                <span className="project-id">{p.id}</span>
                <div className="project-id-line" />
              </div>

              <div className="project-meta">
                <div className="project-meta-top">
                  <span
                    className="project-status-dot"
                    style={{ background: STATUS_COLOR[p.status] }}
                    title={p.status}
                  />
                  <span className="project-type-tag">{p.type}</span>
                  <span className="project-year">{p.year}</span>
                </div>
                <div className='project-logo-wrapper'>
                <img className="project-logo" src={p.logo} alt={p.name} />
                <h2 className="project-name">{p.name}</h2>
                </div>
                <p className="project-tagline">{p.tagline}</p>
                <p className="project-desc">{p.description}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="project-tech-pill">{t}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a href={p.links.live} className="project-btn project-btn--primary">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="8" cy="8" r="6" /><path d="M2 8h12M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12" />
                    </svg>
                    Live Preview
                  </a>
                  <a href={p.links.github} className="project-btn project-btn--ghost">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="project-row-right">
              <div className="project-metrics">
                {p.metrics.map(({ n, l }) => (
                  <div key={l} className="project-metric">
                    <span className="metric-n" style={{ color: p.accent }}>{n}</span>
                    <span className="metric-l">{l}</span>
                  </div>
                ))}
              </div>
              <div
                className="project-visual"
                style={{ '--accent': p.accent } as React.CSSProperties}
              >
                <span className="project-visual-name">{p.name}</span>
                <div
                  className="project-status-badge"
                  style={{ color: STATUS_COLOR[p.status], background: `${STATUS_COLOR[p.status]}18` }}
                >
                  <span
                    className="status-badge-dot"
                    style={{ background: STATUS_COLOR[p.status] }}
                  />
                  {p.status}
                </div>
              </div>
            </div>

          </article>
        ))}
      </div>

    </main>
  );
};

export default Projects;