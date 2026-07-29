"use client";
import "./HomeHeroSection.css";

/**
 * @param {object} props
 * @param {string} [props.title]
 * @param {string} [props.eyebrow]
 * @param {string} [props.meta]
 * @param {React.ReactNode} [props.description]
 * @param {string} [props.ctaLabel]
 * @param {string} [props.ctaHref]
 */
export default function HomeHeroSection({
  title = "Microsoft Student Clubs OI",
  eyebrow = "Student technology community",
  meta = "Courses / Practice / Community",
  description = "A Microsoft Learn Student Ambassadors-connected community helping students learn technical skills, practice consistently, and grow through peer collaboration.",
  ctaLabel = "Start learning",
  ctaHref = "/courses",
}) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-utility-row" aria-hidden="true">
          <span>01 / Learning system</span>
          <span>Cairo / Online</span>
        </div>
        <div className="hero-content-main">
          <div className="hero-header">
            <div className="hero-meta-row" aria-label="Platform signals">
              <p className="sm">{eyebrow}</p>
              <p className="sm">{meta}</p>
            </div>
            <div className="hero-title-lockup">
              <span className="hero-title-index" aria-hidden="true">MSC-01</span>
              <h1>{title}</h1>
            </div>
            <div className="hero-supporting-copy">
              <p className="lg">{description}</p>
              <span aria-hidden="true">Learn / Build / Rank</span>
            </div>
            <div className="hero-actions">
              <a className="hero-primary-link" href={ctaHref}>
                {ctaLabel}
              </a>
              <a className="hero-secondary-link" href="/game">
                Practice arena
              </a>
            </div>
          </div>

          <div className="hero-signal-panel" aria-label="MSC OI highlights">
            {[
              ["06", "technical tracks"],
              ["24/7", "practice access"],
              ["XP", "ranked progress"],
            ].map(([value, label], index) => (
              <div className="hero-signal" key={label}>
                <small aria-hidden="true">0{index + 1}</small>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-edge-caption" aria-hidden="true">Student technology community / MSC OI</div>
      </div>
    </section>
  );
}
