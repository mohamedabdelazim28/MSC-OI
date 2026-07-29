'use client';

import '@/vendors/otis/otis.scoped.css';
import {StatsSection} from '@/vendors/otis/StatsSection';

const statsHtml = `<div class="stats-row">
          <div class="stats-col stats-header">
            <h1>Student-led technology community</h1>
            <p>Microsoft Student Club - OI connects students with Microsoft learning culture, practical tracks, and peer collaboration.</p>
          </div>
          <div class="stats-col stats-item-1">
            <h1>MLSA</h1>
            <p>
              Connected to the Microsoft Learn Student Ambassadors ecosystem.
            </p>
          </div>
        </div>
        <div class="stats-row">
          <div class="stats-col stats-item-2">
            <h1>Tracks</h1>
            <p>Frontend, backend, cyber security, game development, and broader software skills.</p>
          </div>
          <div class="stats-col stats-item-3">
            <h1>Practice</h1>
            <p>Courses, challenges, dashboards, and leaderboards designed to keep students moving.</p>
          </div>
        </div>`;

export function OtisStatsSection() {
  return (
    <div className="msc-vendor-otis">
      <StatsSection html={statsHtml} />
    </div>
  );
}
