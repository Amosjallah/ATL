import { Link } from 'react-router-dom';

export default function PageBanner({ title, subtitle, pageName, variant }) {
  return (
    <section className={`page-banner ${variant ? `page-banner--${variant}` : ''}`}>
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>{pageName}</span>
        </div>
      </div>
    </section>
  );
}
