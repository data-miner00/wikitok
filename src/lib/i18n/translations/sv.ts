import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const SV: Translations = {
  [COMMON.ERROR]: 'Något gick fel. Ladda om sidan.',
  [COMMON.HOME]: 'Startsida',
  [COMMON.CHANGE_LANGUAGE]: 'Byt språk',
  [COMMON.TOGGLE_MENU]: 'Visa eller dölj menyn',

  [SIDEBAR.LANGUAGE]: 'Språk',
  [SIDEBAR.FAVORITE]: 'Favoriter',
  [SIDEBAR.HISTORY]: 'Historik',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Stäng språkmenyn',

  [HEADER.SEARCH]: 'Sök',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub-repo',
  [HEADER.NO_ITEM_IN_LIST]: 'Listan är tom.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Ta bort alla objekt',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Vill du verkligen ta bort alla objekt från listan?',
  [HEADER.CLEAR_SEARCH]: 'Rensa sökningen',
  [HEADER.CLOSE_DIALOG]: 'Stäng dialogrutan',
  [HEADER.REMOVE_FROM_LIST]: 'Ta bort från listan',
  [HEADER.CLEAR_HISTORY]: 'Rensa historik',
  [HEADER.CLEAR_FAVORITE]: 'Rensa favoriter',
  [HEADER.SETTINGS]: 'Inställningar',

  [ITEM.FAVORITE]: 'Lägg till i favoriter',
  [ITEM.UNFAVORITE]: 'Ta bort från favoriter',
  [ITEM.COPY_LINK]: 'Kopiera länken till urklipp',
  [ITEM.LINK_COPIED]: 'Länken har kopierats till urklipp',
};

export default SV;
