import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";

const posts = defineCollection({
    name: "posts",
    directory: "content/blog",
    include: "**/*.{md,mdx}",
    schema: z.object({
        title: z.string(),
        summary: z.string(),
        publishedAt: z.string(),
        published: z.boolean().default(true),
        tags: z.array(z.string()).default([]),
        content: z.string(),
    }),
    transform: async (document, context) => {
        const mdx = await compileMDX(context, document);
        const words = document.content.trim().split(/\s+/).length;
        const readingTime = `${Math.max(1, Math.ceil(words / 200))} min read`;

        return {
            ...document,
            slug: document._meta.path,
            readingTime,
            mdx,
        };
    },
});

export default defineConfig({
    content: [posts],
});
