import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const KO: Translations = {
  [COMMON.ERROR]: '문제가 발생했습니다. 페이지를 새로고침해 주세요.',
  [COMMON.HOME]: '홈',
  [COMMON.CHANGE_LANGUAGE]: '언어 변경',
  [COMMON.TOGGLE_MENU]: '메뉴 표시 또는 숨기기',

  [SIDEBAR.LANGUAGE]: '언어',
  [SIDEBAR.FAVORITE]: '즐겨찾기',
  [SIDEBAR.HISTORY]: '기록',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: '언어 메뉴 닫기',

  [HEADER.SEARCH]: '검색',
  [HEADER.GITHUB_REPOSITORY]: 'GitHub 저장소',
  [HEADER.NO_ITEM_IN_LIST]: '목록이 비어 있습니다.',
  [HEADER.CLEAR_ALL_ITEMS]: '모든 항목 삭제',
  [HEADER.CLEAR_ALL_CONFIRM]: '이 목록에서 모든 항목을 삭제하시겠습니까?',
  [HEADER.CLEAR_SEARCH]: '검색어 지우기',
  [HEADER.CLOSE_DIALOG]: '대화 상자 닫기',
  [HEADER.REMOVE_FROM_LIST]: '목록에서 삭제',
  [HEADER.CLEAR_HISTORY]: '기록 지우기',
  [HEADER.CLEAR_FAVORITE]: '즐겨찾기 지우기',
  [HEADER.SETTINGS]: '설정',

  [ITEM.FAVORITE]: '즐겨찾기에 추가',
  [ITEM.UNFAVORITE]: '즐겨찾기에서 삭제',
  [ITEM.COPY_LINK]: '링크를 클립보드에 복사',
  [ITEM.LINK_COPIED]: '링크가 클립보드에 복사되었습니다',
};

export default KO;
