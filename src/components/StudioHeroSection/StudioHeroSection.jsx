"use client";
import "./StudioHeroSection.css";
import Copy from "@/components/Copy/Copy";


export default function StudioHeroSection() {
  return (
    <section className="studio-header">
      <div className="container">
        <div className="studio-header-row">
          <Copy delay={0.8}><h1>We are polite</h1></Copy>
        </div>
        <div className="studio-header-row">
          <Copy delay={0.95}><h1>We are chaos</h1></Copy>
        </div>
      </div>
    </section>
  );
}
