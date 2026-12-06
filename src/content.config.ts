import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** Category label shown above the page title. */
				badge: z.string().optional(),
				/** Hero container color role. */
				tone: z.enum(['primary', 'tertiary', 'neutral']).default('primary'),
			}),
		}),
	}),
};
