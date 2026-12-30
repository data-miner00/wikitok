import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const RU: Translations = {
  [COMMON.ERROR]: 'Что-то пошло не так. Обновите страницу.',
  [COMMON.HOME]: 'Главная',
  [COMMON.CHANGE_LANGUAGE]: 'Сменить язык',
  [COMMON.TOGGLE_MENU]: 'Показать или скрыть меню',

  [SIDEBAR.LANGUAGE]: 'Язык',
  [SIDEBAR.FAVORITE]: 'Избранное',
  [SIDEBAR.HISTORY]: 'История',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Закрыть меню выбора языка',

  [HEADER.SEARCH]: 'Поиск',
  [HEADER.GITHUB_REPOSITORY]: 'Репозиторий на GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Список пуст.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Удалить все элементы',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Вы действительно хотите удалить все элементы из этого списка?',
  [HEADER.CLEAR_SEARCH]: 'Очистить поиск',
  [HEADER.CLOSE_DIALOG]: 'Закрыть диалоговое окно',
  [HEADER.REMOVE_FROM_LIST]: 'Удалить из списка',
  [HEADER.CLEAR_HISTORY]: 'Очистить историю',
  [HEADER.CLEAR_FAVORITE]: 'Очистить избранное',
  [HEADER.SETTINGS]: 'Настройки',

  [ITEM.FAVORITE]: 'Добавить в избранное',
  [ITEM.UNFAVORITE]: 'Удалить из избранного',
  [ITEM.COPY_LINK]: 'Скопировать ссылку в буфер обмена',
  [ITEM.LINK_COPIED]: 'Ссылка скопирована в буфер обмена',
};

export default RU;
