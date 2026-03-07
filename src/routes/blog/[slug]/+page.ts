import type { PageLoad, EntryGenerator } from './$types';
import { getPosts } from '$lib/posts';
import { error } from '@sveltejs/kit';

export const prerender = true;

export const entries: EntryGenerator = async () => {
  const posts = await getPosts();
  return posts.map(({ slug }) => ({ slug }));
};

export const load: PageLoad = async ({ params }) => {
  try {
    const post = await import(`../../../posts/${params.slug}.md`);
    return {
      content: post.default,
      meta: post.metadata
    };
  } catch {
    error(404, `Post not found: ${params.slug}`);
  }
};
