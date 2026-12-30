import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const FR: Translations = {
  [COMMON.ERROR]: 'Une erreur s’est produite. Veuillez actualiser la page.',
  [COMMON.HOME]: 'Accueil',
  [COMMON.CHANGE_LANGUAGE]: 'Changer de langue',
  [COMMON.TOGGLE_MENU]: 'Afficher ou masquer le menu',

  [SIDEBAR.LANGUAGE]: 'Langue',
  [SIDEBAR.FAVORITE]: 'Favoris',
  [SIDEBAR.HISTORY]: 'Historique',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Fermer le menu des langues',

  [HEADER.SEARCH]: 'Rechercher',
  [HEADER.GITHUB_REPOSITORY]: 'Dépôt GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'La liste est vide.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Supprimer tous les éléments',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Voulez-vous vraiment supprimer tous les éléments de cette liste\u00a0?',
  [HEADER.CLEAR_SEARCH]: 'Effacer la recherche',
  [HEADER.CLOSE_DIALOG]: 'Fermer la boîte de dialogue',
  [HEADER.REMOVE_FROM_LIST]: 'Retirer de la liste',
  [HEADER.CLEAR_HISTORY]: 'Effacer l’historique',
  [HEADER.CLEAR_FAVORITE]: 'Effacer les favoris',
  [HEADER.SETTINGS]: 'Paramètres',

  [ITEM.FAVORITE]: 'Ajouter aux favoris',
  [ITEM.UNFAVORITE]: 'Retirer des favoris',
  [ITEM.COPY_LINK]: 'Copier le lien dans le presse-papiers',
  [ITEM.LINK_COPIED]: 'Lien copié dans le presse-papiers',
};

export default FR;
