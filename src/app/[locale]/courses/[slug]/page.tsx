import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer/Footer';
import {CourseDetail} from '@/features/courses/CourseDetail';
import {courses} from '@/features/courses/mock';
import {getCourseBySlug} from '@/lib/api';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string; slug: string}>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    courses.map((course) => ({locale, slug: course.slug}))
  );
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const course = await getCourseBySlug(slug);

  return {
    title: course ? `${course.title} | MSC OI Courses` : 'Course | MSC OI',
    description: course?.description
  };
}

export default async function CoursePage({params}: Props) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <CourseDetail course={course} />
      <Footer
        variant="app"
        headline="Learning turns into ranking"
        buttonLabel="Practice in game"
        buttonHref="/game"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
