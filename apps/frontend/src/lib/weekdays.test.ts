import { describe, expect, it } from 'vitest'
import { getWeekdayLabel } from './weekdays'

describe('getWeekdayLabel', () => {
  it('translates every short weekday name', () => {
    expect(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => getWeekdayLabel(d))).toEqual([
      'B.e',
      'Ç.a',
      'Çər',
      'C.a',
      'Cüm',
      'Şən',
      'Baz',
    ])
    expect(getWeekdayLabel('Mon', 'en')).toBe('Mon')
    expect(getWeekdayLabel('Mon', 'ru')).toBe('Пн')
  })

  it('returns unknown values unchanged', () => {
    expect(getWeekdayLabel('???')).toBe('???')
  })
})