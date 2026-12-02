// Popis svih priča, s napretkom (koliko je rečenica gotovo).
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type SentenceState } from './db'
import { activeStories, archivedStories as archived, type Story } from './stories'

function StoryCard({ s, done, onOpen }: { s: Story; done: SentenceState[] | undefined; onOpen: (id: string) => void }) {
  const n = done?.filter((r) => r.storyId === s.id).length ?? 0
  return (
    <li>
      <button onClick={() => onOpen(s.id)} className="w-full rounded-2xl bg-white p-5 text-left shadow-sm active:bg-stone-100">
        <p className="flex items-center gap-2">
          <span lang="ja" className="text-2xl font-medium">
            {s.title_ja}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              s.level === 'fat' ? 'bg-amber-200 text-amber-900' : 'bg-stone-100 text-stone-500'
            }`}
          >
            {s.level ?? 'light'}
          </span>
        </p>
        <p className="mt-1 text-stone-500">
          {s.title_hr} · {s.sentences.length} rečenica{n > 0 ? ` · ${n} / ${s.sentences.length} gotovo` : ''}
        </p>
      </button>
    </li>
  )
}

export default function Stories({ onOpen, onBack }: { onOpen: (id: string) => void; onBack: () => void }) {
  const done = useLiveQuery(() => db.sentences.filter((r) => r.status === 'gotova').toArray(), [])

  return (
    <main className="min-h-dvh bg-stone-50 p-6 text-stone-900">
      <header className="mb-4 flex items-center justify-between">
        <button onClick={onBack} className="rounded-full px-3 py-2 text-stone-500 active:bg-stone-200">
          ← Natrag
        </button>
        <p className="text-sm text-stone-400">{activeStories.length} priče</p>
      </header>
      <h1 className="mb-4 text-2xl font-semibold">🎧 Shadowing</h1>
      {activeStories.length ? (
        <ul className="flex flex-col gap-3">
          {activeStories.map((s) => (
            <StoryCard key={s.id} s={s} done={done} onOpen={onOpen} />
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl bg-white p-5 text-stone-500 shadow-sm">Priče s lekcija stižu uskoro.</p>
      )}
      {archived.length > 0 && (
        <details className="mt-8">
          <summary className="cursor-pointer rounded-full px-3 py-2 text-stone-500 active:bg-stone-200">
            🗄️ Arhivirano ({archived.length})
          </summary>
          <ul className="mt-3 flex flex-col gap-3">
            {archived.map((s) => (
              <StoryCard key={s.id} s={s} done={done} onOpen={onOpen} />
            ))}
          </ul>
        </details>
      )}
    </main>
  )
}
