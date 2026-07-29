"use client";
import "./FeaturedWorkSection.css";
import Copy from "@/components/Copy/Copy";
import FeaturedWork from "@/components/FeaturedWork/FeaturedWork";


export default function FeaturedWorkSection() {
  return (
    <section className="featured-work">
      <div className="container">
        <div className="featured-work-header-content">
          <div className="featured-work-header">
            <Copy animateOnScroll={true} delay={0.25}>
              <h1>Featured Work</h1>
            </Copy>
          </div>
          <div className="arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 32 32" fill="none" className="icon">
              <path d="M16 26.6665L16 5.33317" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M22.6667 19.9999L16 26.6665L9.33337 19.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
          <div className="featured-work-header-copy">
            <Copy animateOnScroll={true} delay={0.25}>
              <p className="lg">From motion to concept, pieces born from quiet sketches, late nights, and just the right amount of chaos.</p>
            </Copy>
          </div>
        </div>
        <FeaturedWork />
      </div>
    </section>
  );
}
