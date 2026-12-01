import { describe, expect, it } from 'vitest'
import { hrDate, isDue, lessonGrammar, lessonWords, nextReview, parseCsv, todayIso } from './lessons'

describe('parseCsv', () => {
  it('čita navodnike, zareze i "" unutar navodnika', () => {
    const rows = parseCsv('a,b\n"x, y","rekao je ""bok"""\n1,\n')
    expect(rows).toEqual([
      { a: 'x, y', b: 'rekao je "bok"' },
      { a: '1', b: '' },
    ])
  })
  it('podnosi \\r\\n i zadnji red bez novog retka', () => {
    expect(parseCsv('a,b\r\n1,2')).toEqual([{ a: '1', b: '2' }])
  })
})

describe('ponavljanje', () => {
  it('sljedeće = zadnji put + interval', () => {
    expect(nextReview({ last: '2026-11-30', intervalDays: 3 })).toBe('2026-12-03')
  })
  it('na redu je na dan ponavljanja i poslije', () => {
    const p = { last: '2026-12-01', intervalDays: 1 }
    expect(isDue(p, '2026-12-01')).toBe(false)
    expect(isDue(p, '2026-12-02')).toBe(true)
    expect(isDue(p, '2026-12-05')).toBe(true)
  })
})

describe('tablice s lekcija', () => {
  it('riječi imaju ocjenu i značenje', () => {
    const words = lessonWords()
    expect(words.length).toBeGreaterThan(0)
    for (const w of words) {
      expect(w.word && w.reading && w.hr && w.rating).toBeTruthy()
      expect(Number.isFinite(w.intervalDays)).toBe(true)
    }
  })
  it('gramatika: samo prođeni oblici', () => {
    const grammar = lessonGrammar()
    expect(grammar.length).toBeGreaterThan(0)
    expect(grammar.every((g) => g.rating)).toBe(true)
    expect(grammar.some((g) => g.id === 'te')).toBe(true)
  })
})

it('datumi', () => {
  expect(hrDate('2026-12-01')).toBe('1. 12.')
  expect(todayIso(new Date(2026, 11, 2, 0, 30))).toBe('2026-12-02')
})
