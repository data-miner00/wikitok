import { COMMON, HEADER, ITEM, SIDEBAR } from './keys';

import type { Translations } from '../translations.svelte';

export const PT: Translations = {
  [COMMON.ERROR]: 'Algo deu errado. Atualize a página.',
  [COMMON.HOME]: 'Início',
  [COMMON.CHANGE_LANGUAGE]: 'Mudar idioma',
  [COMMON.TOGGLE_MENU]: 'Mostrar ou ocultar o menu',

  [SIDEBAR.LANGUAGE]: 'Idioma',
  [SIDEBAR.FAVORITE]: 'Favoritos',
  [SIDEBAR.HISTORY]: 'Histórico',
  [SIDEBAR.CLOSE_LANGUAGE_MENU]: 'Fechar o menu de idiomas',

  [HEADER.SEARCH]: 'Pesquisar',
  [HEADER.GITHUB_REPOSITORY]: 'Repositório do GitHub',
  [HEADER.NO_ITEM_IN_LIST]: 'Não há itens na lista.',
  [HEADER.CLEAR_ALL_ITEMS]: 'Limpar todos os itens',
  [HEADER.CLEAR_ALL_CONFIRM]:
    'Tem certeza de que deseja remover todos os itens desta lista?',
  [HEADER.CLEAR_SEARCH]: 'Limpar pesquisa',
  [HEADER.CLOSE_DIALOG]: 'Fechar diálogo',
  [HEADER.REMOVE_FROM_LIST]: 'Remover da lista',
  [HEADER.CLEAR_HISTORY]: 'Limpar histórico',
  [HEADER.CLEAR_FAVORITE]: 'Limpar favoritos',
  [HEADER.SETTINGS]: 'Configurações',

  [ITEM.FAVORITE]: 'Adicionar aos favoritos',
  [ITEM.UNFAVORITE]: 'Remover dos favoritos',
  [ITEM.COPY_LINK]: 'Copiar link para a área de transferência',
  [ITEM.LINK_COPIED]: 'Link copiado para a área de transferência',
};

export default PT;
