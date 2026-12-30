<script lang="ts">
  import { ITEM, t } from '$lib/i18n/translations.svelte';

  import type { WikiListItem } from './types';

  type Props = {
    backgroundUrl: string;
    wikiUrl: string;
    title: string;
    excerpt: string;
    isFaved?: boolean;
    smallBackgroundUrl: string;
    onVisit: (item: WikiListItem) => void;
    onFavorite: (item: WikiListItem, isFavorite: boolean) => void;
  };

  let {
    backgroundUrl,
    wikiUrl,
    title,
    excerpt,
    onVisit,
    onFavorite,
    isFaved,
    smallBackgroundUrl,
  }: Props = $props();

  let isFavorite = $state<boolean>(!!isFaved);

  let showHeartBurst = $state(false);
  let heartBurstId = $state(0);
  let burstTimeoutId: ReturnType<typeof setTimeout>;

  function handleClick() {
    onVisit({
      title,
      extract: excerpt,
      url: wikiUrl,
      thumbnail: backgroundUrl,
      smallThumbnail: smallBackgroundUrl,
    } as WikiListItem);
  }

  function handleFavorite(event: MouseEvent) {
    event.preventDefault();
    isFavorite = !isFavorite;

    onFavorite(
      {
        title,
        extract: excerpt,
        url: wikiUrl,
        thumbnail: backgroundUrl,
        smallThumbnail: smallBackgroundUrl,
      } as WikiListItem,
      isFavorite
    );
  }

  function triggerHeartBurst() {
    heartBurstId += 1;
    showHeartBurst = true;

    clearTimeout(burstTimeoutId);
    burstTimeoutId = setTimeout(() => {
      showHeartBurst = false;
    }, 800);
  }

  function handleDoubleTapFavorite(event: MouseEvent) {
    triggerHeartBurst();
    handleFavorite(event);
  }

  function copyToClipboard(content: string): void {
    if (!navigator.clipboard) {
      const el = document.createElement('input');
      el.value = content;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    } else {
      navigator.clipboard.writeText(content);
    }

    alert(t(ITEM.LINK_COPIED));
  }
</script>

<article
  class="relative h-screen w-screen touch-manipulation snap-start bg-slate-400 bg-cover bg-center bg-no-repeat bg-blend-darken"
  ondblclick={handleDoubleTapFavorite}
  style:background-image={`url('${backgroundUrl}')`}
>
  {#if showHeartBurst}
    {#key heartBurstId}
      <div
        class="pointer-events-none absolute inset-0 z-10 grid place-items-center text-white drop-shadow-lg"
      >
        <i class="bi bi-heart-fill heart-burst text-8xl"></i>
      </div>
    {/key}
  {/if}
  <div class="absolute bottom-0 left-0 block w-full bg-black/50 p-4 text-white">
    <div class="mb-2 flex items-center gap-4">
      <a
        href={wikiUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="block text-3xl"
        onclick={handleClick}
      >
        <h2>{title}</h2>
      </a>
      <button
        class="block cursor-pointer"
        title={t(isFavorite ? ITEM.UNFAVORITE : ITEM.FAVORITE)}
        onclick={handleFavorite}
        aria-label={t(isFavorite ? ITEM.UNFAVORITE : ITEM.FAVORITE)}
      >
        {#if isFavorite}
          <i class="bi bi-heart-fill"></i>
          <span class="sr-only">{t(ITEM.UNFAVORITE)}</span>
        {:else}
          <i class="bi bi-heart"></i>
          <span class="sr-only">{t(ITEM.FAVORITE)}</span>
        {/if}
      </button>
      <button
        class="block cursor-pointer text-2xl"
        title={t(ITEM.COPY_LINK)}
        onclick={() => copyToClipboard(wikiUrl)}
        aria-label={t(ITEM.COPY_LINK)}
      >
        <i class="bi bi-link-45deg"></i>
        <span class="sr-only">{t(ITEM.COPY_LINK)}</span>
      </button>
    </div>
    <p>
      <span class="md:hidden">
        {#if excerpt.length > 200}
          {excerpt.slice(0, 200)}...
        {:else}
          {excerpt}
        {/if}
      </span>

      <span class="hidden md:inline" aria-hidden="true">
        {excerpt}
      </span>
    </p>
  </div>
</article>

<style>
  .heart-burst {
    transform: scale(0);
    animation: heart-burst 0.8s ease-out forwards;
  }

  @keyframes heart-burst {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    15% {
      transform: scale(1.2);
      opacity: 1;
    }
    30% {
      transform: scale(1);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 0;
    }
  }
</style>
