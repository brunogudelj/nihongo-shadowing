import { lazy, Suspense, useState } from 'react'
import BackupPanel from './BackupPanel'
import { FEATURES } from './features'
import StoryPlayer from './StoryPlayer'
import Stories from './Stories'
import TodayPlan from './TodayPlan'
import { activeStories, stories } from './stories'

// Riječi, moje riječi i konjugator nose velike popise, pa se učitavaju tek kad se otvore.
const Conjugator = lazy(() => import('./Conjugator'))
const Vocabulary = lazy(() => import('./Vocabulary'))
const MyWords = lazy(() => import('./MyWords'))
const Training = lazy(() => import('./Training'))
const WordDrill = lazy(() => import('./WordDrill'))
const Forms = lazy(() => import('./Forms'))
const Writing = lazy(() => import('./Writing'))
const LessonLists = lazy(() => import('./LessonLists'))
const SessionRun = lazy(() => import('./Training').then((m) => ({ default: m.SessionRun })))

type Screen = 'price' | 'lekcije-rijeci' | 'lekcije-gramatika' | 'rijeci' | 'moje' | 'ponavljanje' | 'konjugator' | 'oblici' | 'pisanje' | 'trening' | 'trening-kratki'

const CARDS: { screen: Exclude<Screen, 'trening' | 'trening-kratki'>; title: string; text: string }[] = [
  { screen: 'price', title: '🎧 Shadowing', text: activeStories.length ? `${activeStories.length} priče s lekcija: slušaj i ponavljaj` : 'Priče s lekcija i arhiva starih priča' },
  { screen: 'lekcije-rijeci', title: '📖 Riječi s lekcija', text: 'Riječi koje smo radili u chatu, s izgovorom' },
  { screen: 'lekcije-gramatika', title: '📐 Gramatika s lekcija', text: 'Gramatika koju smo prošli, i što je na redu' },
  { screen: 'rijeci', title: '📖 Riječi', text: 'Svih 1304 riječi N5 + N4, s izgovorom' },
  { screen: 'moje', title: '⭐ Moje riječi', text: 'Označene sa ☆ i one koje upišeš sam' },
  { screen: 'ponavljanje', title: '🔁 Ponavljanje riječi', text: 'Pokaži → Znao / Nisam, kao u konjugatoru' },
  { screen: 'konjugator', title: '🔄 Konjugator', text: 'Nasumični oblici glagola i pridjeva' },
  { screen: 'oblici', title: '📐 Oblici', text: 'Te-oblik i svi oblici glagola i pridjeva na jednom mjestu' },
  { screen: 'pisanje', title: '✍️ Pisanje', text: 'Plan pisanja kane na papiru, 21 dan po 30 min' },
]

function App() {
  const [storyId, setStoryId] = useState<string>()
  const [screen, setScreen] = useState<Screen | null>(null)
  const [sessionId, setSessionId] = useState<string>()
  const story = stories.find((s) => s.id === storyId)

  if (sessionId)
    return (
      <Suspense fallback={<p className="p-6 text-center text-stone-400">Učitavam…</p>}>
        <SessionRun id={sessionId} onBack={() => setSessionId(undefined)} />
      </Suspense>
    )
  if (story) return <StoryPlayer story={story} onBack={() => setStoryId(undefined)} />
  if (screen === 'price') return <Stories onOpen={setStoryId} onBack={() => setScreen(null)} />
  if (screen)
    return (
      <Suspense fallback={<p className="p-6 text-center text-stone-400">Učitavam…</p>}>
        {screen === 'konjugator' && <Conjugator onBack={() => setScreen(null)} />}
        {screen === 'oblici' && <Forms onBack={() => setScreen(null)} />}
        {screen === 'pisanje' && <Writing onBack={() => setScreen(null)} />}
        {screen === 'lekcije-rijeci' && <LessonLists kind="rijeci" onBack={() => setScreen(null)} />}
        {screen === 'lekcije-gramatika' && <LessonLists kind="gramatika" onBack={() => setScreen(null)} />}
        {screen === 'ponavljanje' && <WordDrill onBack={() => setScreen(null)} />}
        {screen === 'rijeci' && <Vocabulary onBack={() => setScreen(null)} />}
        {screen === 'moje' && <MyWords onBack={() => setScreen(null)} />}
        {(screen === 'trening' || screen === 'trening-kratki') && (
          <Training short={screen === 'trening-kratki'} onBack={() => setScreen(null)} />
        )}
      </Suspense>
    )

  return (
    <main className="min-h-dvh bg-stone-50 p-6 text-stone-900">
      <h1 className="mb-6 text-center text-sm text-stone-400">Nihongo Shadowing</h1>
      {FEATURES.sesija && <TodayPlan onOpen={setSessionId} />}
      <div className="flex flex-col gap-3">
        {CARDS.filter((c) => FEATURES[c.screen]).map((c) => (
          <button
            key={c.screen}
            onClick={() => setScreen(c.screen)}
            className="w-full rounded-2xl bg-stone-800 p-5 text-left text-white active:bg-stone-900"
          >
            <p className="text-xl font-semibold">{c.title}</p>
            <p className="mt-1 text-stone-300">{c.text}</p>
          </button>
        ))}
      </div>

      {/* Sigurnosna kopija napretka, na dnu (rijetko treba). */}
      <details className="mt-8 text-stone-600">
        <summary className="cursor-pointer text-sm">💾 Sigurnosna kopija napretka</summary>
        <BackupPanel />
      </details>
    </main>
  )
}

export default App
