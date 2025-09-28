import { notFound } from 'next/navigation';
import { problems, type Problem as ProblemType } from '@/lib/placeholder-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUp, Bookmark, MessageSquare, Send, Share2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { SiteHeader } from '@/components/layout/header';
import { SiteFooter } from '@/components/layout/footer';

const priorityColors: Record<ProblemType['priority'], string> = {
  'Urgent': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Normal': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Long-Term': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export default function ProblemPage({ params }: { params: { id: string } }) {
  const problem = problems.find(p => p.id === params.id);

  if (!problem) {
    notFound();
  }

  return (
    <>
        <SiteHeader />
        <main className="flex-1">
            <div className="container max-w-4xl mx-auto py-12">
            <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                <Badge variant="outline" className={priorityColors[problem.priority]}>
                    {problem.priority}
                </Badge>
                <span className="text-sm text-muted-foreground">{problem.createdAt}</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight">{problem.title}</h1>
                <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={problem.author.avatarUrl} alt={problem.author.name} />
                    <AvatarFallback>{problem.author.name.substring(0,2)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{problem.author.name}</p>
                    <p className="text-sm text-muted-foreground">Problem Submitter</p>
                </div>
                </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                <div className="flex-1 space-y-6">
                <p className="text-lg leading-relaxed text-foreground/80 whitespace-pre-wrap">
                    {problem.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {problem.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{`#${tag}`}</Badge>
                    ))}
                </div>
                
                <Separator />

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold">Comments ({problem.commentsCount})</h2>
                    <div className="flex gap-4">
                        <Avatar>
                            <AvatarImage src="https://i.pravatar.cc/150?u=current_user" />
                            <AvatarFallback>You</AvatarFallback>
                        </Avatar>
                        <div className="w-full space-y-2">
                            <Textarea placeholder="Add your thoughts, ideas, or solutions..." />
                            <div className="flex justify-end">
                                <Button>
                                    <Send className="mr-2 h-4 w-4" />
                                    Comment
                                </Button>
                            </div>
                        </div>
                    </div>
                    {/* Placeholder for comments list */}
                </div>

                </div>

                <aside className="w-full md:w-56 space-y-4 md:sticky md:top-20 h-fit">
                    <Button className="w-full" size="lg">
                        <ArrowUp className="mr-2 h-5 w-5" />
                        Upvote ({problem.upvotes})
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Bookmark className="mr-2 h-4 w-4" />
                        Follow Problem
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                    </Button>
                </aside>
            </div>
            </div>
        </main>
        <SiteFooter />
    </>
  );
}
