import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Modal from '../components/Modal';

const SERVICES = [
  {
    id: 'web',
    tag: 'Service 01',
    icon: 'fa-code',
    title: 'Web Development & E-Commerce',
    desc: 'High-speed, responsive websites and custom web applications engineered with React, Next.js, and modern backend APIs to maximize conversions and search rankings.',
    deliverables: [
      'Custom Responsive Corporate & Portfolio Websites',
      'E-Commerce Storefronts & Payment Integrations',
      'REST & GraphQL API Integration with Secure Authentication',
      'Core Web Vitals & SEO Performance Tuning',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'GraphQL'],
    cta: 'Request Web Quote',
  },
  {
    id: 'software',
    tag: 'Service 02',
    icon: 'fa-cubes',
    title: 'Custom Software & Mobile Apps',
    desc: "We build robust, scalable software tailored to your company's operational needs—from internal dashboards and SaaS products to cross-platform mobile apps.",
    deliverables: [
      'Bespoke SaaS Platforms & Business Portals',
      'Flutter & React Native Mobile Applications',
      'Database Architecture & Automated Workflows',
      'Third-Party CRM, ERP & Payment Integrations',
    ],
    tech: ['Python', 'Flutter', 'PostgreSQL', 'Docker'],
    cta: 'Request Software Quote',
  },
  {
    id: 'uiux',
    tag: 'Service 03',
    icon: 'fa-paint-brush',
    title: 'UI/UX Design & Brand Systems',
    desc: 'Turn complex workflows into intuitive, visually compelling digital products backed by user research, interactive prototypes, and reusable Figma design systems.',
    deliverables: [
      'User Journey Mapping & Wireframing',
      'High-Fidelity Interactive Figma Prototypes',
      'Scalable Component Libraries & Design Tokens',
      'UX Audits & Conversion Rate Optimization',
    ],
    tech: ['Figma', 'Design Systems', 'Prototyping', 'CRO'],
    cta: 'Request Design Quote',
  },
  {
    id: 'marketing',
    tag: 'Service 04',
    icon: 'fa-chart-line',
    title: 'Digital Marketing & Technical SEO',
    desc: 'Drive qualified organic traffic and measurable revenue growth with technical SEO audits, content strategy, social campaigns, and analytics dashboards.',
    deliverables: [
      'Technical SEO Audits & Structured Schema Markup',
      'Keyword Strategy & High-Converting Landing Pages',
      'Paid Social & Search Campaign Management',
      'Monthly Growth Analytics & ROI Reporting',
    ],
    tech: ['Technical SEO', 'Google Analytics', 'Content', 'Ads'],
    cta: 'Request Marketing Quote',
  },
];

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleProposal = (e) => {
    e.preventDefault();
    alert('Thank you! Your quote request has been received. We will contact you within 24 hours.');
    setModalOpen(false);
  };

  return (
    <>
      <PageBanner
        title="Our Professional Services"
        subtitle="End-to-end web, software, design, and growth solutions built for modern businesses"
        pageName="Services"
        variant="services"
      />

      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 50 }}>
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.id}
              id={svc.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
                gap: 50,
                alignItems: 'center',
                background: idx % 2 === 0 ? 'var(--light)' : 'white',
                padding: 40,
                borderRadius: 20,
                border: '1px solid var(--border)',
              }}
            >
              <div>
                <div className="section-tag">{svc.tag}</div>
                <h2 style={{ fontSize: 30, fontWeight: 700, marginBottom: 16 }}>{svc.title}</h2>
                <p style={{ color: 'var(--gray)', marginBottom: 20, lineHeight: 1.7 }}>
                  {svc.desc}
                </p>
                <div style={{ marginBottom: 22 }}>
                  <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>
                    Key Deliverables &amp; Specifications:
                  </h4>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {svc.deliverables.map((d) => (
                      <li key={d} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <i className="fas fa-check-circle text-primary"></i> {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="tech-badge-container" style={{ marginBottom: 24 }}>
                  {svc.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
                <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
                  {svc.cta}
                </button>
              </div>
              <div
                style={{
                  background: idx % 2 === 0 ? 'white' : 'var(--light)',
                  borderRadius: 16,
                  padding: 45,
                  textAlign: 'center',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div style={{ fontSize: 64, marginBottom: 16, color: 'var(--primary)' }}>
                  <i className={`fas ${svc.icon}`}></i>
                </div>
                <h3 style={{ fontSize: 22, marginBottom: 10 }}>{svc.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.6 }}>
                  Tailored roadmaps, weekly progress demos, and clean handover from our Kasoa Weija
                  team.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
          Request a Detailed Service Proposal
        </h3>
        <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 22 }}>
          Fill out the brief form below and our team will prepare a custom proposal within 24 hours.
        </p>
        <form onSubmit={handleProposal}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alex Morgan"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8 }}
            />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
              Work Email *
            </label>
            <input
              type="email"
              required
              placeholder="alex@company.com"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8 }}
            />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
              Primary Service Needed
            </label>
            <select
              style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8 }}
            >
              <option>Web Development &amp; Design</option>
              <option>Custom Software / SaaS</option>
              <option>UI/UX &amp; Product Design</option>
              <option>Digital Marketing &amp; SEO</option>
            </select>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
              Project Details
            </label>
            <textarea
              placeholder="Briefly describe your goals, budget range, or timeline..."
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '1px solid var(--border)',
                borderRadius: 8,
                height: 100,
              }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Submit Proposal Request
          </button>
        </form>
      </Modal>

      <section className="cta">
        <div className="container">
          <h2>Need a Customized Technical Scope?</h2>
          <p>Our solutions team will create a tailored proposal for your business requirements.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
