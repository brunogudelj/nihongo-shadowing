// Nađi gotovu snimku (Azure, glas Nanami) za riječ ili oblik iz public/izgovor/.
// Pokretanje: node lekcije/zvuk.mjs かえる かえって はやい
// Piši čitanje u kani (kao u data/rijeci.json i konjugatoru). Ispiše putanju ili "nema snimke".
// Ime datoteke računa se isto kao speechId() u src/speech.ts.
import { existsSync } from 'node:fs'

function speechId(text) {
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)
}

const dir = new URL('../public/izgovor/', import.meta.url).pathname
for (const t of process.argv.slice(2)) {
  const p = `${dir}${speechId(t)}.mp3`
  console.log(`${t}\t${existsSync(p) ? p : 'nema snimke'}`)
}
