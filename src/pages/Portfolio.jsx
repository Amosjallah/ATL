import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Modal from '../components/Modal';

const PROJECTS = [
  {
    id: 1,
    category: 'web',
    tag: 'Web App & SaaS',
    caseLabel: 'FinTech Case Study',
    title: 'FinTech Analytics & Billing Platform',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    desc: 'Built a high-frequency financial tracking dashboard processing over 50,000 real-time payment transactions daily.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL'],
    challenge:
      "The client's existing billing system suffered from slow transaction processing, high latencies during peak load, and poor mobile responsiveness.",
    solution:
      'A-TECH LIMITED re-engineered the architecture into a Next.js serverless backend powered by Node.js microservices and Redis caching.',
    metrics: [
      '99.99% Transaction SLA Uptime',
      '75% Reduction in Database Query Latency',
      'GH₵2.4M Additional ARR Processed in Year 1',
    ],
  },
  {
    id: 2,
    category: 'mobile',
    tag: 'Mobile App',
    caseLabel: 'HealthTech Case Study',
    title: 'HealthTech Telemedicine Portal',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    desc: 'HIPAA-compliant cross-platform mobile application supporting encrypted video consultations and medical records.',
    tech: ['Flutter', 'Firebase', 'WebRTC'],
    challenge:
      'Building a secure, end-to-end encrypted telehealth solution connecting over 100+ medical specialists with thousands of patients daily.',
    solution:
      'Built cross-platform mobile apps in Flutter paired with WebRTC encrypted video streams and automated prescription dispatch.',
  },
  {
    id: 3,
    category: 'software',
    tag: 'Custom Software',
    caseLabel: 'Enterprise ERP Case Study',
    title: 'Logistics & Supply Chain ERP',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
    desc: 'Custom enterprise resource planning suite connecting warehouse inventory, fleet telemetry, and automated invoicing.',
    tech: ['Python', 'Docker', 'AWS Kinesis'],
    challenge:
      'Real-time tracking across 1,200 fleet vehicles and warehouse centers with manual legacy data entry delays.',
    solution:
      'Implemented IoT telemetry processing using Python, AWS Kinesis, and automated web dashboards for dispatch controllers.',
  },
  {
    id: 4,
    category: 'uiux',
    tag: 'UI/UX & Branding',
    caseLabel: 'UI/UX Design Case Study',
    title: 'Omnichannel E-Commerce UI UX',
    img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&h=400&fit=crop',
    desc: 'Complete UX audit, user journey revamp, and design system kit resulting in a +145% conversion uplift.',
    tech: ['Figma', 'Design System', 'CRO'],
    challenge:
      'High mobile checkout bounce rates due to cluttered layout navigation and slow loading times.',
    solution:
      'Complete visual overhaul in Figma, streamlined 2-step checkout flow, and custom design tokens for engineering handoff.',
  },
  {
    id: 5,
    category: 'web',
    tag: 'Web App & EduTech',
    caseLabel: 'EduTech Case Study',
    title: 'Smart Learning Management Portal',
    img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
    desc: 'Interactive online school portal featuring live classes, automated grading, progress dashboards, and mobile-first course access.',
    tech: ['React', 'Node.js', 'MongoDB'],
    challenge:
      'Schools struggled to coordinate assignments, grades, and live video classes across disconnected spreadsheets and messaging apps.',
    solution:
      'Built a unified React and Node.js portal with role-based dashboards for students, teachers, and administrators, plus automated report generation.',
  },
  {
    id: 6,
    category: 'software',
    tag: 'Custom Software',
    caseLabel: 'AgriTech Case Study',
    title: 'AgriTech Crop & Harvest Tracker',
    img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
    desc: 'End-to-end farm management suite helping agribusinesses monitor yields, track supplier payouts, and forecast seasonal demand.',
    tech: ['Django', 'PostgreSQL', 'Analytics'],
    challenge:
      'Limited visibility into field yields and manual supplier record-keeping slowed down seasonal payouts and inventory planning.',
    solution:
      'Delivered a custom Django and PostgreSQL platform with offline-friendly data capture, yield analytics, and automated payout summaries.',
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageBanner
        title="Our Featured Portfolio & Case Studies"
        subtitle="Explore how we've helped forward-thinking clients solve complex technical challenges"
        pageName="Portfolio"
        variant="portfolio"
      />

      <section style={{ padding: '80px 0 100px' }}>
        <div className="container">
          <div className="filter-btns">
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'web', label: 'Web Apps' },
              { key: 'software', label: 'Custom Software' },
              { key: 'mobile', label: 'Mobile Apps' },
              { key: 'uiux', label: 'UI/UX Redesign' },
            ].map((btn) => (
              <button
                key={btn.key}
                type="button"
                className={`filter-btn ${filter === btn.key ? 'active' : ''}`}
                onClick={() => setFilter(btn.key)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div
            className="portfolio-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
              gap: 35,
            }}
          >
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="portfolio-item"
                style={{
                  background: 'white',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <img
                  src={project.img}
                  alt={project.title}
                  style={{ width: '100%', height: 220, objectFit: 'cover' }}
                />
                <div style={{ padding: 28 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--primary)',
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    }}
                  >
                    {project.tag}
                  </span>
                  <h3 style={{ fontSize: 20, fontWeight: 700, margin: '8px 0 12px' }}>
                    {project.title}
                  </h3>
                  <p
                    style={{
                      color: 'var(--gray)',
                      fontSize: 14,
                      lineHeight: 1.6,
                      marginBottom: 18,
                    }}
                  >
                    {project.desc}
                  </p>
                  <div style={{ marginBottom: 20 }}>
                    {project.tech.map((t) => (
                      <span key={t} className="tech-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%', fontSize: 14, padding: '8px 16px' }}
                    onClick={() => setActiveProject(project)}
                  >
                    View Case Study Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact & Results */}
      <section style={{ padding: '70px 0', background: 'var(--dark)', color: 'white' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
              gap: 30,
              textAlign: 'center',
            }}
          >
            {[
              { num: '250+', label: 'Projects Successfully Delivered' },
              { num: '98%', label: 'Client Satisfaction Rate' },
              { num: '3.2x', label: 'Average ROI Uplift' },
              { num: '45+', label: 'Industries & Sectors Served' },
            ].map((s) => (
              <div key={s.label}>
                <div
                  style={{ fontSize: 40, fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}
                >
                  {s.num}
                </div>
                <div style={{ fontSize: 14, color: '#ccc' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section style={{ padding: '80px 0', background: 'var(--light)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Industries</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Sectors We Empower</h2>
            <p style={{ color: 'var(--gray)', marginTop: 10 }}>
              Tailored digital products engineered around the real workflows of your industry.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
              gap: 25,
            }}
          >
            {[
              { icon: 'fa-university', title: 'FinTech & Payments', desc: 'Billing engines, digital wallets, and real-time transaction dashboards.' },
              { icon: 'fa-heartbeat', title: 'HealthTech', desc: 'Telemedicine portals, appointment booking, and patient record systems.' },
              { icon: 'fa-shopping-bag', title: 'E-Commerce & Retail', desc: 'High-converting storefronts, inventory sync, and omnichannel checkout flows.' },
              { icon: 'fa-graduation-cap', title: 'EduTech', desc: 'Learning management systems, live classrooms, and student analytics.' },
              { icon: 'fa-truck', title: 'Logistics & Supply Chain', desc: 'Fleet tracking, warehouse management, and automated dispatch software.' },
              { icon: 'fa-seedling', title: 'AgriTech', desc: 'Crop monitoring, supplier ledgers, and seasonal harvest forecasting.' },
            ].map((ind) => (
              <div
                key={ind.title}
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: 28,
                  boxShadow: 'var(--shadow)',
                }}
              >
                <i className={`fas ${ind.icon} text-primary`} style={{ fontSize: 26, marginBottom: 14 }}></i>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{ind.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.6 }}>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Testimonials</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>What Our Clients Say</h2>
            <p style={{ color: 'var(--gray)', marginTop: 10 }}>
              Feedback from leaders who partnered with our Kasoa Weija team to ship flagship products.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: 30,
            }}
          >
            {[
              {
                quote:
                  '"A-TECH LIMITED rebuilt our billing platform from the ground up. Load times dropped dramatically and our team now processes double the daily volume effortlessly."',
                name: 'Kwame Mensah',
                role: 'Operations Lead, PayBridge GH',
              },
              {
                quote:
                  '"Their UI/UX redesign transformed our online store. Customers complete checkout faster on mobile, and we saw a noticeable jump in repeat orders."',
                name: 'Abena Osei',
                role: 'Founder, CraftMarket GH',
              },
              {
                quote:
                  '"Clear communication, weekly milestones, and clean code. The learning portal they built for us handles thousands of students smoothly every term."',
                name: 'Daniel Boateng',
                role: 'Director, BrightPath Academy',
              },
            ].map((t) => (
              <div
                key={t.name}
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: 30,
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: 14 }}>
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
                  {t.quote}
                </p>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: '#888' }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={!!activeProject} onClose={() => setActiveProject(null)}>
        {activeProject && (
          <>
            <span
              style={{
                color: 'var(--primary)',
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {activeProject.caseLabel}
            </span>
            <h2 style={{ fontSize: 24, fontWeight: 700, margin: '8px 0 15px' }}>
              {activeProject.title}
            </h2>
            <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.7, marginBottom: 15 }}>
              <strong>The Challenge:</strong> {activeProject.challenge}
            </p>
            <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.7, marginBottom: 15 }}>
              <strong>Our Solution:</strong> {activeProject.solution}
            </p>
            {activeProject.metrics && (
              <div
                style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  padding: 15,
                  borderRadius: 10,
                  marginBottom: 20,
                }}
              >
                <h4 style={{ fontSize: 14, fontWeight: 700, color: '#166534', marginBottom: 5 }}>
                  Key Metrics Achieved:
                </h4>
                <ul
                  style={{
                    fontSize: 13,
                    color: '#15803d',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                  }}
                >
                  {activeProject.metrics.map((m) => (
                    <li key={m}>✓ {m}</li>
                  ))}
                </ul>
              </div>
            )}
            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ width: '100%', textAlign: 'center', display: 'block' }}
            >
              Build a Similar Solution
            </Link>
          </>
        )}
      </Modal>

      <section className="cta">
        <div className="container">
          <h2>Have a Similar Project in Mind?</h2>
          <p>Let&apos;s collaborate to build an industry-leading digital product for your business.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
