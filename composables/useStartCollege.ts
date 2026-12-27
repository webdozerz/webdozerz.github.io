import type { StcBase, StcForm, StcSpecId } from '~/utils/startCollege'

// Выбор абитуриента один на весь сайт: на главной выбрал «после 11», на странице специальности он уже стоит
export const useStcPick = () =>
  useState<{ base: StcBase; form: StcForm; spec: StcSpecId }>('stc-pick', () => ({ base: '9', form: 'day', spec: 'izo' }))

export const useStcUi = () => ({
  menu: useState('stc-menu', () => false),
  call: useState('stc-call', () => false),
  eye: useState('stc-eye', () => false),
})

// Версия для слабовидящих
export const useStcView = () => useState('stc-view', () => ({ size: 0, scheme: 'std', img: true }))
