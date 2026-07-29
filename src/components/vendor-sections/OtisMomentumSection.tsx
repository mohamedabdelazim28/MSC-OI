'use client';

import '@/vendors/otis/otis.scoped.css';
import {SkillsSection} from '@/vendors/otis/SkillsSection';

const momentumHtml = `<div class="skills-copy">
          <p class="mn">01........................Course paths</p>
          <p class="mn">02.......................Track practice</p>
          <p class="mn">03........................Ranked runs</p>
          <p class="mn">04......................Community labs</p>
          <p class="mn">05.....................Project reviews</p>
          <p class="mn">06.........................Leaderboards</p>
          <p class="mn">07.........................Progress logs</p>
        </div>`;

export function OtisMomentumSection() {
  return (
    <section className="msc-momentum-shell">
      <div className="msc-momentum-shell__intro">
        <p className="sm">Momentum system</p>
        <h2>Every track has a path, a practice loop, and a reason to return.</h2>
      </div>
      <div className="msc-vendor-otis msc-vendor-otis--momentum">
        <SkillsSection html={momentumHtml} />
      </div>
    </section>
  );
}
