export type Post = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  draft: boolean;
};

export async function getPosts(): Promise<Post[]> {
  const paths = import.meta.glob('/src/posts/*.md', { eager: true });

  const posts = Object.entries(paths)
    .map(([path, file]: [string, any]) => {
      const slug = path.split('/').pop()!.replace('.md', '');
      const metadata = file.metadata as Omit<Post, 'slug'>;
      return { slug, ...metadata };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}
