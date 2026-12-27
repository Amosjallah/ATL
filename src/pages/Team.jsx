import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const TEAM = [
  {
    name: 'Mr Okasha',
    dept: 'exec',
    role: 'Chief Executive Officer & Founder',
    bio: '4+ years in enterprise IT, SaaS scaling.',
    img: '/images/team-okasha.jpg',
    position: 'center 22%',
    socialIcon: 'fa-twitter',
  },
  {
    name: 'Mr Kashman',
    dept: 'eng',
    role: 'Junior Developer',
    bio: 'Your systems expert, very good at coding and designing.',
    img: '/images/team-kashman.jpg',
    position: '68% 22%',
    socialIcon: 'fa-github',
  },
  {
    name: 'Mr Enoch',
    dept: 'design',
    role: 'Manager',
    bio: 'Very good at managing your projects and making sure they are completed on time.',
    img: '/images/team-enoch.jpg',
    position: 'center',
    socialIcon: 'fa-dribbble',
  },
];

export default function Team() {
  const [filter, setFilter] = useState('all');

  const visibleTeam = filter === 'all' ? TEAM : TEAM.filter((m) => m.dept === filter);

  return (
    <>
      <PageBanner
        title="Meet Our Team"
        subtitle="The leadership, developers, and managers powering A-TECH LIMITED"
        pageName="Our Team"
        variant="team"
      />

      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="filter-btns">
            {[
              { key: 'all', label: 'All Members' },
              { key: 'exec', label: 'Leadership' },
              { key: 'eng', label: 'Engineering' },
              { key: 'design', label: 'Management' },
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
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
              gap: 30,
            }}
          >
            {visibleTeam.map((member) => (
              <div
                key={member.name}
                className="team-member-card"
                style={{
                  background: 'white',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                  textAlign: 'center',
                  padding: '30px 20px',
                }}
              >
                <img
                  src={member.img}
                  alt={member.name}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: member.position,
                    margin: '0 auto 18px',
                    border: '3px solid var(--primary)',
                  }}
                />
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{member.name}</h3>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: 12,
                  }}
                >
                  {member.role}
                </span>
                <p style={{ color: '#666', fontSize: 13, lineHeight: 1.5, marginBottom: 15 }}>
                  {member.bio}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, fontSize: 14 }}>
                  <a href="#linkedin" style={{ color: 'var(--gray)' }}>
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="#social" style={{ color: 'var(--gray)' }}>
                    <i className={`fab ${member.socialIcon}`}></i>
                  </a>
                  <a href="#email" style={{ color: 'var(--gray)' }}>
                    <i className="fas fa-envelope"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        style={{
          padding: '80px 0',
          background: 'var(--light)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Our Culture</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Values That Guide Our Team</h2>
            <p style={{ color: 'var(--gray)', marginTop: 10 }}>
              Every project shipped from our Kasoa Weija office reflects four shared commitments.
            </p>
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
                icon: 'fa-award',
                title: 'Quality Craftsmanship',
                desc: 'We write clean, maintainable code and design crisp interfaces built to scale with your business.',
              },
              {
                icon: 'fa-comments',
                title: 'Clear Communication',
                desc: 'You work directly with the people building your product—no confusing jargon or hidden surprises.',
              },
              {
                icon: 'fa-users',
                title: 'User-First Thinking',
                desc: 'Every layout, button, and workflow is shaped around making life simpler for your customers.',
              },
              {
                icon: 'fa-clock',
                title: 'On-Time Delivery',
                desc: 'Disciplined milestones and weekly progress reviews keep every launch firmly on schedule.',
              },
            ].map((val) => (
              <div
                key={val.title}
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: 28,
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    background: 'rgba(255,107,0,0.1)',
                    color: 'var(--primary)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    marginBottom: 16,
                  }}
                >
                  <i className={`fas ${val.icon}`}></i>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{val.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray)', lineHeight: 1.6 }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Collaboration</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>How Our Team Works With You</h2>
            <p style={{ color: 'var(--gray)', marginTop: 10 }}>
              A focused, hands-on process designed for speed and accountability.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
              gap: 30,
            }}
          >
            {[
              {
                num: '01',
                title: 'Weekly Sprint Demos',
                desc: 'See real working progress every week, give quick feedback, and watch your product take shape without guesswork.',
              },
              {
                num: '02',
                title: 'Direct Team Access',
                desc: 'Reach our leadership and developers directly via WhatsApp, phone, or in person at our Kasoa Weija branch.',
              },
              {
                num: '03',
                title: 'Smooth Launch & Handover',
                desc: 'Full documentation, team walkthroughs, and post-launch updates ensure you feel confident owning your platform.',
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{ background: 'var(--dark)', color: 'white', borderRadius: 16, padding: 32 }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: 'var(--primary)',
                    marginBottom: 10,
                  }}
                >
                  {item.num}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: '#ccc', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '70px 0', background: 'var(--light)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 30px' }}>
            <div className="section-tag">Expertise</div>
            <h2 style={{ fontSize: 32, fontWeight: 800 }}>Technologies We Build With</h2>
            <p style={{ color: 'var(--gray)', marginTop: 8 }}>
              Modern, reliable tools our engineers and designers use daily.
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
              maxWidth: 780,
              margin: '0 auto',
            }}
          >
            {[
              'React',
              'Next.js',
              'Node.js',
              'Python & Django',
              'Flutter',
              'PostgreSQL',
              'MongoDB',
              'Figma',
              'Technical SEO',
            ].map((t) => (
              <span key={t} className="tech-badge" style={{ padding: '10px 20px', fontSize: 14 }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Work With Our Team?</h2>
          <p>Tell us about your project and let&apos;s build something remarkable together.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
