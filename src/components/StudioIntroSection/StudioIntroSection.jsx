"use client";
import "./StudioIntroSection.css";
import Copy from "@/components/Copy/Copy";


export default function StudioIntroSection() {
  return (
    <section className="studio-copy">
      <div className="container">
        <div className="studio-copy-img"><img src="/studio/studio-header.jpg" alt="" /></div>
        <Copy animateOnScroll={true}>
          <p className="lg">Microsoft Student Clubs OI is a student technology community connected to the Microsoft Learn Student Ambassadors ecosystem. The club helps students build practical skills through learning paths, workshops, technical practice, and peer collaboration.</p>
          <p className="lg">The platform reflects that mission: course tracks guide the learning journey, game modes create repeatable practice, dashboards show progress, and community sections keep members connected to what comes next.</p>
        </Copy>
      </div>
    </section>
  );
}
