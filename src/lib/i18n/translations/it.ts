import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const IT: Translations = {
  [COMMON.ERROR]: 'Qualcosa è andato storto. Ricarica la pagina.',
  [COMMON.HOME]: 'Home',
  [COMMON.CHANGE_LANGUAGE]: 'Cambia lingua',
  [COMMON.TOGGLE_MENU]: 'Mostra o nascondi il menu',

  [SIDEBAR.LANGUAGE]: 'Lingua',
  [SIDEBAR.FAVORITE]: 'Preferiti',
  [SIDEBAR.HISTORY]: 'Cronologia',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Chiudi il menu delle lingue',

  [HEADER.SEARCH]: 'Cerca',
  [HEADER.GITHUB_REPOSITORY]: 'Repository GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Non ci sono elementi nell’elenco.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Rimuovi tutti gli elementi',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Vuoi davvero rimuovere tutti gli elementi da questo elenco?',
  [HEADER.CLEAR_SEARCH]: 'Cancella ricerca',
  [HEADER.CLOSE_DIALOG]: 'Chiudi finestra di dialogo',
  [HEADER.REMOVE_FROM_LIST]: 'Rimuovi dall’elenco',
  [HEADER.CLEAR_HISTORY]: 'Cancella cronologia',
  [HEADER.CLEAR_FAVORITE]: 'Cancella preferiti',
  [HEADER.SETTINGS]: 'Impostazioni',

  [ITEM.FAVORITE]: 'Aggiungi ai preferiti',
  [ITEM.UNFAVORITE]: 'Rimuovi dai preferiti',
  [ITEM.COPY_LINK]: 'Copia link negli appunti',
  [ITEM.LINK_COPIED]: 'Link copiato negli appunti',
};

export default IT;
