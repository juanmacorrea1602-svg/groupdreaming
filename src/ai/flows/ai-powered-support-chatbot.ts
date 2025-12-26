'use server';
/**
 * @fileOverview An AI-powered support chatbot for Group Dreaming 1.0.
 *
 * - aiPoweredSupportChatbot - A function that handles user queries and provides assistance.
 * - AiPoweredSupportChatbotInput - The input type for the aiPoweredSupportChatbot function.
 * - AiPoweredSupportChatbotOutput - The return type for the aiPoweredSupportChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredSupportChatbotInputSchema = z.object({
  query: z.string().describe('The user query regarding their account, sweepstakes, or document uploads.'),
});
export type AiPoweredSupportChatbotInput = z.infer<typeof AiPoweredSupportChatbotInputSchema>;

const AiPoweredSupportChatbotOutputSchema = z.object({
  response: z.string().describe('The response from the AI-powered support chatbot.'),
});
export type AiPoweredSupportChatbotOutput = z.infer<typeof AiPoweredSupportChatbotOutputSchema>;

export async function aiPoweredSupportChatbot(input: AiPoweredSupportChatbotInput): Promise<AiPoweredSupportChatbotOutput> {
  return aiPoweredSupportChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredSupportChatbotPrompt',
  input: {schema: AiPoweredSupportChatbotInputSchema},
  output: {schema: AiPoweredSupportChatbotOutputSchema},
  prompt: `You are an AI-powered support chatbot for Group Dreaming 1.0. Your goal is to assist users with their queries regarding their account status, sweepstakes dates, and document uploads.

  Here are some guidelines to follow:

  - Be concise and provide direct answers.
  - If the query is about the account status, provide the current status of the account.
  - If the query is about sweepstakes dates, provide the dates of the upcoming sweepstakes.
  - If the query is about document uploads, guide the user on how to upload documents and what types of documents are accepted.
  - Be friendly and professional.

  User Query: {{{query}}}`,
});

const aiPoweredSupportChatbotFlow = ai.defineFlow(
  {
    name: 'aiPoweredSupportChatbotFlow',
    inputSchema: AiPoweredSupportChatbotInputSchema,
    outputSchema: AiPoweredSupportChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
