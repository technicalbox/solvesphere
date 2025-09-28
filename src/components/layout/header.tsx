"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/icons';
import { UserNav } from '@/components/auth/user-nav';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClasses = (path: string) =>
    cn(
      "relative transition-colors hover:text-foreground/80 text-foreground/60",
      "after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-full after:bg-accent after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100",
      pathname === path && "text-foreground after:scale-x-100"
    );

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b border-border/20 bg-transparent transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-lg" : "backdrop-blur-sm"
    )}>
      <div className={cn(
        "container flex max-w-screen-2xl items-center transition-all duration-300",
        isScrolled ? "h-14" : "h-16"
      )}>
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              SolveSphere
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/#trending"
              className={navLinkClasses("/#trending")}
            >
              Trending
            </Link>
            <Link
              href="/dashboard"
              className={navLinkClasses("/dashboard")}
            >
              Dashboard
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <UserNav />
          </nav>
        </div>
      </div>
    </header>
  );
}
