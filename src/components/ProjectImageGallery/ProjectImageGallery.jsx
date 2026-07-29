"use client";
import "./ProjectImageGallery.css";


export default function ProjectImageGallery() {
  return (
    <section className="project-images">
      <div className="project-images-container">
        {[2, 3, 4, 5, 6].map((index) => (
          <div className="project-img" key={index}>
            <div className="project-img-wrapper"><img src={`/project/sample-project-${index}.jpg`} alt="" /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
