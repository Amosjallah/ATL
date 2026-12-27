import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">A-TECH LIMITED • KASOA WEIJA</div>
            <h1>
              Building Digital <span>Solutions</span> That Drive Growth
            </h1>
            <p>
              We design, build, and scale modern websites, custom software, mobile apps, and
              digital marketing systems tailored for ambitious businesses.
            </p>
            <div className="hero-btns">
              <Link to="/contact" className="btn btn-primary">
                Start a Project
              </Link>
              <Link to="/portfolio" className="btn btn-outline">
                View Our Work
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>250+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>45+</h3>
                <p>Industries Served</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="/images/hero-team.jpg"
              alt="A-TECH LIMITED Tech Leader"
              style={{
                width: '100%',
                maxWidth: 480,
                borderRadius: 20,
                objectFit: 'cover',
                boxShadow: 'var(--shadow-hover)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Core Pillars / Benefits */}
      <section className="benefits" style={{ padding: '90px 0' }}>
        <div className="container">
          <div className="section-header text-center" style={{ maxWidth: 700, margin: '0 auto 50px' }}>
            <div className="section-tag">Core Capabilities</div>
            <h2>Why Partner With A-TECH LIMITED</h2>
            <p>
              Our multidisciplinary team combines engineering rigor, user-centered design, and
              growth strategy to deliver measurable business results.
            </p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <span className="number">01</span>
              <div className="benefit-icon">
                <i className="fas fa-laptop-code"></i>
              </div>
              <h3>Web &amp; E-Commerce Platforms</h3>
              <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 15 }}>
                Fast, responsive, SEO-ready websites and online stores designed to convert visitors
                into loyal customers.
              </p>
              <ul>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Modern React &amp; Next.js Architecture
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Mobile-First Responsive Layouts
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  High-Speed Performance Optimization
                </li>
              </ul>
            </div>

            <div className="benefit-card">
              <span className="number">02</span>
              <div className="benefit-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Custom Software &amp; SaaS</h3>
              <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 15 }}>
                Bespoke software applications engineered for high throughput, seamless API
                integration, and enterprise reliability.
              </p>
              <ul>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Scalable Cloud Microservices Architecture
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Native iOS &amp; Android Mobile Apps
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Automated Enterprise Workflow Systems
                </li>
              </ul>
            </div>

            <div className="benefit-card">
              <span className="number">03</span>
              <div className="benefit-icon">
                <i className="fas fa-paint-brush"></i>
              </div>
              <h3>UI/UX Design &amp; Growth SEO</h3>
              <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 15 }}>
                User-centered product interfaces, reusable design systems, and data-driven digital
                marketing campaigns built to convert.
              </p>
              <ul>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Wireframing, Prototyping &amp; Figma Systems
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Technical SEO &amp; Conversion Optimization
                </li>
                <li>
                  <i className="fas fa-check-circle text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Brand Identity &amp; Performance Marketing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Workflow Section */}
      <section style={{ padding: '80px 0', background: 'var(--light)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 40px' }}>
            <div className="section-tag">Methodology</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Our Proven 5-Step Delivery Lifecycle</h2>
            <p style={{ color: 'var(--gray)', marginTop: 10 }}>
              We follow a disciplined, agile lifecycle to ensure projects are delivered on schedule,
              within budget, and to exact specifications.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
              gap: 20,
            }}
          >
            {[
              { step: '01', title: 'Discovery', desc: 'Align on goals, audience, and project scope.' },
              { step: '02', title: 'UI/UX Design', desc: 'Wireframes, prototypes, and user journey maps.' },
              { step: '03', title: 'Development', desc: 'Clean, scalable code built in weekly sprints.' },
              { step: '04', title: 'QA & Testing', desc: 'Automated and manual verification across devices.' },
              { step: '05', title: 'Launch', desc: 'Smooth deployment, handover, and growth support.' },
            ].map((item) => (
              <div
                key={item.step}
                className="process-card"
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: 24,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: 'var(--primary)',
                    marginBottom: 8,
                  }}
                >
                  {item.step}
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{item.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--gray)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Transform Your Digital Presence?</h2>
          <p>Let&apos;s build a fast, modern product that drives real business growth.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
