import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {LandingPage} from '@/features/landing/LandingPage';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'MSC OI | Microsoft Student Clubs OI',
  description:
    'Courses, gamified practice, leaderboards, and progress tracking for Microsoft Student Clubs OI.'
};

export default async function Home({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <LandingPage />;
}
