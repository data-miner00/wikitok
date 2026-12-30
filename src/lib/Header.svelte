<script lang="ts">
  import { backInOut, circIn, cubicIn, sineIn } from 'svelte/easing';
  import { Spring, Tween, prefersReducedMotion } from 'svelte/motion';
  import { fade, fly } from 'svelte/transition';

  import {
    gitHubRepoUrl,
    localStorageFavoriteKey,
    localStorageHistoryKey,
    localStorageLanguageKey,
    localStoragePrefix,
    wikipediaUrl,
  } from './constants';
  import { COMMON, HEADER, t } from './i18n/translations.svelte';
  import { type Language, languageMap } from './types';

  type Props = {
    currentLanguage: Language;
    isHistoryDialogOpen: boolean;
    isFavoriteDialogOpen: boolean;
    isMobileSidebarOpen: boolean;
    clearStoredHistoryFn: Function;
    clearStoredFavoritesFn: Function;
  };

  let {
    currentLanguage,
    isFavoriteDialogOpen = $bindable(),
    isHistoryDialogOpen = $bindable(),
    isMobileSidebarOpen = $bindable(),
    clearStoredFavoritesFn,
    clearStoredHistoryFn,
  }: Props = $props();

  function changeLanguage(language: Language) {
    localStorage.setItem(
      localStoragePrefix + localStorageLanguageKey,
      language
    );
    window.location.reload();
  }

  function clearHistory() {
    localStorage.removeItem(localStoragePrefix + localStorageHistoryKey);
    isSettingsExpanded = false;
    clearStoredHistoryFn();
  }

  function clearFavorites() {
    localStorage.removeItem(localStoragePrefix + localStorageFavoriteKey);
    isSettingsExpanded = false;
    clearStoredFavoritesFn();
  }

  let isLanguageMenuOpen = $state(false);
  let isMenuExpanded = $state(false);
  let isSettingsExpanded = $state(false);

  function toggleLanguageMenu() {
    isLanguageMenuOpen = !isLanguageMenuOpen;

    // Automatically focus the first language button
    if (isLanguageMenuOpen) {
      setTimeout(() => {
        const firstLanguageButton = document.querySelector(
          '#language-menu button'
        );
        if (firstLanguageButton && firstLanguageButton instanceof HTMLElement) {
          firstLanguageButton.focus();
        }
      }, 0);
    }
  }
</script>

<header
  class="fixed top-0 left-0 z-10 flex w-screen items-center justify-between p-4 text-white"
>
  <div>
    <a
      href="/"
      class="logo text-2xl font-semibold tracking-wider uppercase"
      title={t(COMMON.HOME)}>Wikitok</a
    >
    <span>{currentLanguage}</span>
  </div>

  <nav class="flex items-center gap-8">
    {#if isMenuExpanded}
      <ul
        transition:fade={{ duration: 200, easing: cubicIn }}
        class="relative flex items-center gap-3 text-xl after:absolute after:top-2 after:-right-5 after:h-4 after:w-px after:bg-white/40"
        id="menu"
      >
        <li>
          <a
            href={wikipediaUrl}
            title="Wikipedia"
            target="_blank"
            aria-label="Wikipedia"
            rel="noopener noreferrer"
          >
            <i class="bi bi-wikipedia" aria-hidden="true"></i>
            <span class="sr-only">Wikipedia</span>
          </a>
        </li>
        <li>
          <a
            href={gitHubRepoUrl}
            title={t(HEADER.GITHUB_REPOSITORY)}
            target="_blank"
            aria-label={t(HEADER.GITHUB_REPOSITORY)}
            rel="noopener noreferrer"
          >
            <i class="bi bi-github" aria-hidden="true"></i>
            <span class="sr-only">{t(HEADER.GITHUB_REPOSITORY)}</span>
          </a>
        </li>
        <li>
          <button
            class="cursor-pointer outline-0"
            title={t(HEADER.FAVORITE)}
            aria-label={t(HEADER.FAVORITE)}
            onclick={() => (isFavoriteDialogOpen = !isFavoriteDialogOpen)}
          >
            <i class="bi bi-heart" aria-hidden="true"></i>
            <span class="sr-only">{t(HEADER.FAVORITE)}</span>
          </button>
        </li>
        <li>
          <button
            class="cursor-pointer outline-0"
            title={t(HEADER.HISTORY)}
            aria-label={t(HEADER.HISTORY)}
            onclick={() => (isHistoryDialogOpen = !isHistoryDialogOpen)}
          >
            <i class="bi bi-clock" aria-hidden="true"></i>
            <span class="sr-only">{t(HEADER.HISTORY)}</span>
          </button>
        </li>
        <li class="relative">
          <button
            id="language-toggle"
            class="cursor-pointer"
            onclick={toggleLanguageMenu}
            aria-label={t(COMMON.CHANGE_LANGUAGE)}
            aria-expanded={isLanguageMenuOpen}
            aria-controls="language-menu"
          >
            <i class="bi bi-translate" aria-hidden="true"></i>
            <span class="sr-only">{t(COMMON.CHANGE_LANGUAGE)}</span>
          </button>

          {#if isLanguageMenuOpen}
            <ul
              transition:fly={{ y: -10, duration: 200, easing: sineIn }}
              id="language-menu"
              class="absolute right-0 -bottom-[570px] overflow-hidden rounded bg-white/20 text-lg shadow-md"
              aria-labelledby="language-toggle"
            >
              {#each Object.keys(languageMap) as lang}
                <li>
                  <button
                    class="block w-full cursor-pointer px-2 py-1 hover:bg-black/40"
                    onclick={() => changeLanguage(lang as Language)}
                    tabindex="0">{languageMap[lang as Language]}</button
                  >
                </li>
              {/each}
            </ul>
          {/if}
        </li>
        <!-- I am thinking of removing this -->
        {#if false}
          <li class="relative">
            <button
              class="cursor-pointer outline-0"
              title={t(HEADER.SETTINGS)}
              aria-label={t(HEADER.SETTINGS)}
              onclick={() => (isSettingsExpanded = !isSettingsExpanded)}
            >
              <i class="bi bi-gear" aria-hidden="true"></i>
              <span class="sr-only">{t(HEADER.SETTINGS)}</span>
            </button>

            {#if isSettingsExpanded}
              <ul
                transition:fly={{ y: -10, duration: 200, easing: circIn }}
                id="settings-menu"
                class="absolute right-0 -bottom-24 overflow-hidden rounded bg-white/20 text-lg shadow-md"
                aria-labelledby="settings-toggle"
              >
                <li>
                  <button
                    class="block w-40 cursor-pointer px-2 py-1 hover:bg-black/40"
                    onclick={clearHistory}
                    tabindex="0"
                  >
                    <i class="bi bi-clock-history"></i>
                    <span>{t(HEADER.CLEAR_HISTORY)}</span>
                  </button>
                </li>
                <li>
                  <button
                    class="block w-full cursor-pointer px-2 py-1 hover:bg-black/40"
                    onclick={clearFavorites}
                    tabindex="0"
                  >
                    <i class="bi bi-heartbreak"></i>
                    <span>{t(HEADER.CLEAR_FAVORITE)}</span>
                  </button>
                </li>
              </ul>
            {/if}
          </li>
        {/if}
      </ul>
    {/if}

    <button
      class="cursor-pointer text-2xl lg:hidden"
      onclick={() => (isMobileSidebarOpen = !isMobileSidebarOpen)}
      aria-label={t(COMMON.TOGGLE_MENU)}
      aria-expanded={isMobileSidebarOpen}
      aria-controls="mobile-menu"
    >
      <i class="bi bi-list" aria-hidden="true"></i>
    </button>

    <button
      class="hidden cursor-pointer text-2xl text-white lg:block"
      onclick={() => (isMenuExpanded = !isMenuExpanded)}
      aria-label={t(COMMON.TOGGLE_MENU)}
      aria-expanded={isMenuExpanded}
      aria-controls="menu"
    >
      <i class="bi {isMenuExpanded ? 'bi-x-lg' : 'bi-list'}" aria-hidden="true"
      ></i>
    </button>
  </nav>
</header>
