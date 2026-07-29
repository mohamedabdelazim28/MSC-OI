import {setRequestLocale} from 'next-intl/server';
import {ApplyFormPage} from '@/features/apply/ApplyFormPage';
import { Metadata } from 'next';

type Props = {
  params: Promise<{locale: string}>;
};

export const metadata: Metadata = {
  title: 'Apply | MSC OI',
  description: 'Apply to join MSC OI as a Student or Member.'
};

export default async function ApplyPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <ApplyFormPage />;
}
