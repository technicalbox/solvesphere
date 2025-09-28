"use client";

import { Logo } from '@/components/icons';
import { useState, useEffect } from 'react';

export function SiteFooter() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-6 md:px-8 md:py-0 border-t border-border/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent animate-title-gradient [background-size:200%_auto]" />
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by your friendly AI assistant.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          &copy; {year ?? new Date().getFullYear()} SolveSphere. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
