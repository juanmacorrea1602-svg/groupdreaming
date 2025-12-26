'use server';

/**
 * @fileOverview Calculates a user's reliability score based on their platform history.
 *
 * - calculateUserReliabilityScore - A function that calculates the user reliability score.
 * - UserReliabilityScoreInput - The input type for the calculateUserReliabilityScore function.
 * - UserReliabilityScoreOutput - The return type for the calculateUserReliabilityScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UserReliabilityScoreInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  platformAgeDays: z.number().describe('The number of days the user has been on the platform.'),
  successfulOperations: z.number().describe('The number of successful operations the user has completed on the platform.'),
  onTimePaymentsPercentage: z.number().describe('The percentage of payments the user has made on time (0-100).'),
});
export type UserReliabilityScoreInput = z.infer<typeof UserReliabilityScoreInputSchema>;

const UserReliabilityScoreOutputSchema = z.object({
  reliabilityScore: z.number().describe('A score between 0 and 100 representing the user reliability.'),
  scoringFactors: z.string().describe('Explanation of the factors that contributed to the reliability score.'),
});
export type UserReliabilityScoreOutput = z.infer<typeof UserReliabilityScoreOutputSchema>;

export async function calculateUserReliabilityScore(input: UserReliabilityScoreInput): Promise<UserReliabilityScoreOutput> {
  return userReliabilityScoreFlow(input);
}

const userReliabilityScorePrompt = ai.definePrompt({
  name: 'userReliabilityScorePrompt',
  input: {schema: UserReliabilityScoreInputSchema},
  output: {schema: UserReliabilityScoreOutputSchema},
  prompt: `You are an AI assistant specializing in calculating user reliability scores for a crowdlending platform.

  Given the following information about a user, calculate a reliability score between 0 and 100.
  Consider these factors:
  - Platform Age: Longer tenure indicates higher reliability.
  - Successful Operations: More successful operations suggest higher reliability.
  - On-Time Payments: A higher percentage of on-time payments strongly indicates higher reliability.

  Provide a brief explanation of the factors that influenced the score.

  User ID: {{{userId}}}
  Platform Age (Days): {{{platformAgeDays}}}
  Successful Operations: {{{successfulOperations}}}
  On-Time Payments (%): {{{onTimePaymentsPercentage}}}

  Ensure the reliability score is a number between 0 and 100.
  Provide a short description of the scoring factors.
`,
});

const userReliabilityScoreFlow = ai.defineFlow(
  {
    name: 'userReliabilityScoreFlow',
    inputSchema: UserReliabilityScoreInputSchema,
    outputSchema: UserReliabilityScoreOutputSchema,
  },
  async input => {
    const {output} = await userReliabilityScorePrompt(input);
    return output!;
  }
);
