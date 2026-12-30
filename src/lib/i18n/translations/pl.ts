import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const PL: Translations = {
  [COMMON.ERROR]: 'Coś poszło nie tak. Odśwież stronę.',
  [COMMON.HOME]: 'Strona główna',
  [COMMON.CHANGE_LANGUAGE]: 'Zmień język',
  [COMMON.TOGGLE_MENU]: 'Pokaż lub ukryj menu',

  [SIDEBAR.LANGUAGE]: 'Język',
  [SIDEBAR.FAVORITE]: 'Ulubione',
  [SIDEBAR.HISTORY]: 'Historia',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Zamknij menu języków',

  [HEADER.SEARCH]: 'Szukaj',
  [HEADER.GITHUB_REPOSITORY]: 'Repozytorium GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Lista jest pusta.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Usuń wszystkie elementy',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Czy na pewno chcesz usunąć wszystkie elementy z tej listy?',
  [HEADER.CLEAR_SEARCH]: 'Wyczyść wyszukiwanie',
  [HEADER.CLOSE_DIALOG]: 'Zamknij okno dialogowe',
  [HEADER.REMOVE_FROM_LIST]: 'Usuń z listy',
  [HEADER.CLEAR_HISTORY]: 'Wyczyść historię',
  [HEADER.CLEAR_FAVORITE]: 'Wyczyść ulubione',
  [HEADER.SETTINGS]: 'Ustawienia',

  [ITEM.FAVORITE]: 'Dodaj do ulubionych',
  [ITEM.UNFAVORITE]: 'Usuń z ulubionych',
  [ITEM.COPY_LINK]: 'Kopiuj link do schowka',
  [ITEM.LINK_COPIED]: 'Link skopiowany do schowka',
};

export default PL;
