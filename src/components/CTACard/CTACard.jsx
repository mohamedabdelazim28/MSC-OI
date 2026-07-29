"use client";
import "./CTACard.css";
import React from "react"; // Added for JSX prop types
import Button from "../Button/Button";
import Copy from "../Copy/Copy";

/**
 * CTACard component props.
 * Accepts ReactNode for rich text (allows spans, markup).
 */
// Removed redundant first CTACard definition

const ArticleIcon = ({ size = 12 }) => (
  <svg
    aria-hidden="true"
    fill="none"
    height={size}
    viewBox="0 0 24 24"
    width={size}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7 4.5h8.5L19 8v11.5H7z"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path d="M15.5 4.5V8H19" stroke="currentColor" strokeWidth="1.6" />
    <path d="M10 11.5h6M10 15h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
  </svg>
);

// Duplicate CTACard definition removed to avoid redeclaration.
const CTACard = ({
  eyebrow = "Microsoft Student Clubs OI",
  intro = <>MSC OI is a student technology community connected to the Microsoft Learn Student Ambassadors ecosystem, built around learning, practice, collaboration, and technical growth.</>,
  primaryLabel = "Join the platform",
  primaryHref = "/contact",
  title = <>Learn by doing</>,
  firstParagraph = <>Members move through technical tracks, practical sessions, and challenges designed to connect fundamentals with real implementation.</>,
  secondParagraph = <>The platform keeps courses, practice modes, rankings, and progress in one place so students can see what to learn next.</>,
  secondaryLabel = "Explore courses",
  secondaryHref = "/courses",
}) => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-copy">
          <div className="cta-col">
            <Copy animateOnScroll={true}>
              <p className="sm">{eyebrow}</p>
            </Copy>
          </div>

          <div className="cta-col">
            <Copy animateOnScroll={true}>
              <p className="lg">{intro}</p>
            </Copy>

            <Button
              animateOnScroll={true}
              delay={0.25}
              variant="dark"
              href={primaryHref}
            >
              {primaryLabel}
            </Button>
          </div>
        </div>

        <div className="cta-card">
          <div className="cta-card-copy">
            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <h3>{title}</h3>
              </Copy>
            </div>

            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <p>{firstParagraph}</p>

                <p>{secondParagraph}</p>
              </Copy>

              <Button
                animateOnScroll={true}
                delay={0.25}
                variant="light"
                icon={ArticleIcon}
                href={secondaryHref}
              >
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTACard;
