import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const FAQ_ITEMS = [
  {
    q: 'What core services does A-TECH LIMITED specialize in?',
    a: 'A-TECH LIMITED delivers end-to-end digital solutions. Our key pillars include Custom Web Development, Enterprise Software Engineering, Mobile App Development, UI/UX Experience Design, and Growth Digital Marketing & Technical SEO.',
  },
  {
    q: 'Where is your office located?',
    a: 'We operate from our sole branch in Kasoa Weija, Old Barrier, Central Region, Ghana. You can reach our hotline on 024 086 0894 or WhatsApp on 059 332 4653.',
  },
  {
    q: 'How does the project discovery and onboarding process work?',
    a: 'Our onboarding starts with a discovery session where we map your goals, target audience, and KPIs. We then present a clear roadmap, wireframes, and milestone schedule for transparent execution.',
  },
  {
    q: 'What tech stacks and frameworks do your engineers utilize?',
    a: 'We leverage modern technologies including React, Next.js, Node.js, Python/Django, Flutter, PostgreSQL, MongoDB, and Figma—chosen to fit your performance and scalability needs.',
  },
  {
    q: 'What is the typical timeline for a web or software project?',
    a: 'Corporate websites typically take 3 to 5 weeks, custom web apps and e-commerce stores take 6 to 10 weeks, and larger SaaS platforms take 3 to 6 months depending on scope.',
  },
  {
    q: 'Do you offer post-launch maintenance and updates?',
    a: 'Absolutely. We offer ongoing software maintenance plans covering routine application updates, bug fixes, automated backups, performance tuning, and priority developer response times.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Quick answers about our services, timelines, pricing, and collaboration process"
        pageName="FAQ"
        variant="faq"
      />

      <section style={{ padding: '80px 0 100px' }}>
        <div className="container" style={{ maxWidth: 850 }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? 'active' : ''}`}
                style={{ marginBottom: 16 }}
              >
                <div
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{ cursor: 'pointer' }}
                >
                  {item.q}
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <div className="faq-answer-inner">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Have a Unique Question or Project Inquiry?</h2>
          <p>Reach out to our Kasoa Weija team and we&apos;ll respond within 24 hours.</p>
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
