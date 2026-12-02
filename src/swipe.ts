// Povlačenje prstom po rečenici: udesno = sljedeća, ulijevo = prethodna (kako je korisnik tražio).
// Da se smjer obrne, promijeni RIGHT_IS_NEXT u false.
export const RIGHT_IS_NEXT = true

// Koliko piksela prst mora prijeći vodoravno da se računa kao povlačenje.
const MIN_DISTANCE = 60

// Iz početne i završne točke dodira: +1 (sljedeća), -1 (prethodna) ili 0 (nije povlačenje, npr. dodir ili skrolanje).
export function swipeStep(dx: number, dy: number): -1 | 0 | 1 {
  if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < 1.5 * Math.abs(dy)) return 0
  const right = dx > 0
  return right === RIGHT_IS_NEXT ? 1 : -1
}
