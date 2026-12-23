import { describe, expect, it } from 'vitest'
import { news, officeBySlug } from '../lib/clinic'
import { activeNews, officeStatus, pragueNow, showClosure } from '../lib/status'

const zarubova = officeBySlug('zarubova').hours
const cumpelikova = officeBySlug('cumpelikova').hours
const at = (day: number, hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return { day, minutes: h * 60 + m, isoDate: '2026-12-14' }
}

describe('pragueNow', () => {
  it('reads Prague wall time, not UTC', () => {
    // 2026-12-14 is a Monday; 07:30 UTC is 08:30 in Prague in winter
    expect(pragueNow(new Date('2026-12-14T07:30:00Z'))).toEqual({ day: 1, minutes: 8 * 60 + 30, isoDate: '2026-12-14' })
  })

  it('handles summer time', () => {
    expect(pragueNow(new Date('2026-07-01T22:30:00Z'))).toEqual({ day: 4, minutes: 30, isoDate: '2026-07-02' })
  })
})

describe('officeStatus', () => {
  it('is open inside a range', () => {
    expect(officeStatus(cumpelikova, at(2, '9:15'))).toEqual({ open: true, text: 'Nyní otevřeno, do 12:30' })
  })

  it('names the afternoon start during the lunch break', () => {
    expect(officeStatus(cumpelikova, at(2, '12:45'))).toEqual({ open: false, text: 'Nyní zavřeno, otevíráme dnes v 13:00' })
  })

  it('closes at the closing minute', () => {
    expect(officeStatus(zarubova, at(5, '13:00')).open).toBe(false)
  })

  it('skips the weekend to Monday', () => {
    expect(officeStatus(zarubova, at(5, '14:00')).text).toBe('Nyní zavřeno, otevíráme v pondělí v 13:00')
    expect(officeStatus(cumpelikova, at(6, '10:00')).text).toBe('Nyní zavřeno, otevíráme v pondělí v 8:00')
  })

  it('says tomorrow for the next day', () => {
    expect(officeStatus(cumpelikova, at(0, '10:00')).text).toBe('Nyní zavřeno, otevíráme zítra v 8:00')
    expect(officeStatus(zarubova, at(3, '20:00')).text).toBe('Nyní zavřeno, otevíráme zítra v 8:00')
  })
})

describe('holiday closure', () => {
  const on = (isoDate: string, day: number, minutes: number) => ({ isoDate, day, minutes })

  it('is closed on working hours during the closure', () => {
    expect(officeStatus(cumpelikova, on('2026-12-23', 3, 600))).toEqual({ open: false, text: 'Nyní zavřeno, otevíráme v pondělí 4.\u00a01. v\u00a08:00' })
    expect(officeStatus(zarubova, on('2027-01-03', 0, 1439)).text).toBe('Nyní zavřeno, otevíráme v pondělí 4.\u00a01. v\u00a013:00')
  })

  it('is back to normal the day after', () => {
    expect(officeStatus(cumpelikova, on('2027-01-04', 1, 600)).open).toBe(true)
    expect(officeStatus(cumpelikova, on('2026-12-22', 2, 600)).open).toBe(true)
    expect(showClosure('2027-01-03')).toBe(true)
    expect(showClosure('2027-01-04')).toBe(false)
  })
})

describe('office hours', () => {
  it('keeps the Thursday hours from the January 2026 update for Zárubova', () => {
    expect(zarubova[4]).toEqual([['8:00', '12:30'], ['13:00', '18:00']])
  })
})

describe('time preposition', () => {
  it('uses ve where Czech needs it', () => {
    const afternoon: typeof zarubova = [[], [], [['14:00', '18:00']], [], [], [], []]
    expect(officeStatus(afternoon, at(2, '9:00')).text).toBe('Nyní zavřeno, otevíráme dnes ve 14:00')
    expect(officeStatus(afternoon, at(1, '9:00')).text).toBe('Nyní zavřeno, otevíráme zítra ve 14:00')
    expect(officeStatus(cumpelikova, at(2, '12:45')).text).toBe('Nyní zavřeno, otevíráme dnes v 13:00')
  })
})

describe('activeNews', () => {
  it('hides the holiday notice after its last day', () => {
    const titles = (iso: string) => activeNews(news, iso).map(n => n.title)
    expect(titles('2027-01-03')).toContain('Dovolená v ordinacích')
    expect(titles('2027-01-04')).not.toContain('Dovolená v ordinacích')
    expect(titles('2026-12-13')).toEqual(['Přijímáme nové pacienty'])
  })

  it('does not show an item before its date', () => {
    expect(activeNews(news, '2025-11-01')).toEqual([])
  })
})
