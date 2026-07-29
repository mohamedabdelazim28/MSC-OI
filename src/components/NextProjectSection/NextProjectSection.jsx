"use client";
import "./NextProjectSection.css";
import Copy from "@/components/Copy/Copy";


export default function NextProjectSection() {
  return (
    <section className="next-project">
      <Copy animateOnScroll={true}>
        <p style={{ marginBottom: "1rem" }}>MSC OI</p>
        <h2>Next step</h2>
      </Copy>
      <div className="next-project-img"><div className="next-project-img-wrapper"><img src="/project/next-project.jpg" alt="" /></div></div>
      <Copy animateOnScroll={true}><h3>Choose a track</h3></Copy>
    </section>
  );
}
