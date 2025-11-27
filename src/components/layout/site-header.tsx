
'use client';

import * as React from 'react';
import { cardNavItems } from '@/lib/data';
import CardNav from '../card-nav';


export function SiteHeader() {

  return (
    <header className="relative z-50 w-full">
      <CardNav
        logo="/logo.svg"
        items={cardNavItems}
        baseColor="hsl(var(--card))"
        menuColor="hsl(var(--card-foreground))"
        buttonBgColor="hsl(var(--primary))"
        buttonTextColor="hsl(var(--primary-foreground))"
      />
    </header>
  );
}
