"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { getSummaryAction } from "./actions";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface SummarizeSectionProps {
  description: string;
}

export function SummarizeSection({ description }: SummarizeSectionProps) {
  const [summary, setSummary] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSummarize = () => {
    startTransition(async () => {
      const result = await getSummaryAction(description);
      if ("summary" in result) {
        setSummary(result.summary);
        toast({
            title: "Summary Generated!",
            description: "The AI has analyzed your problem description."
        })
      } else {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      <Button
        type="button"
        onClick={handleSummarize}
        disabled={isPending || description.length < 50}
        variant="outline"
      >
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4 text-accent" />
        )}
        Generate AI Summary
      </Button>
      <p className="text-sm text-muted-foreground">
        Use our AI to highlight key pain points from your description. Requires at least 50 characters.
      </p>

      {isPending && (
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Analyzing your problem... this may take a moment.</span>
        </div>
      )}

      {summary && !isPending && (
        <Alert className="glass-card border-accent/50">
            <Sparkles className="h-4 w-4 !text-accent" />
            <AlertTitle className="font-bold text-accent">AI Summary</AlertTitle>
            <AlertDescription className="text-foreground/90">
                {summary}
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
