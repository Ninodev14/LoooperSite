import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blockSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('text_single'),
    heading: z.string().optional(),
    text: z.string(),
  }),
  z.object({
    type: z.literal('image_text'),
    heading: z.string().optional(),
    image: z.string(),
    imageAlt: z.string().optional(),
    imageLegend: z.string().optional(),
    text: z.string(),
    imagePosition: z.enum(['gauche', 'droite']).default('gauche'),
  }),
  z.object({
    type: z.literal('text_two_columns'),
    heading: z.string().optional(),
    column1: z.string(),
    column2: z.string(),
  }),
  z.object({
    type: z.literal('full_image_text'),
    heading: z.string().optional(),
    image: z.string(),
    imageAlt: z.string().optional(),
    imageLegend: z.string().optional(),
    text: z.string(),
  }),
  z.object({
    type: z.literal('text_three_columns'),
    heading: z.string().optional(),
    column1: z.string(),
    column2: z.string(),
    column3: z.string(),
  }),
  z.object({
    type: z.literal('faq'),
    heading: z.string().optional(),
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
  }),
  z.object({
    type: z.literal('two_images'),
    heading: z.string().optional(),
    image1: z.string(),
    image1Alt: z.string().optional(),
    image1Legend: z.string().optional(),
    image2: z.string(),
    image2Alt: z.string().optional(),
    image2Legend: z.string().optional(),
  }),
  z.object({
    type: z.literal('text_button'),
    heading: z.string().optional(),
    text: z.string(),
    buttonLabel: z.string().optional(),
  }),
]);

const ressources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ressources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    metaDescription: z.string().optional(),
    date: z.coerce.date(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageLegend: z.string().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
    blocks: z.array(blockSchema).optional(),
  }),
});

export const collections = { ressources };