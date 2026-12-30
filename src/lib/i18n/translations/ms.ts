import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const MS: Translations = {
  [COMMON.ERROR]: 'Ada sesuatu yang tidak kena. Sila muat semula halaman.',
  [COMMON.HOME]: 'Laman utama',
  [COMMON.CHANGE_LANGUAGE]: 'Tukar bahasa',
  [COMMON.TOGGLE_MENU]: 'Tunjukkan atau sembunyikan menu',

  [SIDEBAR.LANGUAGE]: 'Bahasa',
  [SIDEBAR.FAVORITE]: 'Kegemaran',
  [SIDEBAR.HISTORY]: 'Sejarah',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Tutup menu bahasa',

  [HEADER.SEARCH]: 'Cari',
  [HEADER.GITHUB_REPOSITORY]: 'Repositori GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Senarai ini kosong.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Alih keluar semua item',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Adakah anda pasti mahu mengalih keluar semua item daripada senarai ini?',
  [HEADER.CLEAR_SEARCH]: 'Kosongkan carian',
  [HEADER.CLOSE_DIALOG]: 'Tutup dialog',
  [HEADER.REMOVE_FROM_LIST]: 'Alih keluar daripada senarai',
  [HEADER.CLEAR_HISTORY]: 'Kosongkan sejarah',
  [HEADER.CLEAR_FAVORITE]: 'Kosongkan kegemaran',
  [HEADER.SETTINGS]: 'Tetapan',

  [ITEM.FAVORITE]: 'Tambah pada kegemaran',
  [ITEM.UNFAVORITE]: 'Alih keluar daripada kegemaran',
  [ITEM.COPY_LINK]: 'Salin pautan ke papan keratan',
  [ITEM.LINK_COPIED]: 'Pautan disalin ke papan keratan',
};

export default MS;
