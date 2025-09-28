"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createProblemAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { SummarizeSection } from "./summarize-button";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      Post Problem
    </Button>
  );
}

export default function NewProblemPage() {
  const [state, formAction] = useActionState(createProblemAction, null);
  const { toast } = useToast();
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (state?.message && state.issues) {
      toast({
        title: "Error submitting form",
        description: state.issues.join("\n"),
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <>
        <SiteHeader />
        <main className="flex-1">
            <div className="container max-w-3xl py-12">
            <div className="space-y-4 mb-8">
                <h1 className="text-4xl font-bold tracking-tight">Post a New Problem</h1>
                <p className="text-muted-foreground">
                Clearly describe the challenge your community is facing. The more detail, the better the solutions.
                </p>
            </div>

            <form action={formAction} className="space-y-8">
                <div className="space-y-2">
                <Label htmlFor="title" className="text-lg">Title</Label>
                <p className="text-sm text-muted-foreground">A concise, descriptive headline for the problem.</p>
                <Input id="title" name="title" placeholder="e.g., 'Improving pedestrian safety on Main Street'" required />
                </div>

                <div className="space-y-2">
                <Label htmlFor="description" className="text-lg">Description</Label>
                <p className="text-sm text-muted-foreground">Provide a detailed explanation of the problem, its context, and its impact.</p>
                <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe the who, what, where, when, and why of the problem..."
                    className="min-h-[200px]"
                    required
                    onChange={(e) => setDescription(e.target.value)}
                />
                </div>
                
                <SummarizeSection description={description} />
                
                <div className="space-y-2">
                <Label htmlFor="tags" className="text-lg">Tags</Label>
                <p className="text-sm text-muted-foreground">Add comma-separated tags to help categorize your problem.</p>
                <Input id="tags" name="tags" placeholder="e.g., traffic, safety, community, urban-planning" required />
                </div>

                <div className="space-y-2">
                <Label htmlFor="priority" className="text-lg">Priority Level</Label>
                <p className="text-sm text-muted-foreground">How urgent is this problem?</p>
                <Select name="priority" required defaultValue="Normal">
                    <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="Urgent">Urgent</SelectItem>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Long-Term">Long-Term</SelectItem>
                    </SelectContent>
                </Select>
                </div>

                <div className="flex justify-end">
                <SubmitButton />
                </div>
            </form>
            </div>
        </main>
      <SiteFooter />
    </>
  );
}
