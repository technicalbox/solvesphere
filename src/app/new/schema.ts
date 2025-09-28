import { z } from "zod";

export const newProblemSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long."),
  description: z.string().min(20, "Description must be at least 20 characters long."),
  tags: z.string().min(1, "Please add at least one tag."),
  priority: z.enum(["Urgent", "Normal", "Long-Term"]),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
} | null;
