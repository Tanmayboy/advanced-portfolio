
'use client';

import * as React from 'react';
import { cardNavItems, mainNav } from '@/lib/data';
import GooeyNav from '../gooey-nav';
import CardNav from '../card-nav';
import { useWindowSize } from '@/hooks/use-window-size';

export function SiteHeader() {
  const { width } = useWindowSize();
  const isDesktop = width ? width >= 768 : true; // Default to desktop for SSR

  return (
    <header className="relative z-50 w-full">
      {isDesktop ? (
        <div className="fixed top-0 left-0 right-0 z-50 flex h-24 items-center justify-center">
            <GooeyNav items={mainNav} />
        </div>
      ) : (
        <CardNav
          logo="/logo.svg"
          items={cardNavItems}
          baseColor="hsl(var(--card))"
          menuColor="hsl(var(--card-foreground))"
          buttonBgColor="hsl(var(--primary))"
          buttonTextColor="hsl(var(--primary-foreground))"
        />
      )}
    </header>
  );
}
