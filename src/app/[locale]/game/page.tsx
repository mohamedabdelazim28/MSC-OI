import type {Metadata} from 'next';
import {Suspense} from 'react';
import {setRequestLocale} from 'next-intl/server';
import CTACard from '@/components/CTACard/CTACard';
import Footer from '@/components/Footer/Footer';
import {GameOverviewClient} from '@/features/game/GameOverviewClient';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Ranked Challenge Arena | MSC OI',
  description:
    'Enter timed technical runs, earn XP and RP, climb divisions, and track your MSC OI season rank.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function GamePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <Suspense fallback={<section className="app-shell"><div className="container"><p>Loading game...</p></div></section>}>
        <GameOverviewClient />
      </Suspense>
      <CTACard
        eyebrow="Events"
        intro={<>Build confidence in normal runs, then enter ranked formats where accuracy, speed, and streaks shape your season position.</>}
        primaryLabel="View dashboard"
        primaryHref="/dashboard"
        title={<>Practice or push rank</>}
        firstParagraph={<>Normal mode keeps the same technical prompts with XP rewards and zero RP risk.</>}
        secondParagraph={<>Ranked mode adds visible stakes, division progress, season standings, and verified match history.</>}
        secondaryLabel="Enter arena"
        secondaryHref="/game"
      />
      <Footer
        variant="app"
        headline="Every solve can move you forward"
        buttonLabel="Open courses"
        buttonHref="/courses"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
