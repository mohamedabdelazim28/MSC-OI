"use client";
import "./ClientReviewsSection.css";
import Copy from "@/components/Copy/Copy";
import ClientReviews from "@/components/ClientReviews/ClientReviews";


export default function ClientReviewsSection() {
  return (
    <>
      <section className="client-reviews-header-container">
        <div className="container">
          <div className="client-reviews-header-content">
            <div className="client-reviews-header">
              <Copy animateOnScroll={true} delay={0.25}>
                <h1>Platform signals</h1>
              </Copy>
            </div>
            <div className="arrow">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 32 32" fill="none" className="icon">
                <path d="M16 26.6665L16 5.33317" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M22.6667 19.9999L16 26.6665L9.33337 19.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </div>
            <div className="client-reviews-header-copy">
              <Copy animateOnScroll={true} delay={0.25}>
                <p className="lg">A live readout of the courses, practice modes, progress systems, and community spaces inside MSC OI.</p>
              </Copy>
            </div>
          </div>
        </div>
      </section>
      <ClientReviews />
    </>
  );
}
