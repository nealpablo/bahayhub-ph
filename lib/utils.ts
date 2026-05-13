export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
  }).format(price)
}

export const formatArea = (area: number): string => {
  return `${area.toLocaleString()} sqm`
}

export const truncate = (text: string, length: number): string => {
  return text.length > length ? text.substring(0, length) + '...' : text
}

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export const getPropertyTypeIcon = (type: string): string => {
  const icons: { [key: string]: string } = {
    Condo: '🏢',
    House: '🏠',
    Villa: '🏖️',
    Commercial: '🏪',
    Farm: '🌾',
    Lot: '📍',
  }
  return icons[type] || '🏘️'
}
