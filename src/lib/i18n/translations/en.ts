import { SIDEBAR, HEADER } from './keys';

import type { Translations } from '../translations.svelte';

export const EN: Translations = {
	[SIDEBAR.LANGUAGE]: 'Language',
	[SIDEBAR.FAVORITE]: 'Favorite',
	[SIDEBAR.HISTORY]: 'History',

  [HEADER.SEARCH]: 'Search',
  [HEADER.FAVORITE]: 'Favorite',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub Repository',
  [HEADER.PAST_VISITS]: 'Past visits',
  [HEADER.NO_ITEM_IN_LIST]: 'There are no items in the list.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Clear all items',
  [HEADER.CLEAR_HISTORY]: 'Clear histories',
  [HEADER.CLEAR_FAVORITE]: 'Clear favorites',
  [HEADER.SETTINGS]: 'Settings',
};

export default EN;
