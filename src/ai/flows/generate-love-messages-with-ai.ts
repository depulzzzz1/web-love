'use server';
/**
 * @fileOverview A Genkit flow for generating heartfelt love notes and personalized reasons why I love you
 * based on shared memories.
 *
 * - generateLoveMessages - A function that handles the generation of love messages.
 * - GenerateLoveMessagesInput - The input type for the generateLoveMessages function.
 * - GenerateLoveMessagesOutput - The return type for the generateLoveMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLoveMessagesInputSchema = z.object({
  sharedMemories: z
    .string()
    .describe(
      'Brief inputs or context about shared memories to inspire the love notes and reasons.'
    ),
});
export type GenerateLoveMessagesInput = z.infer<
  typeof GenerateLoveMessagesInputSchema
>;

const GenerateLoveMessagesOutputSchema = z.object({
  loveNote: z.string().describe('A heartfelt and personalized love note.'),
  reasonsWhyILoveYou: z
    .array(z.string())
    .describe('A list of personalized reasons why the user loves their partner.'),
});
export type GenerateLoveMessagesOutput = z.infer<
  typeof GenerateLoveMessagesOutputSchema
>;

export async function generateLoveMessages(
  input: GenerateLoveMessagesInput
): Promise<GenerateLoveMessagesOutput> {
  return generateLoveMessagesFlow(input);
}

const loveMessagesPrompt = ai.definePrompt({
  name: 'loveMessagesPrompt',
  input: {schema: GenerateLoveMessagesInputSchema},
  output: {schema: GenerateLoveMessagesOutputSchema},
  prompt: `You are a romantic and eloquent AI assistant specializing in crafting heartfelt love notes and personalized reasons why someone loves their partner. Your goal is to help users express their feelings in a beautiful and unique way.

Based on the following shared memories, generate a heartfelt love note and a list of personalized reasons why the user loves their partner. The tone should be warm, magical, elegant, soft, and full of love, without being childish or overly flashy.

Shared Memories: {{{sharedMemories}}}`,
});

const generateLoveMessagesFlow = ai.defineFlow(
  {
    name: 'generateLoveMessagesFlow',
    inputSchema: GenerateLoveMessagesInputSchema,
    outputSchema: GenerateLoveMessagesOutputSchema,
  },
  async (input) => {
    const {output} = await loveMessagesPrompt(input);
    return output!;
  }
);
