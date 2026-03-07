<script lang="ts">
  import '../app.css';

  let { children } = $props();
</script>

<svelte:head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<div class="min-h-screen" style="background:#111111; color:#e5e5e5;">
  <div class="mx-auto max-w-[720px] px-6 py-12">
    <header class="mb-12">
      <a href="/" class="text-xl font-bold tracking-tight" style="color:#e5e5e5; text-decoration:none;">
        hwangjungmin.dev
      </a>
      <p class="mt-1 text-sm" style="color:#999;">
        Claude Code, AI, 개발 이야기
      </p>
    </header>

    <main>
      {@render children()}
    </main>

    <footer class="mt-24 pt-8 text-sm border-t" style="color:#999; border-color:#333;">
      <div class="flex justify-between">
        <span>© 2026</span>
        <a href="/rss.xml" style="color:#7dd3fc;">RSS</a>
      </div>
    </footer>
  </div>
</div>
