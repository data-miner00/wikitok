import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const JA: Translations = {
  [COMMON.ERROR]: '問題が発生しました。ページを再読み込みしてください。',
  [COMMON.HOME]: 'ホーム',
  [COMMON.CHANGE_LANGUAGE]: '言語を変更',
  [COMMON.TOGGLE_MENU]: 'メニューの表示を切り替え',

  [SIDEBAR.LANGUAGE]: '言語',
  [SIDEBAR.FAVORITE]: 'お気に入り',
  [SIDEBAR.HISTORY]: '履歴',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: '言語メニューを閉じる',

  [HEADER.SEARCH]: '検索',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub リポジトリ',
  [HEADER.NO_ITEM_IN_LIST]: 'リストに項目がありません。',
  [HEADER.CLEAR_ALL_ITEMS]: 'すべての項目を削除',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'このリストからすべての項目を削除してもよろしいですか？',
  [HEADER.CLEAR_SEARCH]: '検索をクリア',
  [HEADER.CLOSE_DIALOG]: 'ダイアログを閉じる',
  [HEADER.REMOVE_FROM_LIST]: 'リストから削除',
  [HEADER.CLEAR_HISTORY]: '履歴を消去',
  [HEADER.CLEAR_FAVORITE]: 'お気に入りを消去',
  [HEADER.SETTINGS]: '設定',

  [ITEM.FAVORITE]: 'お気に入りに追加',
  [ITEM.UNFAVORITE]: 'お気に入りから削除',
  [ITEM.COPY_LINK]: 'リンクをクリップボードにコピー',
  [ITEM.LINK_COPIED]: 'リンクをクリップボードにコピーしました',
};

export default JA;
