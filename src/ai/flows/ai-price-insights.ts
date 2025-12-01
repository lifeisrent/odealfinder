'use server';

/**
 * @fileOverview This file implements the AI Price Insights flow, which allows users to ask questions about product prices
 * and receive AI-powered insights about the best deals and predicted price fluctuations.
 *
 * - aiPriceInsights - A function that takes a user question and returns AI-generated price insights.
 * - AIPriceInsightsInput - The input type for the aiPriceInsights function (a string question).
 * - AIPriceInsightsOutput - The return type for the aiPriceInsights function (a string response).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPriceInsightsInputSchema = z.string().describe('The user question about product prices.');
export type AIPriceInsightsInput = z.infer<typeof AIPriceInsightsInputSchema>;

const AIPriceInsightsOutputSchema = z
  .string()
  .describe('The AI-generated insights about product prices.');
export type AIPriceInsightsOutput = z.infer<typeof AIPriceInsightsOutputSchema>;

export async function aiPriceInsights(input: AIPriceInsightsInput): Promise<AIPriceInsightsOutput> {
  return aiPriceInsightsFlow(input);
}

const aiPriceInsightsPrompt = ai.definePrompt({
  name: 'aiPriceInsightsPrompt',
  input: {schema: AIPriceInsightsInputSchema},
  output: {schema: AIPriceInsightsOutputSchema},
  prompt: `You are a helpful AI assistant that provides insights about product prices and helps users find the best deals.

  The user will ask a question about product prices, such as "When is the best time to buy eggs?" or "Where is the cheapest pork belly this week?"
  Your goal is to analyze the available data and provide informative and helpful insights to the user.
  Consider factors such as current prices, historical price trends, and upcoming promotions.

  Question: {{{$input}}}
  `,
});

const aiPriceInsightsFlow = ai.defineFlow(
  {
    name: 'aiPriceInsightsFlow',
    inputSchema: AIPriceInsightsInputSchema,
    outputSchema: AIPriceInsightsOutputSchema,
  },
  async input => {
    const {output} = await aiPriceInsightsPrompt(input);
    return output!;
  }
);
