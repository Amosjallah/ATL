import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import Modal from '../components/Modal';

export default function Contact() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleInquiry = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent successfully. An engineer will get in touch shortly.');
    e.target.reset();
  };

  return (
    <>
      <PageBanner
        title="Contact A-TECH LIMITED Solutions"
        subtitle="Let's discuss how our technology engineering team can transform your business"
        pageName="Contact Us"
        variant="contact"
      />

      {/* Single Branch: Kasoa Weija */}
      <section style={{ padding: '60px 0 20px' }}>
        <div className="container">
          <div style={{ maxWidth: 460, margin: '0 auto 60px' }}>
            <div
              className="process-card"
              style={{
                background: 'var(--light)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: 30,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: 'var(--primary)',
                  color: 'white',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  margin: '0 auto 18px',
                }}
              >
                <i className="fas fa-building"></i>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>
                Kasoa Weija Branch
              </h3>
              <p style={{ color: '#666', fontSize: 14, lineHeight: 1.6, marginBottom: 15 }}>
                Kasoa Weija, Old Barrier
                <br />
                Central Region, Ghana
              </p>
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--dark)',
                  fontWeight: 600,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  alignItems: 'center',
                }}
              >
                <span>
                  <i className="fas fa-phone-alt text-primary" style={{ marginRight: 6 }}></i>{' '}
                  Hotline:{' '}
                  <a href="tel:+233240860894" style={{ color: 'inherit' }}>
                    024 086 0894
                  </a>
                </span>
                <span>
                  <i className="fab fa-whatsapp text-primary" style={{ marginRight: 6 }}></i>{' '}
                  WhatsApp:{' '}
                  <a
                    href="https://wa.me/233593324653"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit' }}
                  >
                    059 332 4653
                  </a>
                </span>
                <span>
                  <i className="fas fa-envelope text-primary" style={{ marginRight: 6 }}></i>{' '}
                  info@atech.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Support */}
      <section style={{ padding: '40px 0 100px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
              gap: 60,
              alignItems: 'start',
            }}
          >
            <div>
              <div className="section-tag">Direct Inquiry</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 20 }}>Send Us a Message</h2>
              <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginBottom: 30 }}>
                Have a specific project scope, RFP, or system question? Submit your details and our
                technical solutions team will review and reach out within 24 hours.
              </p>

              <div
                style={{
                  background: 'linear-gradient(135deg, var(--dark), var(--dark-2))',
                  color: 'white',
                  padding: 30,
                  borderRadius: 16,
                  marginBottom: 25,
                }}
              >
                <h4
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: 8,
                  }}
                >
                  <i className="fas fa-headset" style={{ marginRight: 8 }}></i> 24/7 SLA Emergency
                  Support
                </h4>
                <p style={{ fontSize: 13, color: '#ccc', lineHeight: 1.5 }}>
                  Reach our team directly via hotline or WhatsApp for urgent inquiries.
                </p>
                <div
                  style={{
                    marginTop: 15,
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div>
                    <i
                      className="fas fa-phone-alt"
                      style={{ color: 'var(--primary)', marginRight: 8 }}
                    ></i>
                    Hotline:{' '}
                    <a href="tel:+233240860894" style={{ color: 'white', textDecoration: 'none' }}>
                      024 086 0894
                    </a>
                  </div>
                  <div>
                    <i className="fab fa-whatsapp" style={{ color: '#25D366', marginRight: 8 }}></i>
                    WhatsApp:{' '}
                    <a
                      href="https://wa.me/233593324653"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'white', textDecoration: 'none' }}
                    >
                      059 332 4653
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-outline"
                style={{ width: '100%' }}
                onClick={() => setBookingOpen(true)}
              >
                Book Direct 15-Min Discovery Call
              </button>
            </div>

            <div
              style={{
                background: 'white',
                borderRadius: 20,
                padding: 40,
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-hover)',
              }}
            >
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                Project Inquiry Form
              </h3>
              <form onSubmit={handleInquiry}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 20,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 20,
                    marginBottom: 20,
                  }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="024 086 0894"
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                      Service Category
                    </label>
                    <select
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                      }}
                    >
                      <option>Web Development</option>
                      <option>Custom Software / SaaS</option>
                      <option>UI/UX Design</option>
                      <option>Digital Marketing &amp; SEO</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: 25 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Message / Project Scope *
                  </label>
                  <textarea
                    required
                    placeholder="Tell us about your project requirements, timeline, or objectives..."
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      height: 120,
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 14 }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)}>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>
          Book a 15-Min Discovery Call
        </h3>
        <p style={{ color: 'var(--gray)', fontSize: 14, marginBottom: 20 }}>
          Pick a convenient day and our team will call or message you on WhatsApp.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert('Discovery call requested! We will confirm via WhatsApp or email.');
            setBookingOpen(false);
          }}
        >
          <input
            type="text"
            required
            placeholder="Your Name"
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid var(--border)',
              borderRadius: 8,
              marginBottom: 12,
            }}
          />
          <input
            type="tel"
            required
            placeholder="Phone / WhatsApp Number"
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid var(--border)',
              borderRadius: 8,
              marginBottom: 12,
            }}
          />
          <input
            type="date"
            required
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid var(--border)',
              borderRadius: 8,
              marginBottom: 16,
            }}
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Confirm Call Request
          </button>
        </form>
      </Modal>
    </>
  );
}
