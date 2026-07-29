'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserStore, UserType } from '@/store/useUserStore';
import { courses } from '@/features/courses/mock';

// Define schemas to allow future divergence
const baseSchema = {
  name: z.string().min(2, 'Name is required').max(100),
  code: z.string().min(3, 'Code is required').max(50),
  gmail: z.string().email('Invalid email address').endsWith('@gmail.com', 'Must be a Gmail address'),
  phoneNumber: z.string().min(10, 'Valid phone number is required'),
  whatsappNumber: z.string().min(10, 'Valid WhatsApp number is required'),
  trackId: z.string().min(1, 'Please select a track'),
};

const studentSchema = z.object({
  userType: z.literal('Student'),
  ...baseSchema
});

const memberSchema = z.object({
  userType: z.literal('Member'),
  ...baseSchema
});

type FormData = z.infer<typeof studentSchema> | z.infer<typeof memberSchema>;

export function ApplyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registerUser = useUserStore((state) => state.register);
  const [activeTab, setActiveTab] = useState<UserType>('Student');

  // We use a discriminated union schema based on active tab
  const currentSchema = activeTab === 'Student' ? studentSchema : memberSchema;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormData>({
    resolver: zodResolver(currentSchema),
    defaultValues: {
      userType: 'Student',
      name: '',
      code: '',
      gmail: '',
      phoneNumber: '',
      whatsappNumber: '',
      trackId: '',
    },
  });

  // Pre-fill track from URL
  useEffect(() => {
    const trackQuery = searchParams.get('track');
    if (trackQuery) {
      // Try to find matching track based on slug or name
      const track = courses.find(c => 
        c.slug === trackQuery || 
        c.track.toLowerCase().replace(/\s+/g, '-') === trackQuery
      );
      if (track) {
        setValue('trackId', track.track);
      }
    }
  }, [searchParams, setValue]);

  // Handle Tab Change
  const handleTabChange = (type: UserType) => {
    setActiveTab(type);
    setValue('userType', type);
    // Clear errors when switching types
    reset(undefined, { keepValues: true });
  };

  const onSubmit = async (data: FormData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    registerUser(data);
    router.push('/');
  };

  const uniqueTracks = Array.from(new Set(courses.map(c => c.track)));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      
      {/* Type Selector Tabs */}
      <div className="flex p-1.5 space-x-2 bg-[#0F172A] rounded-xl border border-slate-800 shadow-inner">
        <button
          type="button"
          onClick={() => handleTabChange('Student')}
          className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
            activeTab === 'Student'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-1 ring-blue-400/50'
              : 'text-blue-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Student
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('Member')}
          className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${
            activeTab === 'Member'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-1 ring-blue-400/50'
              : 'text-blue-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Member
        </button>
      </div>

      <div className="bg-[#0D1321]/90 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Full Name</label>
            <input
              {...register('name')}
              className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all placeholder:text-slate-600 text-sm font-medium outline-none"
              placeholder="John Doe"
            />
            {errors.name && <p className="text-red-400 text-xs font-medium mt-1">{errors.name.message}</p>}
          </div>

          {/* Code */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Student / Member Code</label>
            <input
              {...register('code')}
              className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all placeholder:text-slate-600 text-sm font-medium outline-none"
              placeholder="123456"
            />
            {errors.code && <p className="text-red-400 text-xs font-medium mt-1">{errors.code.message}</p>}
          </div>
        </div>

        {/* Gmail */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Gmail Address</label>
          <input
            {...register('gmail')}
            type="email"
            className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all placeholder:text-slate-600 text-sm font-medium outline-none"
            placeholder="example@gmail.com"
          />
          {errors.gmail && <p className="text-red-400 text-xs font-medium mt-1">{errors.gmail.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Phone Number</label>
            <input
              {...register('phoneNumber')}
              className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all placeholder:text-slate-600 text-sm font-medium outline-none"
              placeholder="+20 100 000 0000"
            />
            {errors.phoneNumber && <p className="text-red-400 text-xs font-medium mt-1">{errors.phoneNumber.message}</p>}
          </div>

          {/* WhatsApp */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">WhatsApp Number</label>
            <input
              {...register('whatsappNumber')}
              className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all placeholder:text-slate-600 text-sm font-medium outline-none"
              placeholder="+20 100 000 0000"
            />
            {errors.whatsappNumber && <p className="text-red-400 text-xs font-medium mt-1">{errors.whatsappNumber.message}</p>}
          </div>
        </div>

        {/* Track Dropdown */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Select Track</label>
          <Controller
            control={control}
            name="trackId"
            render={({ field }) => (
              <div className="relative">
                <select
                  {...field}
                  className="w-full px-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white transition-all appearance-none cursor-pointer text-sm font-medium outline-none"
                >
                  <option value="" disabled className="text-slate-500">Choose a track...</option>
                  {uniqueTracks.map(track => (
                    <option key={track} value={track} className="bg-slate-900 text-white py-2">{track}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-blue-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            )}
          />
          {errors.trackId && <p className="text-red-400 text-xs font-medium mt-1">{errors.trackId.message}</p>}
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-base py-4 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'Submit Application'
          )}
        </button>
      </div>
    </form>
  );
}
