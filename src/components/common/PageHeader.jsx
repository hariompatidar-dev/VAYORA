import { Link } from "react-router-dom";
import "./PageHeader.css";

export default function PageHeader({
  breadcrumbs = [],
  title,
  description,
  eyebrow,
  accentImage,
  accentAlt = "",
  className = "",
  children,
}) {
  return (
    <header
      className={`page-header ${accentImage ? "page-header--accented" : ""} ${className}`.trim()}
    >
      <div className="page-header__inner mx-auto max-w-7xl px-6 lg:px-12">
        <nav className="page-header__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {breadcrumbs.map((crumb, index) => (
            <span
              className="page-header__breadcrumb"
              key={`${crumb.label}-${index}`}
            >
              <span aria-hidden="true">/</span>
              {crumb.href && index < breadcrumbs.length - 1 ? (
                <Link to={crumb.href}>{crumb.label}</Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="page-header__body">
          <div className="page-header__copy">
            {eyebrow && (
              <p className="page-header__eyebrow">
                <span aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1>{title}</h1>
            {description && (
              <p className="page-header__description">{description}</p>
            )}
            {children && <div className="page-header__content">{children}</div>}
          </div>
          {accentImage && (
            <div className="page-header__accent">
              <img src={accentImage} alt={accentAlt} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
