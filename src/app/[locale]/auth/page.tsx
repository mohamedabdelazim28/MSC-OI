import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import Footer from '@/components/Footer/Footer';
import {AuthPanel} from '@/features/auth/AuthPanel';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Login / Register | MSC OI',
  description: 'Authentication entry point for Microsoft Student Clubs OI.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function AuthPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <>
      <AuthPanel />
      <Footer
        variant="app"
        headline="Join the student platform"
        buttonLabel="Browse courses"
        buttonHref="/courses"
        location="Cairo, EG"
        author="Microsoft Student Clubs OI"
        copyright="MSC OI"
      />
    </>
  );
}
