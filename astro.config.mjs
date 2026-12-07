// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import mermaid from 'astro-mermaid';
import rehypeTableWrapper from './src/lib/rehype-table-wrapper.mjs';

// https://astro.build/config
export default defineConfig({
  //https://hdkp81.github.io/blog-hdkp81/,
  site: 'https://hdkp81.github.io',
  base: '/blog-hdkp81',
  integrations: [
    mdx({
      remarkPlugins: [remarkMath, remarkGfm],
      rehypePlugins: [
        rehypeKatex,
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'wrap',
            properties: {
              className: ['anchor-link'],
            },
          },
        ],
        rehypeTableWrapper,
      ],
    }),
    sitemap(),
    vue(),
    mermaid({
      theme: 'default',
      autoTheme: true,
      mermaidConfig: {
        securityLevel: 'loose',
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMath, remarkGfm],
    rehypePlugins: [
      rehypeKatex,
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'wrap',
          properties: {
            className: ['anchor-link'],
          },
        },
      ],
      rehypeTableWrapper,
    ],
  },
  server: {
    port: 3001,
    host: '127.0.0.1'
  },
});
