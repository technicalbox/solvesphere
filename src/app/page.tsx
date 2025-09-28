import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Zap } from "lucide-react";
import { problems } from "@/lib/placeholder-data";
import { ProblemCard } from "@/components/problem-card";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";

export default function Home() {
  const trendingProblems = problems.filter(p => p.isTrending);
  const otherProblems = problems.filter(p => !p.isTrending);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full h-[50vh] flex items-center justify-center text-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center z-0" 
            style={{ 
              backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')",
              filter: 'blur(8px) brightness(0.4)'
            }}
            data-ai-hint="abstract network"
          />
          <div className="relative z-10 container flex flex-col items-center gap-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              SolveSphere
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground">
              The collaborative platform where communities turn challenges into solutions.
            </p>
            <div className="w-full max-w-xl mt-4">
              <form className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for problems, solutions, tags..."
                  className="w-full pl-12 h-12 rounded-full glass-card text-base focus-visible:ring-accent"
                />
              </form>
            </div>
          </div>
        </section>

        <div className="container max-w-screen-xl py-12">
          <div id="trending" className="mb-16 scroll-mt-20">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-accent" />
              <h2 className="text-3xl font-bold tracking-tight">Trending Problems</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trendingProblems.map((problem, index) => (
                <ProblemCard 
                  key={problem.id}
                  problem={problem}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="animate-fade-in-up opacity-0"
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
                  className="animate-fade-in-up opacity-0"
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
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg shadow-primary/30"
          aria-label="Post a new problem"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </Link>
    </>
  );
}
