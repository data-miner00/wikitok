<script lang="ts">
  import { onDestroy, onMount } from 'svelte';

  import { COMMON, HEADER, SIDEBAR, t } from '$lib/i18n/translations.svelte';

  import { localStorageLanguageKey, localStoragePrefix } from './constants';
  import { gitHubRepoUrl, wikipediaUrl } from './constants';
  import { type Language, languageMap } from './types';

  type Props = {
    isOpen: boolean;
    isHistoryDialogOpen: boolean;
    isFavoriteDialogOpen: boolean;
  };

  let {
    isOpen = $bindable(),
    isFavoriteDialogOpen = $bindable(),
    isHistoryDialogOpen = $bindable(),
  }: Props = $props();

  let isLanguageMenuOpen = $state(false);

  function changeLanguage(language: Language) {
    localStorage.setItem(
      localStoragePrefix + localStorageLanguageKey,
      language
    );
    window.location.reload();
  }

  let mobileSidebar: HTMLElement | null;

  function onClickOutside(event: Event) {
    const burgerButton = document.querySelector(
      'button[aria-controls="mobile-menu"]'
    );

    if (
      isOpen &&
      !burgerButton?.contains(event.target as any) &&
      !mobileSidebar?.contains(event.target as any)
    ) {
      isOpen = false;
    }
  }

  onMount(() => {
    window.addEventListener('click', onClickOutside);
  });

  onDestroy(() => {
    window.removeEventListener('click', onClickOutside);
  });
</script>

<aside
  bind:this={mobileSidebar}
  id="mobile-menu"
  class="absolute top-0 z-20 h-screen w-4/5 border-r border-solid border-[#444] bg-[#222]/80 transition-all duration-150 {isOpen
    ? 'right-0'
    : '-right-full'}"
>
  <ul>
    <li class="w-full p-5">
      <button
        class="cursor-pointer"
        onclick={() => (isOpen = !isOpen)}
        aria-label={t(COMMON.TOGGLE_MENU)}
      >
        <i class="bi bi-x-lg text-3xl"></i>
      </button>
    </li>

    <li class="w-full px-5 py-5 text-xl">
      <button
        class="cursor-pointer"
        onclick={() => (isLanguageMenuOpen = !isLanguageMenuOpen)}
        aria-label={t(COMMON.CHANGE_LANGUAGE)}
        aria-expanded={isLanguageMenuOpen}
        aria-controls="language-menu-sidebar"
      >
        <i class="bi bi-translate" aria-hidden="true"></i>

        <span>{t(SIDEBAR.LANGUAGE)}</span>
      </button>
    </li>
    <li class="w-full px-5 py-5 text-xl">
      <button
        class="cursor-pointer"
        onclick={() => (isFavoriteDialogOpen = !isFavoriteDialogOpen)}
      >
        <i class="bi bi-heart" aria-hidden="true"></i>

        <span>{t(SIDEBAR.FAVORITE)}</span>
      </button>
    </li>
    <li class="w-full px-5 py-5 text-xl">
      <button
        class="cursor-pointer"
        onclick={() => (isHistoryDialogOpen = !isHistoryDialogOpen)}
      >
        <i class="bi bi-clock" aria-hidden="true"></i>

        <span>{t(SIDEBAR.HISTORY)}</span>
      </button>
    </li>
    <li class="w-full px-5 py-5 text-xl">
      <a
        href={gitHubRepoUrl}
        title={t(HEADER.GITHUB_REPOSITORY)}
        target="_blank"
        aria-label={t(HEADER.GITHUB_REPOSITORY)}
        rel="noopener noreferrer"
      >
        <i class="bi bi-github" aria-hidden="true"></i>
        <span>GitHub</span>
      </a>
    </li>
    <li class="w-full px-5 py-5 text-xl">
      <a
        href={wikipediaUrl}
        title="Wikipedia"
        target="_blank"
        aria-label="Wikipedia"
        rel="noopener noreferrer"
      >
        <i class="bi bi-wikipedia" aria-hidden="true"></i>
        <span>Wikipedia</span>
      </a>
    </li>
  </ul>
</aside>

{#if isLanguageMenuOpen}
  <ul
    id="language-menu-sidebar"
    class="absolute inset-5 z-30 overflow-y-auto rounded-xl bg-black/80 text-3xl"
    aria-labelledby="language-toggle"
  >
    <li>
      <button
        class="block w-full cursor-pointer py-3 hover:bg-white/10"
        onclick={() => (isLanguageMenuOpen = false)}
        tabindex="0"
        aria-label={t(SIDEBAR.CLOSE_LANGUAGE_MENU)}
      >
        <i class="bi bi-x-lg text-3xl"></i>
      </button>
    </li>

    {#each Object.keys(languageMap) as lang}
      <li>
        <button
          class="block w-full cursor-pointer py-3 hover:bg-white/10"
          onclick={() => changeLanguage(lang as Language)}
          tabindex="0">{languageMap[lang as Language]}</button
        >
      </li>
    {/each}
  </ul>
{/if}
