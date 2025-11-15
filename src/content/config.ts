import { defineCollection, z } from "astro:content";

const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    slug: z.string().optional(),
    date: z.date(),
    updated: z.date().optional(),
    author: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

const pages = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    slug: z.string().optional(),
    order: z.number().optional()
  })
});

const authors = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    bio: z.string().optional(),
    avatar: z.string().optional()
  })
});

const categories = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    description: z.string().optional()
  })
});

const tags = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    description: z.string().optional()
  })
});

export const collections = { posts, pages, authors, categories, tags };