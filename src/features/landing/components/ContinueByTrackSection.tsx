'use client';

import { useUserStore } from '@/store/useUserStore';
import Image from 'next/image';
import Button from '@/components/Button/Button';
import { courses, trackEcosystems } from '@/features/courses/mock';
import { useState } from 'react';
import { TrackDetailsModal } from './TrackDetailsModal';

export function ContinueByTrackSection() {
  const { isRegistered, selectedTrack } = useUserStore();
  const [selectedModalTrack, setSelectedModalTrack] = useState<string | null>(null);

  if (isRegistered && selectedTrack) {
    // Registered View
    const course = courses.find((c) => c.track === selectedTrack) || courses[0];
    const trackDetails = trackEcosystems.find((t) => t.track === selectedTrack);

    return (
      <section className="landing-band landing-band--warm">
        <div className="container">
          <div className="landing-section-head">
            <div className="landing-intro-heading">
              <span className="landing-section-index" aria-hidden="true">07</span>
              <p className="sm landing-kicker">Your active path</p>
              <h2>Continue <span className="highlight-brand">{selectedTrack}</span></h2>
              <p className="landing-heading-note">Jump back into your personalized track.</p>
            </div>
            <Button href="/courses">View catalog</Button>
          </div>
          <div className="course-preview-grid">
            <article className="course-preview-card course-preview-card--featured" style={{ position: 'relative', overflow: 'hidden' }}>
              <Image src={course.image} alt={course.title} fill className="object-cover opacity-20" />
              <div style={{ position: 'relative', zIndex: 10 }}>
                <span className="course-preview-card__index" aria-hidden="true">01</span>
                <p className="sm"><span className="badge badge--brand">{course.track}</span></p>
                <h3>{course.title}</h3>
                <p className="mt-4">{course.description}</p>
                <div className="course-preview-card__meter mt-6">
                  <span style={{ width: `0%` }} />
                </div>
                <p className="sm mt-3">0% complete</p>
                <div className="mt-6">
                  <Button href={`/courses/${course.slug}`}>Resume Track</Button>
                </div>
              </div>
            </article>

            {trackDetails?.nodes.slice(0, 3).map((node, index) => (
              <article className="course-preview-card course-preview-card--compact" key={node.id}>
                <span className="course-preview-card__index" aria-hidden="true">0{index + 2}</span>
                <p className="sm"><span className="badge badge--muted">Basics</span></p>
                <h3>{node.title}</h3>
                <p className="mt-4">Learn the fundamentals of {node.skill} and prepare for practical challenges.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Not Registered View
  const uniqueTracks = Array.from(new Set(courses.map(c => c.track)));

  return (
    <section className="landing-band landing-band--warm">
      <div className="container">
        <div className="landing-section-head">
          <div className="landing-intro-heading">
            <span className="landing-section-index" aria-hidden="true">07</span>
            <p className="sm landing-kicker">Courses preview</p>
            <h2>Continue by <span className="highlight-brand">track</span></h2>
            <p className="landing-heading-note">Explore our tracks and find the one that suits you best.</p>
          </div>
          <Button href="/courses">View catalog</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {uniqueTracks.map((trackName) => {
            const course = courses.find(c => c.track === trackName)!;
            return (
              <article className="flex flex-col justify-between h-full bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" key={trackName}>
                <div>
                   <div className="relative w-full h-44 overflow-hidden">
                      <Image src={course.image} alt={course.title} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                      <div className="absolute top-4 left-4">
                         <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-blue-600 font-bold text-xs uppercase tracking-wider rounded-full shadow-sm">
                           {course.track}
                         </span>
                      </div>
                   </div>
                   <div className="p-6">
                     <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{trackName}</h3>
                     <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{course.description}</p>
                   </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex justify-end mt-auto border-t border-slate-100">
                  <button 
                    onClick={() => setSelectedModalTrack(trackName)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md group"
                  >
                    <span>Read More</span>
                    <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {selectedModalTrack && (
        <TrackDetailsModal 
          trackName={selectedModalTrack} 
          onClose={() => setSelectedModalTrack(null)} 
        />
      )}
    </section>
  );
}
