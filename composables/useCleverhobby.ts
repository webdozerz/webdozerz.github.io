// Состояние интерфейса концепта cleverhobby: меню на телефоне, поиск, фильтры каталога, окно с фото
export const useChUi = () => ({
  menu: useState('ch-menu', () => false),
  search: useState('ch-search', () => false),
  filters: useState('ch-filters', () => false),
  zoom: useState<string>('ch-zoom', () => ''),
})
