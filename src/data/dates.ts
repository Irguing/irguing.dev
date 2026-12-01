/** Month abbreviations as the CV writes them, in Spanish and English. */
const MONTHS: Record<string, number> = {
  ene: 0, jan: 0, feb: 1, mar: 2, abr: 3, apr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, aug: 7, sep: 8, oct: 9, nov: 10, dic: 11, dec: 11,
}
const ONGOING = /actualidad|present/i

/** One end of a range as a fractional year ("sep 2026" -> 2026.67). `end` moves it to the end of that month or year. */
function point(text: string, end: boolean): number {
  const value = text.trim().toLowerCase()
  const month = value.match(/^([a-z]{3}) (\d{4})$/)
  if (month && month[1] in MONTHS) return Number(month[2]) + (MONTHS[month[1]] + (end ? 1 : 0)) / 12
  if (/^\d{4}$/.test(value)) return Number(value) + (end ? 1 : 0)
  throw new Error(`Unreadable date: "${text}"`)
}

/** "jul 2023 - nov 2026", "2016" or "Sep 2026 - Present" as { start, end } in fractional years. */
export function jobSpan(dates: string, now: Date = new Date()): { start: number; end: number } {
  const [from, to = from] = dates.split(' - ')
  const start = point(from, false)
  const end = ONGOING.test(to) ? now.getFullYear() + (now.getMonth() + 1) / 12 : point(to, true)
  return { start, end }
}
