import { derived, writable } from 'svelte/store';

import {
  localStorageFavoriteKey,
  localStorageHistoryKey,
  localStoragePrefix,
} from './constants';
import type { WikiList } from './types';

export const historyQuery = writable('');
export const historyList = writable<WikiList>(
  localStorage.getItem(localStoragePrefix + localStorageHistoryKey)
    ? JSON.parse(
        localStorage.getItem(
          localStoragePrefix + localStorageHistoryKey
        ) as string
      )
    : []
);
export const filteredHistoryList = derived(
  [historyQuery, historyList],
  ([$historyQuery, $historyList]) =>
    $historyList.filter(
      (x) =>
        x.title.includes($historyQuery) || x.extract.includes($historyQuery)
    )
);

export const favoriteQuery = writable('');
export const favoriteList = writable<WikiList>(
  localStorage.getItem(localStoragePrefix + localStorageFavoriteKey)
    ? JSON.parse(
        localStorage.getItem(
          localStoragePrefix + localStorageFavoriteKey
        ) as string
      )
    : []
);
export const filteredFavoriteList = derived(
  [favoriteQuery, favoriteList],
  ([$favoriteQuery, $favoriteList]) =>
    $favoriteList.filter(
      (x) =>
        x.title.toLowerCase().includes($favoriteQuery.toLowerCase()) ||
        x.extract.toLowerCase().includes($favoriteQuery.toLowerCase())
    )
);

export function removeFavorite(url: string) {
  favoriteList.update((value) => {
    const updatedList = value.filter((x) => x.url !== url);
    localStorage.setItem(
      localStoragePrefix + localStorageFavoriteKey,
      JSON.stringify(updatedList)
    );
    return updatedList;
  });
}

export function clearFavoriteList() {
  localStorage.removeItem(localStoragePrefix + localStorageFavoriteKey);
  favoriteList.set([]);
}

export function clearHistoryList() {
  localStorage.removeItem(localStoragePrefix + localStorageHistoryKey);
  historyList.set([]);
}
