// Язык страницы: /en и /resume/en — английский, остальное — русский. Определяется по адресу, поэтому одинаков на сервере и в браузере.
export function useLocale() {
  const route = useRoute()
  const en = computed(() => /^\/(en|resume\/en)(\/|$)/.test(route.path))

  // t('Опыт', 'Experience') — строка на текущем языке.
  function t<T>(ru: T, enText: T): T {
    return en.value ? enText : ru
  }

  // Адрес главной на текущем языке: home('#contact') → '/en#contact'.
  const home = computed(() => (en.value ? '/en' : '/'))

  return { en, t, home }
}
