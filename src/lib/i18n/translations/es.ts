import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const ES: Translations = {
  [COMMON.ERROR]: 'Algo salió mal. Actualiza la página.',
  [COMMON.HOME]: 'Inicio',
  [COMMON.CHANGE_LANGUAGE]: 'Cambiar idioma',
  [COMMON.TOGGLE_MENU]: 'Mostrar u ocultar el menú',

  [SIDEBAR.LANGUAGE]: 'Idioma',
  [SIDEBAR.FAVORITE]: 'Favoritos',
  [SIDEBAR.HISTORY]: 'Historial',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Cerrar el menú de idiomas',

  [HEADER.SEARCH]: 'Buscar',
  [HEADER.GITHUB_REPOSITORY]: 'Repositorio de GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'No hay elementos en la lista.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Borrar todos los elementos',
  [HEADER.CLEAR_ALL_CONFIRM]:
    '¿Seguro que quieres eliminar todos los elementos de esta lista?',
  [HEADER.CLEAR_SEARCH]: 'Borrar búsqueda',
  [HEADER.CLOSE_DIALOG]: 'Cerrar diálogo',
  [HEADER.REMOVE_FROM_LIST]: 'Quitar de la lista',
  [HEADER.CLEAR_HISTORY]: 'Borrar historial',
  [HEADER.CLEAR_FAVORITE]: 'Borrar favoritos',
  [HEADER.SETTINGS]: 'Configuración',

  [ITEM.FAVORITE]: 'Añadir a favoritos',
  [ITEM.UNFAVORITE]: 'Quitar de favoritos',
  [ITEM.COPY_LINK]: 'Copiar enlace al portapapeles',
  [ITEM.LINK_COPIED]: 'Enlace copiado al portapapeles',
};

export default ES;
