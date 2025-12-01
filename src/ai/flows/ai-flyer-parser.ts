'use server';

/**
 * @fileOverview An AI-powered flyer parser for extracting product names and prices from images.
 *
 * - aiFlyerParser - A function that handles the flyer parsing process.
 * - AiFlyerParserInput - The input type for the aiFlyerParser function.
 * - AiFlyerParserOutput - The return type for the aiFlyerParser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFlyerParserInputSchema = z.object({
  flyerDataUri: z
    .string()
    .describe(
      "A flyer image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiFlyerParserInput = z.infer<typeof AiFlyerParserInputSchema>;

const AiFlyerParserOutputSchema = z.object({
  products: z.array(
    z.object({
      name: z.string().describe('The name of the product.'),
      price: z.string().describe('The price of the product.'),
    })
  ).describe('A list of products extracted from the flyer image.'),
});
export type AiFlyerParserOutput = z.infer<typeof AiFlyerParserOutputSchema>;

export async function aiFlyerParser(input: AiFlyerParserInput): Promise<AiFlyerParserOutput> {
  return aiFlyerParserFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFlyerParserPrompt',
  input: {schema: AiFlyerParserInputSchema},
  output: {schema: AiFlyerParserOutputSchema},
  prompt: `You are an AI assistant tasked with extracting product information from a flyer image.

You will be provided with an image of a flyer. Extract the product name and price for each product listed in the flyer.

Return the information as a JSON array of objects, where each object has a 'name' and a 'price' field.

Flyer Image: {{media url=flyerDataUri}}`,
});

const aiFlyerParserFlow = ai.defineFlow(
  {
    name: 'aiFlyerParserFlow',
    inputSchema: AiFlyerParserInputSchema,
    outputSchema: AiFlyerParserOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
