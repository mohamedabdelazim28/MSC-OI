'use client';

import Image from 'next/image';
import HomeHeroSection from '@/components/HomeHeroSection/HomeHeroSection';
import CTACard from '@/components/CTACard/CTACard';
import Footer from '@/components/Footer/Footer';
import Showreel from '@/components/Showreel/Showreel';
import Spotlight from '@/components/Spotlight/Spotlight';
import Button from '@/components/Button/Button';
import WorkItemsGrid from '@/components/WorkItemsGrid/WorkItemsGrid';
import ClientReviewsSection from '@/components/ClientReviewsSection/ClientReviewsSection';
import { OtisOfferingsSection } from '@/components/vendor-sections/OtisOfferingsSection';
import TeamCards from '@/components/TeamCards/TeamCards';
import { courses } from '@/features/courses/mock';
import { gameTrackCards } from '@/features/game/mock';
import { ContinueByTrackSection } from './components/ContinueByTrackSection';

export function LandingPage() {
  return (
    <>
      <HomeHeroSection
        title="Microsoft Student Clubs OI"
        eyebrow="MSC OI Learning Platform"
        meta="MLSA Community / Courses / Practice"
        description={<><span className="highlight-bg">Microsoft Student Club - OI</span> is a student technology community connected to the Microsoft Learn Student Ambassadors ecosystem, helping students learn, build, practice, and collaborate through structured technical programs.</>}
        ctaLabel="Start learning"
        ctaHref="/courses"
      />

      <Showreel />

      <section className="landing-band landing-band--soft">
        <div className="container landing-grid">
          <div className="landing-intro-heading">
            <span className="landing-section-index" aria-hidden="true">02</span>
            <p className="sm landing-kicker">Who we are</p>
            <h2>A <span className="highlight-brand">student community</span> for applied tech growth.</h2>
            <p className="landing-heading-note">Peer-led learning designed around shipping real technical work.</p>
          </div>
          <div className="landing-card-grid">
            {[
              <span key="1">Part of the <span className="highlight-brand">Microsoft Learn</span> Student Ambassadors club ecosystem.</span>,
              <span key="2">Focused on practical learning, technical workshops, and <span className="highlight-brand">peer-led growth</span>.</span>,
              <span key="3">Built for students who want to move from fundamentals to <span className="highlight-brand">real projects</span>.</span>,
              <span key="4">Combines courses, practice challenges, progress tracking, and <span className="highlight-brand">community activity</span>.</span>
            ].map((feature, index) => (
              <article className={`landing-card ${index === 0 ? 'landing-card--feature' : 'landing-card--statement'}`} key={index}>
                <span className="landing-card__index" aria-hidden="true">0{index + 1}</span>
                <p>{feature}</p>
              </article>
            ))}
            <figure className="landing-card landing-card--visual">
              <Image
                src="/images/community-logo-card.png"
                alt="Illustration of a hand presenting the MSC OI logo"
                fill
                sizes="(max-width: 700px) calc(100vw - 1.7rem), (max-width: 1000px) 58vw, 32vw"
              />
            </figure>
          </div>
        </div>
      </section>

      <ClientReviewsSection />



      <TeamCards />

      <OtisOfferingsSection />

      <WorkItemsGrid items={gameTrackCards} stickyOnScroll={true} />
      <ContinueByTrackSection />

      <Spotlight />

      <CTACard
        eyebrow="Ready for MSC OI"
        intro={<>Join Microsoft Student Clubs OI to learn with peers, <span className="highlight">practice by technical track</span>, and turn community activity into measurable progress.</>}
        primaryLabel="Login / Register"
        primaryHref="/auth"
        title={<>Practice <span className="highlight">system</span></>}
        firstParagraph={<>Choose a track, select Normal or Ranked mode, pick a time window, and practice with challenges aligned to <span className="highlight">club learning paths</span>.</>}
        secondParagraph={<>Normal mode supports low-pressure skill building. <span className="highlight">Ranked mode</span> adds XP, RP, leaderboards, and visible progression.</>}
        secondaryLabel="Explore game"
        secondaryHref="/game"
      />

      <Footer
        headline={<>Build skills that <span className="highlight">compound</span></>}
        buttonLabel="Join MSC OI"
        buttonHref="/auth"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
