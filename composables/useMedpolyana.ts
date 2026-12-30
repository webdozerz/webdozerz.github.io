// Окно заявки концепта medpolyana: открыть с готовым текстом из любого места
export const useMpForm = () => {
  const open = useState('mp-form', () => false)
  const text = useState('mp-form-text', () => '')
  const ask = (t = '') => {
    text.value = t
    open.value = true
  }
  return { open, text, ask }
}
