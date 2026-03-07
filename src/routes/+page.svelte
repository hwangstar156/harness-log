<script lang="ts">
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>hwangjungmin.dev</title>
  <meta name="description" content="Claude Code, AI, 개발 이야기" />
  <meta property="og:title" content="hwangjungmin.dev" />
  <meta property="og:description" content="Claude Code, AI, 개발 이야기" />
  <meta property="og:type" content="website" />
</svelte:head>

<ul class="space-y-8 list-none p-0 m-0">
  {#each data.posts as post}
    <li>
      <article>
        <time class="text-sm font-mono" style="color:#999;">{post.date}</time>
        <h2 class="mt-1 text-lg font-semibold leading-snug">
          <a href="/blog/{post.slug}" style="color:#e5e5e5; text-decoration:none;">
            {post.title}
          </a>
        </h2>
        {#if post.description}
          <p class="mt-1 text-sm" style="color:#999;">{post.description}</p>
        {/if}
        {#if post.tags?.length}
          <div class="mt-2 flex gap-2 flex-wrap">
            {#each post.tags as tag}
              <span class="text-xs px-2 py-0.5 rounded" style="background:#1e1e1e; color:#7dd3fc;">
                #{tag}
              </span>
            {/each}
          </div>
        {/if}
      </article>
    </li>
  {/each}
</ul>
