"use client";

import { Problem } from '@/lib/placeholder-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUp, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { HTMLAttributes, useEffect, useState } from 'react';

interface ProblemCardProps extends HTMLAttributes<HTMLDivElement> {
  problem: Problem;
  animationDelay?: number;
}

const priorityColors: Record<Problem['priority'], string> = {
  'Urgent': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Normal': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Long-Term': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

export function ProblemCard({ problem, className, animationDelay = 0, ...props }: ProblemCardProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <Link href={`/problem/${problem.id}`} className="block h-full">
      <Card 
        className={cn(
            "glass-card neon-glow flex flex-col h-full opacity-0",
            isMounted && "animate-fade-in-up",
            className
        )}
        style={isMounted ? { animationDelay: `${animationDelay}ms`, ...props.style } : { ...props.style }}
        {...props}>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
             <CardTitle className="text-lg font-semibold line-clamp-2">{problem.title}</CardTitle>
             <Badge variant="outline" className={cn(priorityColors[problem.priority], 'whitespace-nowrap flex-shrink-0')}>
                {problem.priority}
             </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground line-clamp-3 text-sm">
            {problem.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {problem.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="secondary">{`#${tag}`}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2 overflow-hidden">
            <Avatar className="h-6 w-6">
              <AvatarImage src={problem.author.avatarUrl} alt={problem.author.name} />
              <AvatarFallback>{problem.author.name.substring(0,2)}</AvatarFallback>
            </Avatar>
            <span className='truncate'>{problem.author.name}</span>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-1">
              <ArrowUp className="h-4 w-4" />
              <span>{problem.upvotes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span>{problem.commentsCount}</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
