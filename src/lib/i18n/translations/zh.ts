import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const ZH: Translations = {
  [COMMON.ERROR]: '出错了，请刷新页面。',
  [COMMON.HOME]: '首页',
  [COMMON.CHANGE_LANGUAGE]: '切换语言',
  [COMMON.TOGGLE_MENU]: '显示或隐藏菜单',

  [SIDEBAR.LANGUAGE]: '语言',
  [SIDEBAR.FAVORITE]: '收藏夹',
  [SIDEBAR.HISTORY]: '历史记录',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: '关闭语言菜单',

  [HEADER.SEARCH]: '搜索',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub 仓库',
  [HEADER.NO_ITEM_IN_LIST]: '列表为空。',
  [HEADER.CLEAR_ALL_ITEMS]: '清空列表',
  [HEADER.CLEAR_ALL_CONFIRM]: '确定要移除此列表中的所有条目吗？',
  [HEADER.CLEAR_SEARCH]: '清除搜索内容',
  [HEADER.CLOSE_DIALOG]: '关闭对话框',
  [HEADER.REMOVE_FROM_LIST]: '从列表中移除',
  [HEADER.CLEAR_HISTORY]: '清除历史记录',
  [HEADER.CLEAR_FAVORITE]: '清空收藏夹',
  [HEADER.SETTINGS]: '设置',

  [ITEM.FAVORITE]: '收藏',
  [ITEM.UNFAVORITE]: '取消收藏',
  [ITEM.COPY_LINK]: '复制链接到剪贴板',
  [ITEM.LINK_COPIED]: '链接已复制到剪贴板',
};

export default ZH;
