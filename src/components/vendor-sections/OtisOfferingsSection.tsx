'use client';

import '@/vendors/otis/otis.scoped.css';
import {ServicesSection} from '@/vendors/otis/ServicesSection';

const servicesHtml = `<div class="service-card" id="service-card-1">
          <div class="service-card-inner">
            <div class="service-card-content">
              <h1>Course Paths</h1>
            </div>
            <div class="service-card-img">
              <img
                src="/images/services/course-paths.png"
                alt="Course Paths"
              />
            </div>
          </div>
        </div>
        <div class="service-card" id="service-card-2">
          <div class="service-card-inner">
            <div class="service-card-content">
              <h1>Game Tracks</h1>
            </div>
            <div class="service-card-img">
              <img
                src="/images/services/game-tracks.png"
                alt="Game Tracks"
              />
            </div>
          </div>
        </div>
        <div class="service-card" id="service-card-3">
          <div class="service-card-inner">
            <div class="service-card-content">
              <h1>Ranked Practice</h1>
            </div>
            <div class="service-card-img">
              <img
                src="/images/services/ranked-practice.png"
                alt="Ranked Practice"
              />
            </div>
          </div>
        </div>
        <div class="service-card" id="service-card-4">
          <div class="service-card-inner">
            <div class="service-card-content">
              <h1>Club Momentum</h1>
            </div>
            <div class="service-card-img">
              <img
                src="/images/services/club-momentum.png"
                alt="Club Momentum"
              />
            </div>
          </div>
        </div>`;

export function OtisOfferingsSection() {
  return (
    <section className="msc-offerings-shell">
      <div className="msc-offerings-shell__intro">
        <p className="msc-offerings-shell__eyebrow">
          Learning, practice, and community
        </p>
        <h2 className="msc-offerings-shell__title">
          A platform shaped around how MSC OI members grow.
        </h2>
        <p className="msc-offerings-shell__copy">
          MSC OI supports students through guided course paths, track-based practice,
          ranked challenges, and club activity that keeps technical progress visible.
        </p>
      </div>

      <div className="msc-offerings-shell__content">
        <div className="msc-vendor-otis">
          <ServicesSection html={servicesHtml} />
        </div>
      </div>
    </section>
  );
}
