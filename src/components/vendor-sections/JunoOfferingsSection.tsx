'use client';

import '../../vendors/juno/juno.scoped.css';
import {ServicesSection} from '@/vendors/juno/ServicesSection';

const offeringsHtml = `<div class="container">
        <div class="home-services-header">
          <p class="md">Courses, game tracks, and club momentum</p>
        </div>
      </div>
      <div class="home-services-top-bar">
        <div class="container">
          <div class="symbols-container">
            <div class="symbol">
              <img src="/symbols/s1-dark.png" alt="Symbol" />
            </div>
            <div class="symbol">
              <img src="/symbols/s3-dark.png" alt="Symbol" />
            </div>
          </div>
          <div class="symbols-container">
            <div class="symbol">
              <img src="/symbols/s3-dark.png" alt="Symbol" />
            </div>
            <div class="symbol">
              <img src="/symbols/s1-dark.png" alt="Symbol" />
            </div>
          </div>
        </div>
      </div>
      <div class="home-services-bottom-bar">
        <div class="container">
          <p class="mono">
            <span>&#9654;</span> MSC OI offerings
          </p>
          <p class="mono">
            [ Courses + Game + Events ]
          </p>
        </div>
      </div>
      <div class="cards">
        <div class="cards-container">
          <div class="card" id="card-1">
            <div class="card-wrapper">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="card-title">
                    <p class="mono">Courses</p>
                    <p class="mono">01</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">01</p>
                    <p class="mono">Courses</p>
                  </div>
                </div>
                <div class="flip-card-back">
                  <div class="card-title">
                    <p class="mono">Courses</p>
                    <p class="mono">01</p>
                  </div>
                  <div class="card-copy">
                    <p>Video</p>
                    <p>Articles</p>
                    <p>Quizzes</p>
                    <p>Chapters</p>
                    <p>Progress</p>
                    <p>Resume</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">01</p>
                    <p class="mono">Courses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card" id="card-2">
            <div class="card-wrapper">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="card-title">
                    <p class="mono">Game</p>
                    <p class="mono">02</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">02</p>
                    <p class="mono">Game</p>
                  </div>
                </div>
                <div class="flip-card-back">
                  <div class="card-title">
                    <p class="mono">Game</p>
                    <p class="mono">02</p>
                  </div>
                  <div class="card-copy">
                    <p>Frontend</p>
                    <p>Backend</p>
                    <p>Ranked</p>
                    <p>Normal</p>
                    <p>XP</p>
                    <p>RP</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">02</p>
                    <p class="mono">Game</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card" id="card-3">
            <div class="card-wrapper">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="card-title">
                    <p class="mono">Events</p>
                    <p class="mono">03</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">03</p>
                    <p class="mono">Events</p>
                  </div>
                </div>
                <div class="flip-card-back">
                  <div class="card-title">
                    <p class="mono">Events</p>
                    <p class="mono">03</p>
                  </div>
                  <div class="card-copy">
                    <p>Weekly Cup</p>
                    <p>Track Nights</p>
                    <p>Labs</p>
                    <p>Teams</p>
                    <p>Highlights</p>
                    <p>Ranks</p>
                  </div>
                  <div class="card-title">
                    <p class="mono">03</p>
                    <p class="mono">Events</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;

export function JunoOfferingsSection() {
  return (
    <div className="msc-vendor-juno msc-vendor-juno--offerings">
      <ServicesSection html={offeringsHtml} />
    </div>
  );
}
