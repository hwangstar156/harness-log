<script lang="ts">
  import type { PageProps } from './$types';
  import Giscus from '@giscus/svelte';
  import {
    PUBLIC_SITE_URL,
    PUBLIC_GISCUS_REPO,
    PUBLIC_GISCUS_REPO_ID,
    PUBLIC_GISCUS_CATEGORY,
    PUBLIC_GISCUS_CATEGORY_ID
  } from '$env/static/public';

  let { data }: PageProps = $props();

  const { content: Content, meta } = data;

  const giscusEnabled =
    PUBLIC_GISCUS_REPO &&
    PUBLIC_GISCUS_REPO_ID &&
    PUBLIC_GISCUS_CATEGORY_ID;

  const pageUrl = `${PUBLIC_SITE_URL}/blog/${meta.slug ?? ''}`;
</script>

<svelte:head>
  <title>{meta.title} — hwangjungmin.dev</title>
  <meta name="description" content={meta.description} />
  <meta property="og:title" content={meta.title} />
  <meta property="og:description" content={meta.description} />
  <meta property="og:url" content={pageUrl} />
  <meta property="og:type" content="article" />
</svelte:head>

<article>
  <header class="mb-10">
    <time class="text-sm font-mono" style="color:#999;">{meta.date}</time>
    <h1 class="mt-2 text-2xl font-bold leading-tight" style="color:#e5e5e5;">
      {meta.title}
    </h1>
    {#if meta.tags?.length}
      <div class="mt-3 flex gap-2 flex-wrap">
        {#each meta.tags as tag}
          <span class="text-xs px-2 py-0.5 rounded" style="background:#1e1e1e; color:#7dd3fc;">
            #{tag}
          </span>
        {/each}
      </div>
    {/if}
  </header>

  <div class="prose prose-invert max-w-none">
    <Content />
  </div>
</article>

{#if giscusEnabled}
  <section class="mt-16 pt-8 border-t" style="border-color:#333;">
    <Giscus
      repo={PUBLIC_GISCUS_REPO}
      repoId={PUBLIC_GISCUS_REPO_ID}
      category={PUBLIC_GISCUS_CATEGORY}
      categoryId={PUBLIC_GISCUS_CATEGORY_ID}
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme="dark_dimmed"
      lang="ko"
      loading="lazy"
    />
  </section>
{/if}

<nav class="mt-12 pt-8 border-t text-sm" style="border-color:#333;">
  <a href="/" style="color:#7dd3fc;">← 목록으로</a>
</nav>
