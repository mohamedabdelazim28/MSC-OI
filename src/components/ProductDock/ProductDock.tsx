'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import './ProductDock.css';
import {getProductRouteState} from './productDockRoutes';

const items = [
  {label: 'Learn', href: '/courses', section: 'courses'},
  {label: 'Arena', href: '/game', section: 'game'},
  {label: 'Dashboard', href: '/dashboard', section: 'dashboard'}
] as const;

type ProductDockProps = {
  menuAnimating: boolean;
  menuOpen: boolean;
  onMenuToggle: () => void;
};

function MenuGlyph({open}: {open: boolean}) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 5 19 19M19 5 5 19" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 8h14M5 16h14" />
    </svg>
  );
}

export default function ProductDock({menuAnimating, menuOpen, onMenuToggle}: ProductDockProps) {
  const pathname = usePathname();
  const {activeSection, isProductRoute, locale} = getProductRouteState(pathname);
  const localizedHref = (href: string) => locale ? `/${locale}${href === '/' ? '' : href}` : href;
  const showCloseGlyph = menuOpen || menuAnimating;

  if (!isProductRoute) return null;

  return (
    <aside className="product-dock" aria-label="Product navigation">
      <Link className="product-dock__brand" href={localizedHref('/')} aria-label="MSC OI home">
        <span>MSC</span><i aria-hidden="true">/</i><strong>OI</strong>
      </Link>
      <nav className="product-dock__nav" aria-label="Learning platform">
        {items.map((item) => {
          const isActive = activeSection === item.section;
          return (
            <Link
              aria-current={isActive ? 'page' : undefined}
              className={isActive ? 'is-active' : ''}
              href={localizedHref(item.href)}
              key={item.section}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
