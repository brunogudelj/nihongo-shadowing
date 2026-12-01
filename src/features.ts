// Prekidači: što se vidi na početnom zaslonu aplikacije.
// true = vidi se, false = skriveno. Kod skrivenih dijelova ostaje u repou, ništa se ne briše.
// Da nešto vratiš: promijeni false u true, pa commit, push i merge.
export const FEATURES = {
  price: true, // 🎧 Shadowing (priče)
  'lekcije-rijeci': true, // 📖 Riječi s lekcija (lekcije/rijeci.csv)
  'lekcije-gramatika': true, // 📐 Gramatika s lekcija (lekcije/gramatika.csv)
  sesija: false, // gornji dio: "Započni sesiju" (vodič), brojač sesija i dnevni cilj
  rijeci: false, // 📖 Riječi: svih 1304 riječi N5 + N4
  moje: false, // ⭐ Moje riječi
  ponavljanje: false, // 🔁 Ponavljanje riječi
  konjugator: false, // 🔄 Konjugator
  oblici: false, // 📐 Oblici
  pisanje: false, // ✍️ Pisanje
} as const
