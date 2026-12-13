import { dayNames, type NewsItem, type Range } from './clinic'

export interface PragueNow {
  day: number
  minutes: number
  isoDate: string
}

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

const onDay = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu']

export const pragueNow = (date: Date = new Date()): PragueNow => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Prague',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      weekday: 'short',
    })
      .formatToParts(date)
      .map(p => [p.type, p.value]),
  )
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday)
  return {
    day,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
  }
}

export interface OfficeStatus {
  open: boolean
  text: string
}

// "v 13:00" but "ve 12:30", "ve 14:00"
export const at = (time: string) => {
  const hour = Number(time.split(':')[0])
  return `${[2, 3, 4, 12, 14, 20, 21, 22, 23].includes(hour) ? 've' : 'v'} ${time}`
}

export const officeStatus = (hours: Range[][], now: PragueNow): OfficeStatus => {
  const today = hours[now.day] ?? []
  for (const [a, b] of today) {
    if (now.minutes >= toMinutes(a) && now.minutes < toMinutes(b)) {
      return { open: true, text: `Nyní otevřeno, do ${b}` }
    }
    if (now.minutes < toMinutes(a)) {
      return { open: false, text: `Nyní zavřeno, otevíráme dnes ${at(a)}` }
    }
  }
  for (let step = 1; step <= 7; step++) {
    const day = (now.day + step) % 7
    const first = hours[day]?.[0]
    if (first) {
      const when = step === 1 ? 'zítra' : onDay[day]
      return { open: false, text: `Nyní zavřeno, otevíráme ${when} ${at(first[0])}` }
    }
  }
  return { open: false, text: 'Nyní zavřeno' }
}

export const activeNews = (items: NewsItem[], isoDate: string) =>
  items.filter(item => item.date <= isoDate && (!item.until || isoDate <= item.until))

export { dayNames }
