import { Button } from "@/components/ui/button";
import { Plus, Zap, ArrowDown } from "lucide-react";
import { problems } from "@/lib/placeholder-data";
import { ProblemCard } from "@/components/problem-card";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { SearchBar } from "@/components/search-bar";
import { TypewriterEffect } from "@/components/typewriter-effect";

export default function Home() {
  const trendingProblems = problems.filter(p => p.isTrending);
  const otherProblems = problems.filter(p => !p.isTrending);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] flex items-center justify-center text-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0" 
            style={{ 
              backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')",
              filter: 'blur(8px) brightness(0.4)'
            }}
            data-ai-hint="abstract network"
          />
           <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 animate-pulse " />
          <div className="relative z-10 container flex flex-col items-center gap-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-secondary-foreground bg-[length:200%_auto] animate-title-gradient bg-clip-text text-transparent tracking-tighter">
              SolveSphere
            </h1>
            <TypewriterEffect />
            <div className="w-full max-w-2xl mt-8">
              <SearchBar />
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <ArrowDown className="h-8 w-8 text-white/50 animate-[scroll-down_2s_ease-in-out_infinite] [filter:drop-shadow(0_0_5px_hsl(var(--accent)))]" />
          </div>
        </section>

        <div className="container max-w-screen-xl py-12">
          <div id="trending" className="mb-16 scroll-mt-20">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-accent" />
              <h2 className="text-3xl font-bold tracking-tight">Trending Problems</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {trendingProblems.map((problem, index) => (
                <ProblemCard 
                  key={problem.id}
                  problem={problem}
                  isFeatured={index === 0}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">Latest Problems</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProblems.map((problem, index) => (
                <ProblemCard 
                  key={problem.id}
                  problem={problem}
                  style={{ animationDelay: `${(trendingProblems.length + index) * 100}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />

      <Link href="/new">
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg neon-glow-primary"
          aria-label="Post a new problem"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </Link>
    </>
  );
}
