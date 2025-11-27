
'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, Code } from 'lucide-react';

import { mainNav } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '../theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">CodeCanvas</span>
          </Link>
        </div>

        <nav className="hidden flex-1 items-center justify-center space-x-6 text-sm font-medium md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'transition-colors hover:text-foreground/80',
                pathname === item.href
                  ? 'text-foreground'
                  : 'text-foreground/60'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Nav */}
        <div className="flex flex-1 items-center justify-end space-x-4 md:hidden">
            <ThemeToggle />
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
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


        <div className="hidden flex-1 items-center justify-end space-x-4 md:flex">
          <nav className="hidden items-center space-x-2 md:flex">
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
