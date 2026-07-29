"use client";
import "./ProjectCreditsSection.css";
import Copy from "@/components/Copy/Copy";


export default function ProjectCreditsSection() {
  return (
    <section className="project-details">
      <Copy animateOnScroll={true}>
        <div className="details"><p>Assembly</p><h3>Rhea Korrin</h3></div>
        <div className="details"><p>Sound</p><h3>Ezra Lowell</h3></div>
        <div className="details"><p>Direction of Form</p><h3>Jun Park</h3></div>
        <div className="details"><p>Production</p><h3>Isla Trent</h3></div>
        <div className="details"><p>Vision Lead</p><h3>Kael Morrow</h3></div>
      </Copy>
    </section>
  );
}
