// Summarizes a problem description using AI to extract core issues and potential solutions.

'use server';

/**
 * @fileOverview Summarizes problem descriptions using AI.
 *
 * - summarizeProblemDescription - A function that summarizes a problem description.
 * - SummarizeProblemDescriptionInput - The input type for the summarizeProblemDescription function.
 * - SummarizeProblemDescriptionOutput - The return type for the summarizeProblemDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProblemDescriptionInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('The detailed description of the problem to be summarized.'),
});
export type SummarizeProblemDescriptionInput = z.infer<
  typeof SummarizeProblemDescriptionInputSchema
>;

const SummarizeProblemDescriptionOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the problem description, highlighting key issues and potential solution areas.'
    ),
});
export type SummarizeProblemDescriptionOutput = z.infer<
  typeof SummarizeProblemDescriptionOutputSchema
>;

export async function summarizeProblemDescription(
  input: SummarizeProblemDescriptionInput
): Promise<SummarizeProblemDescriptionOutput> {
  return summarizeProblemDescriptionFlow(input);
}

const summarizeProblemDescriptionPrompt = ai.definePrompt({
  name: 'summarizeProblemDescriptionPrompt',
  input: {schema: SummarizeProblemDescriptionInputSchema},
  output: {schema: SummarizeProblemDescriptionOutputSchema},
  prompt: `Summarize the following problem description, highlighting the core issues and potential solution areas:\n\nProblem Description: {{{problemDescription}}}`,
});

const summarizeProblemDescriptionFlow = ai.defineFlow(
  {
    name: 'summarizeProblemDescriptionFlow',
    inputSchema: SummarizeProblemDescriptionInputSchema,
    outputSchema: SummarizeProblemDescriptionOutputSchema,
  },
  async input => {
    const {output} = await summarizeProblemDescriptionPrompt(input);
    return output!;
  }
);
