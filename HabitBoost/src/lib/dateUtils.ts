import {
  format, subDays, startOfWeek, endOfWeek, startOfMonth,
  eachDayOfInterval, isToday, differenceInDays, parseISO,
  addDays, isMonday, previousMonday,
} from 'date-fns'

export function formatDate(date: Date | string, pattern = 'yyyy-MM-dd'): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, pattern)
}

export function todayStr(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, i) => format(subDays(new Date(), 6 - i), 'yyyy-MM-dd'))
}

export function getLast30Days(): string[] {
  return Array.from({ length: 30 }, (_, i) => format(subDays(new Date(), 29 - i), 'yyyy-MM-dd'))
}

export function getLast90Days(): string[] {
  return Array.from({ length: 90 }, (_, i) => format(subDays(new Date(), 89 - i), 'yyyy-MM-dd'))
}

export function getAllTimeDays(earliestDate: string): string[] {
  const start = parseISO(earliestDate)
  const end = new Date()
  const days = differenceInDays(end, start) + 1
  return Array.from({ length: days }, (_, i) => format(addDays(start, i), 'yyyy-MM-dd'))
}

export function getWeekDays(): { date: Date; label: string; dateStr: string; isToday: boolean }[] {
  const now = new Date()
  const start = startOfWeek(now, { weekStartsOn: 1 })
  const end = endOfWeek(now, { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end }).map(d => ({
    date: d,
    label: format(d, 'EEE'),
    dateStr: format(d, 'yyyy-MM-dd'),
    isToday: isToday(d),
  }))
}

export function getCurrentWeekRange(): { start: string; end: string } {
  const now = new Date()
  const start = startOfWeek(now, { weekStartsOn: 1 })
  const end = endOfWeek(now, { weekStartsOn: 1 })
  return { start: format(start, 'yyyy-MM-dd'), end: format(end, 'yyyy-MM-dd') }
}

export function getLastMondayStr(): string {
  const now = new Date()
  const monday = isMonday(now) ? now : previousMonday(now)
  return format(monday, 'yyyy-MM-dd')
}

export function getMonthDaysInRange(): string[] {
  const now = new Date()
  const start = startOfMonth(now)
  return eachDayOfInterval({ start, end: now }).map(d => format(d, 'yyyy-MM-dd'))
}

export function getDaysSinceDate(dateStr: string): number {
  return differenceInDays(new Date(), parseISO(dateStr))
}

export function getDayOfWeekName(dayIndex: number): string {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return names[dayIndex] ?? ''
}

export function addDaysToDateStr(dateStr: string, days: number): string {
  return format(addDays(parseISO(dateStr), days), 'yyyy-MM-dd')
}

export { format, subDays, isToday, parseISO, addDays, differenceInDays }
