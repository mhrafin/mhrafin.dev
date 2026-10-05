import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import areasData from "./data/areas.json";
import areaAliasesData from "./data/area-aliases.json";

const areaIds = Object.keys(areasData);
const areaAliases = areaAliasesData as Record<string, string>;

const experiences = defineCollection({
  loader: file("src/data/experiences.json"),
  schema: z.object({
    jobTitle: z.string(),
    organization: z.string(),
    location: z.string().optional(),
    locationType: z.string().optional(),
    employmentType: z.string().optional(),
    currentlyWorking: z.coerce.boolean().optional(),

    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),

    highlight: z.string().optional(),

    skills: z.array(z.string()).optional(),
  }),
});

const areas = defineCollection({
  loader: file("src/data/areas.json"),
  schema: z.object({
    label: z.string(),
    description: z.string().optional(),
    featured: z.boolean().optional().default(false),
  }),
});

const authors = defineCollection({
  loader: file("src/data/authors.json"),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      area: reference("areas"),
      tags: z.array(z.string().min(1)).optional().default([]),
      author: reference("authors"),
      featured: z.boolean().optional().default(false),
      quote: z.string().min(1),
      heroImage: image().optional(),
      heroAlt: z.string().max(125).optional(),
      heroCredit: z.string().optional(),
    }),
});

export const collections = { experiences, areas, authors, writing };
