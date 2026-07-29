'use client';

import {useEffect} from 'react';

export default function RootPage() {
  useEffect(() => {
    window.location.replace('/en');
  }, []);

  return <main aria-label="Redirecting to English version" />;
}
