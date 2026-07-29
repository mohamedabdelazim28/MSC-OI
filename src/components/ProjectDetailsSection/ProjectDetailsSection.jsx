"use client";
import "./ProjectDetailsSection.css";
import Copy from "@/components/Copy/Copy";


export default function ProjectDetailsSection() {
  return (
    <section className="project-details">
      <Copy animateOnScroll={true}>
        <div className="details"><p>Concept</p><h3>Microsoft Student Clubs OI helps students learn technical fundamentals, practice through challenges, and collaborate inside a peer-led community.</h3></div>
        <div className="details"><p>Community</p><h3>Connected to the Microsoft Learn Student Ambassadors ecosystem</h3></div>
        <div className="details"><p>Platform</p><h3>Courses, game tracks, ranked practice, dashboards, and progress summaries</h3></div>
        <div className="details"><p>Audience</p><h3>Students growing from foundations to applied software projects</h3></div>
        <div className="details"><p>Owner</p><h3>Microsoft Student Clubs OI</h3></div>
      </Copy>
    </section>
  );
}
