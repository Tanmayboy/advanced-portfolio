
import Link from 'next/link';
import { Code } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40">
      <div className="container flex items-center justify-between py-6">
        <div className="flex items-center space-x-2">
          <Code className="h-6 w-6 text-primary" />
          <p className="text-sm text-muted-foreground">
            Built by{' '}
            <Link href="/" className="font-medium underline underline-offset-4">
              Tanmay Goel
            </Link>
            .
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
