"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { summarizeProblemDescription } from "@/ai/flows/summarize-problem-description";
import { newProblemSchema } from "./schema";
import type { FormState } from "./schema";


export async function createProblemAction(prevState: FormState, data: FormData): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = newProblemSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const key in formData) {
      fields[key] = formData[key] as string;
    }
    return {
      message: "Invalid form data.",
      fields,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  console.log("New problem submitted:", parsed.data);
  // Here you would typically save the data to a database.

  revalidatePath("/");
  redirect(`/`);
}

export async function getSummaryAction(description: string): Promise<{ summary: string } | { error: string }> {
  if (!description || description.trim().length < 50) {
    return { error: "Please provide a more detailed description (at least 50 characters) to generate a summary." };
  }
  
  try {
    const result = await summarizeProblemDescription({ problemDescription: description });
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate summary. Please try again later." };
  }
}
