// Riječi i gramatika s lekcija u chatu (lekcije/rijeci.csv, lekcije/gramatika.csv).
// Tablice ažurira Claude nakon svake lekcije; aplikacija ih samo prikazuje. Čiste funkcije, testirane u lessons.test.ts.
import grammarCsv from '../lekcije/gramatika.csv?raw'
import wordsCsv from '../lekcije/rijeci.csv?raw'

// CSV u retke (prvi red su nazivi stupaca). Podržava navodnike, zareze i "" unutar navodnika.
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      row.push(cell)
      cell = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else cell += ch
  }
  if (cell || row.length) {
    row.push(cell)
    rows.push(row)
  }
  const [head, ...rest] = rows
  return rest.filter((r) => r.some((c) => c)).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])))
}

export type Rating = 'Sjelo' | 'Klimavo' | 'Nije sjelo' | 'Novo'

type Progress = { rating: Rating; first: string; last: string; intervalDays: number; note: string }

export type LessonWord = Progress & { word: string; reading: string; hr: string; level: string }
export type LessonGrammar = Progress & { id: string; pattern: string; level: string; meaningEn: string }

const DAY = 86_400_000

// Sljedeće ponavljanje = zadnji put + interval (datum u obliku YYYY-MM-DD).
export function nextReview(p: Pick<Progress, 'last' | 'intervalDays'>): string {
  return new Date(Date.parse(p.last) + p.intervalDays * DAY).toISOString().slice(0, 10)
}

// Je li na redu za ponavljanje na zadani dan (YYYY-MM-DD).
export const isDue = (p: Pick<Progress, 'last' | 'intervalDays'>, today: string) => nextReview(p) <= today

function progress(r: Record<string, string>): Progress {
  return {
    rating: r.ocjena as Rating,
    first: r.prvi_put,
    last: r.zadnji_put,
    intervalDays: Number(r.interval_dana),
    note: r.biljeska.replace(/^☆;?\s*/, ''), // ☆ je bila oznaka za aplikaciju, ovdje ne treba
  }
}

export function lessonWords(csv: string = wordsCsv): LessonWord[] {
  return parseCsv(csv)
    .filter((r) => r.ocjena)
    .map((r) => ({ word: r.rijec, reading: r.citanje, hr: r.znacenje, level: r.razina, ...progress(r) }))
}

// Samo prođena gramatika (ima ocjenu), redom s popisa: N5, N4, N3.
export function lessonGrammar(csv: string = grammarCsv): LessonGrammar[] {
  return parseCsv(csv)
    .filter((r) => r.ocjena)
    .map((r) => ({ id: r.id, pattern: r.oblik, level: r.razina, meaningEn: r.znacenje_en, ...progress(r) }))
}

// Današnji datum po lokalnom vremenu (YYYY-MM-DD).
export function todayIso(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`
}

// 2026-12-01 → "1. 12."
export const hrDate = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number)
  return `${d}. ${m}.`
}
