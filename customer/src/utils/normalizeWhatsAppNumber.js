export default function normalizeWhatsAppNumber(value = '') {
  const digits = value.replace(/\D/g, '')
  if (digits.startsWith('00')) return digits.slice(2)
  if (digits.startsWith('0')) return `255${digits.slice(1)}`
  return digits
}
