"use client";

import { Problem } from '@/lib/placeholder-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUp, MessageSquare, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes, useEffect, useRef, useState } from 'react';

interface ProblemCardProps extends HTMLAttributes<HTMLDivElement> {
  problem: Problem;
  isFeatured?: boolean;
}

const priorityClasses: Record<Problem['priority'], { glow: string, tag: string }> = {
  'Urgent': { glow: 'neon-glow-urgent', tag: 'border-red-500/30 bg-red-500/10 text-red-400' },
  'Normal': { glow: 'neon-glow-normal', tag: 'border-teal-500/30 bg-teal-500/10 text-teal-400' },
  'Long-Term': { glow: '', tag: 'border-blue-500/30 bg-blue-500/10 text-blue-400' },
};

export function ProblemCard({ problem, className, isFeatured = false, ...props }: ProblemCardProps) {
  const [isMounted, setIsMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    const rotateX = (y / height) * -10;
    const rotateY = (x / width) * 10;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };
  
  const priorityConfig = priorityClasses[problem.priority];

  return (
    <Link href={`/problem/${problem.id}`} className="block h-full group">
      <Card
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
            "glass-card flex flex-col h-full opacity-0 transition-all duration-300 problem-card-hover-effect",
            isMounted && "animate-fade-in-up",
            isFeatured && 'md:scale-105 md:hover:scale-110',
            priorityConfig.glow,
            className
        )}
        style={{ animationDelay: '100ms', ...props.style }}
        {...props}>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
             <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-accent">{problem.title}</CardTitle>
             <Badge variant="outline" className={cn(priorityConfig.tag, 'whitespace-nowrap flex-shrink-0')}>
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
              <Badge key={tag} variant="secondary" className='neon-glow-accent hover:border-accent'>{`#${tag}`}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t border-border/10 pt-4">
          <div className="flex items-center gap-2 overflow-hidden">
            <Avatar className="h-6 w-6">
              <AvatarImage src={problem.author.avatarUrl} alt={problem.author.name} />
              <AvatarFallback>{problem.author.name.substring(0,2)}</AvatarFallback>
            </Avatar>
            <span className='truncate'>{problem.author.name}</span>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
             <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-accent">
                <span>View Details</span>
                <ArrowRight className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-1 group-hover:opacity-0 transition-opacity duration-300">
              <ArrowUp className="h-4 w-4" />
              <span>{problem.upvotes}</span>
            </div>
            <div className="flex items-center gap-1 group-hover:opacity-0 transition-opacity duration-300">
              <MessageSquare className="h-4 w-4" />
              <span>{problem.commentsCount}</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
