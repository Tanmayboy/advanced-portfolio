
'use client';

import Link from 'next/link';
import { Code, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import { mainNav } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '../ui/button';
import { ThemeToggle } from '../theme-toggle';
import GooeyNav from '../gooey-nav';
import { useWindowSize } from '@/hooks/use-window-size';
import { cn } from '@/lib/utils';
import { SheetClose } from '../ui/sheet';

export function SiteHeader() {
  const pathname = usePathname();
  const { width } = useWindowSize();
  const isDesktop = width ? width >= 768 : true;

  const activeIndex = mainNav.findIndex((item) => item.href === pathname);

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">CodeCanvas</span>
          </Link>
        </div>

        {isDesktop ? (
          <div className="flex flex-1 items-center justify-center">
             <div style={{ height: '60px', position: 'relative' }}>
              <GooeyNav items={mainNav} initialActiveIndex={activeIndex !== -1 ? activeIndex : 0} />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-end space-x-4">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="flex items-center border-b pb-4">
                    <Link href="/" className="flex items-center space-x-2">
                      <Code className="h-6 w-6 text-primary" />
                      <span className="font-bold">CodeCanvas</span>
                    </Link>
                  </div>
                  <nav className="flex-1 mt-6">
                    <ul className="space-y-4">
                      {mainNav.map((item) => (
                        <li key={item.href}>
                          <SheetClose asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                'block text-lg font-medium',
                                pathname === item.href
                                  ? 'text-primary'
                                  : 'text-foreground/80 hover:text-foreground'
                              )}
                            >
                              {item.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        )}

        <div className="hidden flex-1 items-center justify-end space-x-4 md:flex">
          <nav className="hidden items-center space-x-2 md:flex">
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
