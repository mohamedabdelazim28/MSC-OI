'use client';

import '../../vendors/juno/juno.scoped.css';
import {SkillsSection} from '@/vendors/juno/SkillsSection';

const techStackHtml = `<div class="container">
        <div class="about-skills-col">
          <div class="about-skills-copy-wrapper">
            <div class="about-skills-callout">
              <p class="mono"><span>&#9654;</span> Tools inside the arena</p>
            </div>
            <div class="about-skills-header">
              <h3>Languages and tools MSC OI members use to build.</h3>
            </div>
          </div>
        </div>
        <div class="about-skills-col skills-playground">
          <div class="object-container">
            <div class="object os-1"><p class="mono">React</p></div>
            <div class="object os-2"><p class="mono">Next.js</p></div>
            <div class="object os-3"><p class="mono">TypeScript</p></div>
            <div class="object os-1"><p class="mono">Node.js</p></div>
            <div class="object os-2"><p class="mono">PostgreSQL</p></div>
            <div class="object os-3"><p class="mono">Supabase</p></div>
            <div class="object os-1"><p class="mono">Python</p></div>
            <div class="object os-2"><p class="mono">Linux</p></div>
            <div class="object os-3"><p class="mono">Figma</p></div>
            <div class="object os-1"><p class="mono">Flutter</p></div>
          </div>
        </div>
      </div>`;

export function JunoTechStackSection() {
  return (
    <div className="msc-vendor-juno msc-vendor-juno--tech">
      <SkillsSection html={techStackHtml} />
    </div>
  );
}
