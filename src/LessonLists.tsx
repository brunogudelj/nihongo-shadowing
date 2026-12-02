// Popisi s lekcija u chatu: riječi i gramatika koje smo radili, s ocjenom i oznakom 📌 kad su na redu.
// Podaci dolaze iz lekcije/*.csv (ažurira ih Claude nakon lekcije), aplikacija ih samo prikazuje.
import { useMemo, useState } from 'react'
import { hrDate, isDue, lessonGrammar, lessonWords, nextReview, todayIso, type Rating } from './lessons'
import { speak } from './speech'

const RATING_STYLE: Record<Rating, string> = {
  Sjelo: 'bg-green-100 text-green-900',
  Klimavo: 'bg-amber-100 text-amber-900',
  'Nije sjelo': 'bg-red-100 text-red-900',
  Novo: 'bg-sky-100 text-sky-900',
}

function Badge({ rating }: { rating: Rating }) {
  return <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${RATING_STYLE[rating]}`}>{rating}</span>
}

function Due({ last, intervalDays, today }: { last: string; intervalDays: number; today: string }) {
  const p = { last, intervalDays }
  return isDue(p, today) ? (
    <span className="text-xs font-semibold text-red-800">📌 na redu</span>
  ) : (
    <span className="text-xs text-stone-400">ponavljanje {hrDate(nextReview(p))}</span>
  )
}

export default function LessonLists({ kind, onBack }: { kind: 'rijeci' | 'gramatika'; onBack: () => void }) {
  const today = todayIso()
  const [onlyDue, setOnlyDue] = useState(false)
  const [playing, setPlaying] = useState<string>()
  const words = useMemo(() => lessonWords().reverse(), []) // najnovije prve
  const grammar = useMemo(() => lessonGrammar(), [])
  const items = kind === 'rijeci' ? words : grammar
  const dueCount = items.filter((x) => isDue(x, today)).length

  async function play(reading: string) {
    setPlaying(reading)
    await speak(reading)
    setPlaying(undefined)
  }

  return (
    <main className="min-h-dvh bg-stone-50 p-6 text-stone-900">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <header className="sticky top-[env(safe-area-inset-top,0px)] z-10 -mx-6 -mt-6 flex flex-col gap-3 bg-stone-50 px-6 pt-6 pb-3">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="rounded-full px-3 py-2 text-stone-500 active:bg-stone-200">
              ← Natrag
            </button>
            <p className="text-sm text-stone-400">
              {kind === 'rijeci' ? `${words.length} riječi` : `${grammar.length} oblika`}
            </p>
          </div>
          <h1 className="text-xl font-semibold">{kind === 'rijeci' ? '📖 Riječi s lekcija' : '📐 Gramatika s lekcija'}</h1>
          <div className="flex gap-2">
            {[false, true].map((due) => (
              <button
                key={String(due)}
                onClick={() => setOnlyDue(due)}
                aria-pressed={onlyDue === due}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                  onlyDue === due ? 'bg-stone-800 text-white' : 'bg-stone-200 text-stone-500'
                }`}
              >
                {due ? `📌 Na redu (${dueCount})` : 'Sve'}
              </button>
            ))}
          </div>
          {kind === 'rijeci' && <p className="-mt-1 text-xs text-stone-400">Dodirni riječ da je čuješ.</p>}
        </header>

        {kind === 'rijeci' ? (
          <ul className="flex flex-col gap-2">
            {words
              .filter((w) => !onlyDue || isDue(w, today))
              .map((w) => (
                <li key={w.word + w.reading}>
                  <button
                    onClick={() => play(w.reading)}
                    className={`flex w-full items-baseline gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-sm active:bg-stone-100 ${
                      playing === w.reading ? 'ring-2 ring-red-700' : ''
                    }`}
                  >
                    <span lang="ja" className="text-2xl font-medium">
                      {w.word}
                    </span>
                    <span className="min-w-0 flex-1">
                      {w.reading !== w.word && (
                        <span lang="ja" className="text-stone-500">
                          {w.reading}
                        </span>
                      )}
                      <span className="block text-stone-700">{w.hr}</span>
                      {w.note && <span className="block text-sm text-stone-500">{w.note}</span>}
                      <Due last={w.last} intervalDays={w.intervalDays} today={today} />
                    </span>
                    <Badge rating={w.rating} />
                  </button>
                </li>
              ))}
          </ul>
        ) : (
          <ul className="flex flex-col gap-2">
            {grammar
              .filter((g) => !onlyDue || isDue(g, today))
              .map((g) => (
                <li key={g.id} className="flex flex-col gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-baseline gap-3">
                    <span lang="ja" className="flex-1 text-xl font-medium">
                      {g.pattern}
                    </span>
                    <span className="text-xs text-stone-400">{g.level}</span>
                    <Badge rating={g.rating} />
                  </div>
                  {g.note && <p className="text-stone-700">{g.note}</p>}
                  <p className="text-sm text-stone-400 italic">{g.meaningEn}</p>
                  <Due last={g.last} intervalDays={g.intervalDays} today={today} />
                </li>
              ))}
          </ul>
        )}
      </div>
    </main>
  )
}
