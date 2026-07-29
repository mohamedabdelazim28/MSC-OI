"use client";
import "./ProjectHeaderSection.css";
import Copy from "@/components/Copy/Copy";


export default function ProjectHeaderSection() {
  return (
    <section className="project-header">
      <Copy delay={0.75}>
        <p className="lg">Microsoft Student Clubs OI</p>
        <h1>Learn. Practice. Build.</h1>
      </Copy>
    </section>
  );
}
