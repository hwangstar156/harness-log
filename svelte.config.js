import { mdsvex, escapeSvelte } from 'mdsvex';
import { createHighlighter } from 'shiki';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const theme = 'github-dark';
const highlighter = await createHighlighter({
  themes: [theme],
  langs: ['javascript', 'typescript', 'svelte', 'bash', 'css', 'html', 'json', 'python', 'yaml', 'markdown']
});

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: ['.svelte', '.md'],
  preprocess: [
    vitePreprocess(),
    mdsvex({
      extensions: ['.md'],
      highlight: {
        highlighter: async (code, lang, meta) => {
          const html = escapeSvelte(
            highlighter.codeToHtml(code, {
              lang: lang ?? 'text',
              theme,
              meta: { __raw: meta }
            })
          );
          return `{@html \`${html}\`}`;
        }
      }
    })
  ],
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: undefined,
      strict: true
    }),
  }
};

export default config;
