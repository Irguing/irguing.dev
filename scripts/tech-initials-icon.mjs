// Fallback for an official logo the brand does not allow (or does not publish as SVG):
// a rounded square in the brand colour with the initials, in white or ink, whichever reads better.
// Usage: node scripts/tech-initials-icon.mjs <file-name> <initials> <hex>
//   e.g. node scripts/tech-initials-icon.mjs microsoft365 M365 0078D4
import { writeFileSync } from 'node:fs'

const [file, initials, hex] = process.argv.slice(2)
if (!file || !initials || !/^[0-9a-fA-F]{6}$/.test(hex ?? '')) {
  console.error('Usage: node scripts/tech-initials-icon.mjs <file-name> <initials> <hex>')
  process.exit(1)
}
const channel = (i) => {
  const c = parseInt(hex.slice(i, i + 2), 16) / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4)
const text = luminance > 0.4 ? '#16213A' : '#FFFFFF'
const size = initials.length >= 4 ? 7.5 : initials.length === 3 ? 9 : 11
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#${hex}"/><text x="12" y="12" dy=".35em" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${size}" fill="${text}">${initials}</text></svg>\n`
writeFileSync(`public/tech/${file}.svg`, svg)
console.log(`wrote public/tech/${file}.svg`)
