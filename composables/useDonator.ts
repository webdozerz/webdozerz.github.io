// Состояние интерфейса концепта donator: меню на телефоне, поиск, фильтры проектов, просмотр фото
export const useDnUi = () => ({
  menu: useState('dn-menu', () => false),
  search: useState('dn-search', () => false),
  filters: useState('dn-filters', () => false),
  gallery: useState<{ pics: string[]; i: number; cap: string }>('dn-gallery', () => ({ pics: [], i: 0, cap: '' })),
})
