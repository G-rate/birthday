export type BirthdayState = 'unset' | 'upcoming' | 'today' | 'passed'

export function parseBirthday(iso: string): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  if (Number.isNaN(date.getTime())) return null
  return date
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function birthdayState(iso: string, now = new Date()): BirthdayState {
  const date = parseBirthday(iso)
  if (!date) return 'unset'
  const today = startOfDay(now)
  const target = startOfDay(date)
  const diff = target.getTime() - today.getTime()
  if (diff === 0) return 'today'
  if (diff > 0) return 'upcoming'
  return 'passed'
}

export function countdownParts(iso: string, now = new Date()) {
  const date = parseBirthday(iso)
  if (!date) return null
  const target = startOfDay(date).getTime()
  const remaining = target - now.getTime()
  if (remaining <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  const seconds = Math.floor(remaining / 1000)
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  }
}
