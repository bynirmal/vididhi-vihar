// WhatsApp and call links. Works with a 10 digit Indian number.
export function waLink(number: string, text: string): string {
  const digits = number.replace(/\D/g, '')
  const withCountry = digits.length === 10 ? `91${digits}` : digits
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(text)}`
}

export function telLink(number: string): string {
  return `tel:+91${number.replace(/\D/g, '').slice(-10)}`
}

export function mapsEmbed(address: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
}
