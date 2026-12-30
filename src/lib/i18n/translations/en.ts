import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const EN: Translations = {
  [COMMON.ERROR]: 'Something went wrong. Please refresh the web page.',
  [COMMON.HOME]: 'Home',
  [COMMON.CHANGE_LANGUAGE]: 'Change language',
  [COMMON.TOGGLE_MENU]: 'Toggle menu',

  [SIDEBAR.LANGUAGE]: 'Language',
  [SIDEBAR.FAVORITE]: 'Favorites',
  [SIDEBAR.HISTORY]: 'History',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Close language menu',

  [HEADER.SEARCH]: 'Search',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub repository',
  [HEADER.NO_ITEM_IN_LIST]: 'There are no items in the list.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Clear all items',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Are you sure you want to remove all items from this list?',
  [HEADER.CLEAR_SEARCH]: 'Clear search',
  [HEADER.CLOSE_DIALOG]: 'Close dialog',
  [HEADER.REMOVE_FROM_LIST]: 'Remove from list',
  [HEADER.CLEAR_HISTORY]: 'Clear history',
  [HEADER.CLEAR_FAVORITE]: 'Clear favorites',
  [HEADER.SETTINGS]: 'Settings',

  [ITEM.FAVORITE]: 'Favorite',
  [ITEM.UNFAVORITE]: 'Unfavorite',
  [ITEM.COPY_LINK]: 'Copy link to clipboard',
  [ITEM.LINK_COPIED]: 'Link successfully copied to clipboard',
};

export default EN;
