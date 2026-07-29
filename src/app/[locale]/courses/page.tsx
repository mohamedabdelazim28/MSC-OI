import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer/Footer';
import {CoursesCatalogClient} from '@/features/courses/CoursesCatalogClient';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Courses | MSC OI',
  description:
    'Browse MSC OI courses with chapters, video lectures, articles, quizzes, and progress tracking.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function CoursesPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <CoursesCatalogClient />
      <Footer
        variant="app"
        headline="Resume the next lecture"
        buttonLabel="Open dashboard"
        buttonHref="/dashboard"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
