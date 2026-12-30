import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const DE: Translations = {
  [COMMON.ERROR]: 'Etwas ist schiefgelaufen. Bitte lade die Seite neu.',
  [COMMON.HOME]: 'Startseite',
  [COMMON.CHANGE_LANGUAGE]: 'Sprache ändern',
  [COMMON.TOGGLE_MENU]: 'Menü ein- oder ausblenden',

  [SIDEBAR.LANGUAGE]: 'Sprache',
  [SIDEBAR.FAVORITE]: 'Favoriten',
  [SIDEBAR.HISTORY]: 'Verlauf',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Sprachmenü schließen',

  [HEADER.SEARCH]: 'Suchen',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub-Repository',
  [HEADER.NO_ITEM_IN_LIST]: 'Die Liste ist leer.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Alle Einträge entfernen',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Möchtest du wirklich alle Einträge aus dieser Liste entfernen?',
  [HEADER.CLEAR_SEARCH]: 'Suche löschen',
  [HEADER.CLOSE_DIALOG]: 'Dialog schließen',
  [HEADER.REMOVE_FROM_LIST]: 'Aus der Liste entfernen',
  [HEADER.CLEAR_HISTORY]: 'Verlauf löschen',
  [HEADER.CLEAR_FAVORITE]: 'Favoriten löschen',
  [HEADER.SETTINGS]: 'Einstellungen',

  [ITEM.FAVORITE]: 'Zu Favoriten hinzufügen',
  [ITEM.UNFAVORITE]: 'Aus Favoriten entfernen',
  [ITEM.COPY_LINK]: 'Link in die Zwischenablage kopieren',
  [ITEM.LINK_COPIED]: 'Link in die Zwischenablage kopiert',
};

export default DE;
