'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { navigationItems } from '@/data/navigationItems';

const DEFAULT_FAVICON = '/icon.ico';

// Every nav entry with an image, longest href first, so the most specific route wins
// (e.g. /quanah/calculators over /quanah, /cash-shop/classic over /cash-shop).
const routeIcons = navigationItems
  .flatMap((section) => section.items)
  .filter((item) => item.href && item.image)
  .sort((a, b) => b.href.length - a.href.length);

const faviconFor = (pathname) => {
  const match = routeIcons.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
  );
  return match?.image ?? DEFAULT_FAVICON;
};

// The tab icon follows the tile image from navigationItems; routes without a nav entry
// (or without an image) keep the default.
const DynamicFavicon = () => {
  const pathname = usePathname();

  useEffect(() => {
    const favicon = document.getElementById('favicon');
    if (favicon) favicon.href = faviconFor(pathname ?? '/');
  }, [pathname]);

  return null;
};

export default DynamicFavicon;
