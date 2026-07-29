import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {LectureWorkspace} from '@/features/courses/CourseDetail';
import {courses} from '@/features/courses/mock';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
    chapterId: string;
    lectureId: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    courses.flatMap((course) =>
      course.chapters.flatMap((chapter) =>
        chapter.lectures.map((lecture) => ({
          locale,
          slug: course.slug,
          chapterId: chapter.id,
          lectureId: lecture.id
        }))
      )
    )
  );
}

export default async function LecturePage({params}: Props) {
  const {locale, slug, chapterId, lectureId} = await params;
  setRequestLocale(locale);

  const course = courses.find((item) => item.slug === slug);
  const chapter = course?.chapters.find((item) => item.id === chapterId);
  const lecture = chapter?.lectures.find((item) => item.id === lectureId);

  if (!course || !chapter || !lecture) {
    notFound();
  }

  return <LectureWorkspace chapter={chapter} course={course} lecture={lecture} />;
}
