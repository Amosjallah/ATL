import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

export default function About() {
  return (
    <>
      <PageBanner
        title="About A-TECH LIMITED"
        subtitle="Building modern technology solutions for forward-thinking enterprises worldwide"
        pageName="About Us"
        variant="about"
      />

      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: 50,
              alignItems: 'center',
            }}
          >
            <div>
              <div className="section-tag">Who We Are</div>
              <h2 style={{ fontSize: 34, fontWeight: 800, marginBottom: 18 }}>
                Engineering Reliable Digital Products Since 2016
              </h2>
              <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginBottom: 18 }}>
                We empower organizations by building scalable, secure, and intuitive digital
                experiences that deliver real, measurable impact. From our sole headquarters in
                Kasoa Weija, our team serves startups, SMEs, and growing enterprises.
              </p>
              <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginBottom: 25 }}>
                Whether you need a high-converting corporate website, custom software platform,
                mobile application, or growth SEO strategy, we partner closely with you from
                discovery to launch.
              </p>
              <Link to="/team" className="btn btn-primary">
                Meet Our Team
              </Link>
            </div>
            <div>
              <img
                src="/images/about-team.jpg"
                alt="A-TECH LIMITED Engineering Team"
                style={{
                  width: '100%',
                  borderRadius: 18,
                  boxShadow: 'var(--shadow-hover)',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section style={{ padding: '70px 0', background: 'var(--light)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Core Values</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>What Drives Our Work</h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
              gap: 25,
            }}
          >
            {[
              {
                icon: 'fa-bullseye',
                title: 'Client-Centricity',
                desc: 'We align every technical decision with your business objectives.',
              },
              {
                icon: 'fa-lightbulb',
                title: 'Practical Innovation',
                desc: 'Modern frameworks applied thoughtfully to solve real problems.',
              },
              {
                icon: 'fa-handshake',
                title: 'Radical Transparency',
                desc: 'Clear milestones, honest timelines, and open communication.',
              },
              {
                icon: 'fa-rocket',
                title: 'Execution Speed',
                desc: 'Weekly sprints that turn ideas into working software fast.',
              },
            ].map((val) => (
              <div
                key={val.title}
                style={{
                  background: 'white',
                  padding: 28,
                  borderRadius: 16,
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <i
                  className={`fas ${val.icon} text-primary`}
                  style={{ fontSize: 26, marginBottom: 14 }}
                ></i>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{val.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.6 }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 50px' }}>
            <div className="section-tag">History &amp; Growth</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Our Journey of Innovation</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
              gap: 25,
            }}
          >
            {[
              {
                year: '2016',
                title: 'Company Founded',
                desc: 'Launched as a boutique development studio focusing on custom web applications and UI design.',
              },
              {
                year: '2019',
                title: 'Enterprise Scale',
                desc: 'Expanded services to include custom SaaS architecture, mobile apps, and growth marketing.',
              },
              {
                year: '2022',
                title: 'Kasoa Weija Headquarters',
                desc: 'Established our sole branch in Kasoa Weija, growing our dedicated engineering and design team.',
              },
              {
                year: '2026',
                title: 'Next-Gen Cloud Solutions',
                desc: 'Surpassed 250+ delivered projects with 98% client satisfaction and practical AI integrations.',
              },
            ].map((m) => (
              <div
                key={m.year}
                style={{
                  background: 'var(--light)',
                  padding: '30px 20px',
                  borderRadius: 12,
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: 'var(--primary)',
                    marginBottom: 5,
                  }}
                >
                  {m.year}
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{m.title}</h4>
                <p style={{ fontSize: 13, color: '#666' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Want to Collaborate with Our Team?</h2>
          <p>Partner with an engineering team dedicated to your long-term success.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
