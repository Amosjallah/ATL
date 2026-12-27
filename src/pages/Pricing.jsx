import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const PLANS = [
  {
    name: 'Starter',
    subtitle: 'For startups & small businesses',
    monthly: 'GH₵999',
    annual: 'GH₵799',
    features: [
      'Responsive 5-Page Business Website',
      'Mobile-First UI/UX Layout',
      'Basic Technical SEO Setup',
      'Contact & WhatsApp Integration',
      '1 Month Post-Launch Support',
    ],
    featured: false,
  },
  {
    name: 'Growth',
    subtitle: 'For scaling brands & web apps',
    monthly: 'GH₵2,499',
    annual: 'GH₵1,999',
    features: [
      'Custom React / Next.js Web Application',
      'Full Figma Design System & Prototypes',
      'CMS / Dashboard & API Integration',
      'Advanced SEO & Analytics Tracking',
      '3 Months Priority Developer Support',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    subtitle: 'Tailored software & mobile solutions',
    monthly: 'Custom',
    annual: 'Custom',
    features: [
      'Custom SaaS or Mobile App (Flutter)',
      'Dedicated Engineering & Design Squad',
      'Custom DevOps Cloud Architecture',
      'Weekly Executive Sprint Demos',
      'Dedicated SLA & Ongoing Evolution',
    ],
    featured: false,
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <>
      <PageBanner
        title="Transparent Pricing Plans"
        subtitle="Simple, predictable packages designed to grow with your business"
        pageName="Pricing"
        variant="pricing"
      />

      <section style={{ padding: '80px 0 100px' }}>
        <div className="container">
          {/* Monthly / Annual Toggle */}
          <div className="pricing-toggle" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginBottom: 50 }}>
            <span style={{ fontWeight: !isAnnual ? 700 : 500, color: !isAnnual ? 'var(--dark)' : '#888' }}>
              Monthly
            </span>
            <button
              type="button"
              onClick={() => setIsAnnual((prev) => !prev)}
              aria-label="Toggle annual pricing"
              style={{
                width: 56,
                height: 30,
                borderRadius: 999,
                border: 'none',
                background: isAnnual ? 'var(--primary)' : '#ccc',
                position: 'relative',
                cursor: 'pointer',
                transition: '0.25s',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  left: isAnnual ? 29 : 3,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'white',
                  transition: '0.25s',
                }}
              />
            </button>
            <span style={{ fontWeight: isAnnual ? 700 : 500, color: isAnnual ? 'var(--dark)' : '#888' }}>
              Annual <span className="discount-badge">Save 20%</span>
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))',
              gap: 30,
              alignItems: 'stretch',
            }}
          >
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                style={{
                  background: plan.featured ? 'var(--dark)' : 'white',
                  color: plan.featured ? 'white' : 'var(--dark)',
                  border: plan.featured ? '2px solid var(--primary)' : '1px solid var(--border)',
                  borderRadius: 20,
                  padding: '40px 30px',
                  boxShadow: plan.featured ? 'var(--shadow-hover)' : 'var(--shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {plan.featured && (
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      background: 'var(--primary)',
                      color: 'white',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: 999,
                      marginBottom: 14,
                      textTransform: 'uppercase',
                    }}
                  >
                    Most Popular
                  </span>
                )}
                <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{plan.name}</h3>
                <p style={{ fontSize: 14, color: plan.featured ? '#bbb' : 'var(--gray)', marginBottom: 22 }}>
                  {plan.subtitle}
                </p>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 800,
                    color: 'var(--primary)',
                    marginBottom: 24,
                  }}
                >
                  {isAnnual ? plan.annual : plan.monthly}
                  {plan.monthly !== 'Custom' && (
                    <span style={{ fontSize: 16, color: '#999', fontWeight: 500 }}>/mo</span>
                  )}
                </div>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    marginBottom: 30,
                    flex: 1,
                    fontSize: 14,
                  }}
                >
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <i className="fas fa-check-circle text-primary"></i> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={plan.featured ? 'btn btn-primary' : 'btn btn-outline'}
                  style={{
                    textAlign: 'center',
                    ...(plan.featured ? {} : {}),
                  }}
                >
                  {plan.monthly === 'Custom' ? 'Request Custom Quote' : 'Get Started'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Need a Custom Package?</h2>
          <p>Our team can assemble a tailored agreement to match your exact roadmap.</p>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ background: 'white', color: 'var(--dark)', fontWeight: 700 }}
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </>
  );
}
