// Prekidači: što se vidi na početnom zaslonu aplikacije.
// true = vidi se, false = skriveno. Kod skrivenih dijelova ostaje u repou, ništa se ne briše.
// Da nešto vratiš: promijeni false u true, pa commit, push i merge.
export const FEATURES = {
  sesija: false, // gornji dio: "Započni sesiju" (vodič), brojač sesija i dnevni cilj
  price: true, // 📚 Priče (shadowing)
  rijeci: true, // 📖 Riječi
  moje: true, // ⭐ Moje riječi
  ponavljanje: true, // 🔁 Ponavljanje riječi
  konjugator: true, // 🔄 Konjugator
  oblici: true, // 📐 Oblici
  pisanje: true, // ✍️ Pisanje
} as const
