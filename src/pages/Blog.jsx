import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Modal from '../components/Modal';

const FEATURED = {
  tag: 'Software Architecture',
  readTime: '6 Min Read',
  title: 'Architecting High-Throughput Microservices with Next.js & Node.js',
  summary:
    'A comprehensive guide to breaking down monolithic web applications into resilient, cloud-native microservices capable of scaling to millions of concurrent users.',
  body: 'Monolithic codebases eventually hit scalability bottlenecks when engineering teams grow. In this article, our team details how A-TECH LIMITED transitions monoliths into modular, maintainable services.',
  img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
  author: 'Mr Okasha',
  authorImg: '/images/team-okasha.jpg',
  date: 'Aug 28, 2026',
  ctaLabel: 'Discuss Architecture Support',
};

const POSTS = [
  {
    id: 2,
    tag: 'Frontend Engineering',
    readTime: '4 Min Read',
    title: 'Core Web Vitals 2026: Optimization Playbook',
    summary:
      'Learn key strategies to achieve sub-second page loads, eliminate layout shifts, and maximize search index rankings.',
    body: 'Fast load speed is directly correlated with e-commerce conversion rates and organic search position. Learn how React SSR, WebP compression, and deferred JS execution yield 95+ performance scores.',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    ctaLabel: 'Request Web Audit',
  },
  {
    id: 3,
    tag: 'Cloud Security',
    readTime: '5 Min Read',
    title: 'Zero-Trust Security Frameworks for SaaS',
    summary:
      'How modern SaaS platforms implement continuous identity verification, encrypted data vaults, and compliance.',
    body: 'Zero-trust dictates that no entity is trusted by default. Explore multi-factor access protocols, encrypted database vaults, and automated compliance logging.',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    ctaLabel: 'Schedule Security Audit',
  },
  {
    id: 4,
    tag: 'UI/UX Design',
    readTime: '5 Min Read',
    title: 'Building Scalable Design Systems in Figma',
    summary:
      'Streamline design-to-development handoffs with standardized UI tokens, accessible component libraries, and automated exports.',
    body: 'Design systems accelerate product delivery by providing reusable visual components. Discover how we construct Figma auto-layout tokens that sync seamlessly with CSS variables.',
    img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&h=400&fit=crop',
    ctaLabel: 'Consult Our Design Team',
  },
  {
    id: 5,
    tag: 'Mobile Apps',
    readTime: '5 Min Read',
    title: 'Flutter vs. React Native in 2026',
    summary:
      'A practical comparison of rendering performance, developer velocity, and long-term maintenance for cross-platform mobile apps.',
    body: 'Choosing the right cross-platform framework saves months of development time. We compare Flutter and React Native across real client projects so you can pick the best fit.',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
    ctaLabel: 'Plan Your Mobile App',
  },
  {
    id: 6,
    tag: 'Digital Marketing',
    readTime: '4 Min Read',
    title: 'Technical SEO Checklist for High-Growth SaaS',
    summary:
      'Boost organic traffic and conversion rates with structured schema markup, clean URL architecture, and crawl optimization.',
    body: 'Strong content only ranks when search engines can crawl and index it cleanly. Learn how to configure sitemaps, canonical URLs, JSON-LD structured data, and internal linking hubs.',
    img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop',
    ctaLabel: 'Request an SEO Review',
  },
  {
    id: 7,
    tag: 'AI & Automation',
    readTime: '6 Min Read',
    title: 'Integrating Practical AI Workflows into Apps',
    summary:
      'Discover how growing teams embed smart document processing, chat assistants, and automated reporting into existing platforms.',
    body: 'AI delivers the highest ROI when focused on repetitive operational bottlenecks. See how teams automate invoice extraction, customer triage, and executive summaries.',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    ctaLabel: 'Explore AI Integration',
  },
];

export default function Blog() {
  const [activePost, setActivePost] = useState(null);
  const [email, setEmail] = useState('');

  return (
    <>
      <PageBanner
        title="Latest Technology Insights & Articles"
        subtitle="Engineering tutorials, cloud architecture trends, and digital transformation guides"
        pageName="Blog"
        variant="blog"
      />

      <section style={{ padding: '80px 0 100px' }}>
        <div className="container">
          {/* Featured Article */}
          <div
            style={{
              background: 'var(--light)',
              border: '1px solid var(--border)',
              borderRadius: 20,
              overflow: 'hidden',
              marginBottom: 60,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              boxShadow: 'var(--shadow)',
            }}
          >
            <img
              src={FEATURED.img}
              alt={FEATURED.title}
              style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover' }}
            />
            <div
              style={{
                padding: '45px 40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 15,
                  marginBottom: 15,
                  fontSize: 13,
                  color: 'var(--primary)',
                  fontWeight: 700,
                }}
              >
                <span>
                  <i className="fas fa-tag"></i> {FEATURED.tag}
                </span>
                <span>•</span>
                <span>
                  <i className="fas fa-clock"></i> {FEATURED.readTime}
                </span>
              </div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 15, lineHeight: 1.3 }}>
                {FEATURED.title}
              </h2>
              <p style={{ color: 'var(--gray)', fontSize: 15, lineHeight: 1.7, marginBottom: 25 }}>
                {FEATURED.summary}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 15,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={FEATURED.authorImg}
                    alt={FEATURED.author}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center 22%',
                    }}
                  />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{FEATURED.author}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{FEATURED.date}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '8px 20px', fontSize: 14 }}
                  onClick={() => setActivePost(FEATURED)}
                >
                  Read Full Article
                </button>
              </div>
            </div>
          </div>

          {/* Blog Grid */}
          <div
            className="blog-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
              gap: 35,
            }}
          >
            {POSTS.map((post) => (
              <div
                key={post.id}
                style={{
                  background: 'white',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <img
                  src={post.img}
                  alt={post.title}
                  style={{ width: '100%', height: 200, objectFit: 'cover' }}
                />
                <div style={{ padding: 25 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--primary)',
                      marginBottom: 8,
                    }}
                  >
                    {post.tag} • {post.readTime}
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 12 }}>{post.title}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
                    {post.summary}
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%', fontSize: 13, padding: 8 }}
                    onClick={() => setActivePost(post)}
                  >
                    Read Article
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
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
            <div className="section-tag">Explore Topics</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Browse Articles by Category</h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
              gap: 25,
            }}
          >
            {[
              { icon: 'fa-code', title: 'Web Development', desc: 'Performance, frameworks, and modern frontend craft.' },
              { icon: 'fa-layer-group', title: 'Software Architecture', desc: 'Microservices, APIs, and scalable backend design.' },
              { icon: 'fa-mobile-alt', title: 'Mobile Engineering', desc: 'Flutter, React Native, and mobile UX patterns.' },
              { icon: 'fa-paint-brush', title: 'UI/UX & Design', desc: 'Design systems, accessibility, and prototyping.' },
              { icon: 'fa-chart-line', title: 'Growth & SEO', desc: 'Technical SEO, analytics, and conversion strategy.' },
            ].map((cat) => (
              <div
                key={cat.title}
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: 28,
                  textAlign: 'center',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    background: 'rgba(255,107,0,0.1)',
                    color: 'var(--primary)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    margin: '0 auto 15px',
                  }}
                >
                  <i className={`fas ${cat.icon}`}></i>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{cat.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--gray)' }}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Guides */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 45px' }}>
            <div className="section-tag">Video Guides</div>
            <h2 style={{ fontSize: 34, fontWeight: 800 }}>Featured Engineering Walkthroughs</h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: 30,
            }}
          >
            {[
              { time: '12 Min Watch', title: 'Speeding Up Slow Web Apps with Caching', desc: 'Step-by-step look at edge caching, lazy loading, and asset optimization.' },
              { time: '18 Min Watch', title: 'From Figma Prototype to Production UI', desc: 'How our designers and engineers collaborate using shared tokens to ship faster.' },
              { time: '15 Min Watch', title: 'Turning Website Visitors into Qualified Leads', desc: 'Practical layout, copywriting, and technical SEO tweaks that improve conversions.' },
            ].map((v) => (
              <div
                key={v.title}
                style={{
                  background: 'var(--dark)',
                  color: 'white',
                  borderRadius: 16,
                  padding: 30,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 200,
                }}
              >
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                    <i className="fas fa-play-circle" style={{ marginRight: 6 }}></i> {v.time}
                  </span>
                  <h3 style={{ fontSize: 19, fontWeight: 700, margin: '12px 0 10px' }}>{v.title}</h3>
                  <p style={{ fontSize: 14, color: '#ccc', lineHeight: 1.6 }}>{v.desc}</p>
                </div>
                <Link
                  to="/contact"
                  style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14, marginTop: 18 }}
                >
                  Request Session Deck <i className="fas fa-arrow-right" style={{ marginLeft: 4 }}></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={!!activePost} onClose={() => setActivePost(null)}>
        {activePost && (
          <>
            <span
              style={{
                color: 'var(--primary)',
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {activePost.tag}
            </span>
            <h2 style={{ fontSize: 24, fontWeight: 700, margin: '8px 0 15px' }}>
              {activePost.title}
            </h2>
            <p style={{ color: 'var(--gray)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              {activePost.body}
            </p>
            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ width: '100%', textAlign: 'center', display: 'block' }}
            >
              {activePost.ctaLabel}
            </Link>
          </>
        )}
      </Modal>

      <section className="cta">
        <div className="container">
          <h2>Subscribe to A-TECH Bi-Weekly Insights</h2>
          <p>Join technology leaders receiving our engineering &amp; growth newsletter.</p>
          <div style={{ maxWidth: 500, margin: '25px auto 0' }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed successfully!');
                setEmail('');
              }}
              style={{ display: 'flex' }}
            >
              <input
                type="email"
                placeholder="Enter your business email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: '14px 20px',
                  borderRadius: '30px 0 0 30px',
                  border: 'none',
                  flex: 1,
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '14px 25px',
                  borderRadius: '0 30px 30px 0',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
