import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const ID: Translations = {
  [COMMON.ERROR]: 'Terjadi kesalahan. Silakan muat ulang halaman.',
  [COMMON.HOME]: 'Beranda',
  [COMMON.CHANGE_LANGUAGE]: 'Ubah bahasa',
  [COMMON.TOGGLE_MENU]: 'Tampilkan atau sembunyikan menu',

  [SIDEBAR.LANGUAGE]: 'Bahasa',
  [SIDEBAR.FAVORITE]: 'Favorit',
  [SIDEBAR.HISTORY]: 'Riwayat',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Tutup menu bahasa',

  [HEADER.SEARCH]: 'Cari',
  [HEADER.GITHUB_REPOSITORY]: 'Repositori GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Daftar ini kosong.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Hapus semua item',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Yakin ingin menghapus semua item dari daftar ini?',
  [HEADER.CLEAR_SEARCH]: 'Hapus pencarian',
  [HEADER.CLOSE_DIALOG]: 'Tutup dialog',
  [HEADER.REMOVE_FROM_LIST]: 'Hapus dari daftar',
  [HEADER.CLEAR_HISTORY]: 'Hapus riwayat',
  [HEADER.CLEAR_FAVORITE]: 'Hapus favorit',
  [HEADER.SETTINGS]: 'Pengaturan',

  [ITEM.FAVORITE]: 'Tambahkan ke favorit',
  [ITEM.UNFAVORITE]: 'Hapus dari favorit',
  [ITEM.COPY_LINK]: 'Salin tautan ke papan klip',
  [ITEM.LINK_COPIED]: 'Tautan disalin ke papan klip',
};

export default ID;
