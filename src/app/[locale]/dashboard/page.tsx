import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer/Footer';
import {DashboardClient} from '@/features/dashboard/DashboardClient';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Dashboard | MSC OI',
  description:
    'Continue learning, view game summaries, and track student highlights.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function DashboardPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <DashboardClient />
      <Footer
        variant="app"
        headline="Keep the streak alive"
        buttonLabel="Play next challenge"
        buttonHref="/game"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
