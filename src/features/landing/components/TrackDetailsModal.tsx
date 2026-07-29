'use client';

import { courses, trackEcosystems } from '@/features/courses/mock';
import Image from 'next/image';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useViewTransition } from '@/hooks/useViewTransition';

interface TrackDetailsModalProps {
  trackName: string;
  onClose: () => void;
}

export function TrackDetailsModal({ trackName, onClose }: TrackDetailsModalProps) {
  const { navigateWithTransition } = useViewTransition();
  const course = courses.find(c => c.track === trackName) || courses[0];
  const ecosystem = trackEcosystems.find(t => t.track === trackName);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBookNow = () => {
    onClose();
    // Use the slug or lowercase name for URL query
    const trackQuery = trackName.toLowerCase().replace(/\s+/g, '-');
    navigateWithTransition(`/apply?track=${trackQuery}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-black border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="relative h-64 w-full">
          <Image src={course.image} alt={course.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <p className="text-msc-brand text-sm font-bold uppercase tracking-widest mb-2">{course.category || 'Track Details'}</p>
            <h2 className="text-4xl font-bold text-white mb-2">{trackName}</h2>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-3 text-white/90">Overview</h3>
            <p className="text-white/70 leading-relaxed text-lg">
              {ecosystem?.tagline || course.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white/90">What you'll learn</h3>
              <ul className="space-y-3">
                {course.outcomes?.map((outcome, idx) => (
                  <li key={idx} className="flex items-start text-white/70">
                    <svg className="w-5 h-5 text-msc-brand mr-3 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white/90">Key Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {ecosystem?.nodes.map((node) => (
                  <span key={node.id} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/80">
                    {node.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex justify-end">
            <button 
              onClick={handleBookNow}
              className="bg-msc-brand text-white hover:bg-msc-brand/90 px-8 py-3 rounded-full font-semibold transition-colors duration-200"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10" onClick={onClose} />
    </div>
  );
}
