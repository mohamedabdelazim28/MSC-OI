"use client";

import "./TeamProjectsSliderSection.css";
import { useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const projectTeams = [
  {
    id: "project-team-01",
    name: "Interface Crew",
    focus: "Frontend systems",
    img: "/team-cards/team-member-1.jpg",
    alt: "Interface Crew",
    description:
      "Students building React, Next.js, TypeScript, and production-ready UI flows for MSC OI projects.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    id: "project-team-02",
    name: "API Builders",
    focus: "Backend labs",
    img: "/team-cards/team-member-2.jpg",
    alt: "API Builders",
    description:
      "Backend squads working on data models, Supabase integrations, auth flows, and clean service contracts.",
    tags: ["Node.js", "Supabase", "Postgres"],
  },
  {
    id: "project-team-03",
    name: "Arena Makers",
    focus: "Game practice",
    img: "/team-cards/team-member-3.jpg",
    alt: "Arena Makers",
    description:
      "Challenge designers turning technical practice into modes, ranked loops, feedback, and replayable missions.",
    tags: ["Three.js", "Unity", "Logic"],
  },
  {
    id: "project-team-04",
    name: "Product Studio",
    focus: "UI / UX",
    img: "/team-cards/team-member-4.jpg",
    alt: "Product Studio",
    description:
      "Designers shaping dashboards, course flows, mobile screens, and the visual language of the platform.",
    tags: ["Figma", "Motion", "Design"],
  },
  {
    id: "project-team-05",
    name: "Mobile Squad",
    focus: "Cross-platform",
    img: "/team-cards/team-member-5.jpg",
    alt: "Mobile Squad",
    description:
      "Mobile-first teams prototyping Flutter experiences, notification flows, and fast student utilities.",
    tags: ["Flutter", "Kotlin", "Swift"],
  },
];

export function TeamProjectsSliderSection() {
  const railRef = useRef(null);

  const scrollRail = (direction) => {
    const rail = railRef.current;
    if (!rail) return;

    const firstCard = rail.querySelector(".team-projects-slider__card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 360;
    rail.scrollBy({
      left: direction * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section className="team-projects-slider" aria-label="Project team slider">
      <div className="team-projects-slider__header">
        <div>
          <p className="sm">Project teams</p>
          <h2>Minds building the tracks.</h2>
        </div>
        <div className="team-projects-slider__controls">
          <button type="button" aria-label="Previous project team" onClick={() => scrollRail(-1)}>
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next project team" onClick={() => scrollRail(1)}>
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="team-projects-slider__rail" ref={railRef}>
        {projectTeams.map((team, index) => (
          <article className="team-projects-slider__card" id={team.id} key={team.id}>
            <div className="team-projects-slider__image">
              <img src={team.img} alt={team.alt} />
            </div>
            <div className="team-projects-slider__content">
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p className="sm">{team.focus}</p>
                <h3>{team.name}</h3>
              </div>
              <p>{team.description}</p>
              <div className="team-projects-slider__tags">
                {team.tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
