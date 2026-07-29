'use client';

import { ApplyForm } from './ApplyForm';
import Image from 'next/image';

export function ApplyFormPage() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center p-4 py-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand rounded-full blur-[150px] mix-blend-screen opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[150px] mix-blend-screen opacity-20"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left side: Context/Branding */}
        <div className="lg:col-span-5 flex flex-col justify-center h-full space-y-8 animate-in slide-in-from-left duration-700">
          <div>
            <p className="text-brand font-bold tracking-widest uppercase text-sm mb-2">Join the Community</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Start your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">MSC OI</span> journey.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Connect with peers, learn modern technology, and start building real-world projects today.
            </p>
          </div>
          
          <div className="hidden lg:block relative w-full h-64 rounded-2xl overflow-hidden border border-white/10">
            <Image src="/images/community-logo-card.png" alt="Community" fill className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black/30" />
          </div>
        </div>

        {/* Right side: Form */}
        <div className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-10 rounded-3xl shadow-2xl animate-in slide-in-from-right duration-700 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent rounded-3xl pointer-events-none" />
          <ApplyForm />
        </div>
      </div>
    </div>
  );
}
