# Lekcije japanskog s Claudeom (u chatu)

Ovdje je sve o lekcijama koje se rade u razgovoru s Claudeom: bilješke, napredak i plan.
**Repo je glavno mjesto.** Claude na početku lekcije čita ove datoteke, a na kraju ih ažurira i napravi commit.

| Datoteka | Što je u njoj |
|---|---|
| [`biljeske.md`](biljeske.md) | Kako radimo, što smo prošli, česte greške, plan za sljedeću lekciju |
| [`gramatika.csv`](gramatika.csv) | Svih 280 oblika iz `data/grammar-n3.json` s ocjenom i datumima ponavljanja |
| [`rijeci.csv`](rijeci.csv) | Riječi s lekcija (značenje iz `data/rijeci.json`) s ocjenom i datumima |
| `osvjezi.py` | Skripta koja iz tablica složi pregled ispod |

Na GitHubu se `.csv` datoteke prikazuju kao tablice.

## Kako radi ponavljanje

- Ocjene: **Sjelo**, **Klimavo**, **Nije sjelo** (kod riječi još i **Novo**: uvedena, još neponovljena). Prazna ocjena znači da točka još nije prođena.
- Sljedeće ponavljanje = zadnji put + interval:
  - Nije sjelo → za 1 dan
  - Klimavo → za 3 dana
  - Novo → za 3 dana
  - Sjelo → dvostruko dulje nego prošli put (najmanje 7 dana)
- Na lekciji prvo ponovimo 2–3 točke i nekoliko riječi koje su 📌 na redu, pa ide nova točka po redu s popisa (prvo N5, pa N4, pa N3).
- Kad korisnik napiše "kraj", Claude upiše ocjene, datume i nove riječi, osvježi pregled i napravi commit.

## Pregled

<!-- PREGLED: početak (ovaj dio piše osvjezi.py) -->
_Stanje na dan 2. 12. 2026._

### Gramatika (popis `data/grammar-n3.json`)

| Razina | Prođeno | Ukupno |
|---|---|---|
| N5 | 18 | 81 |
| N4 | 5 | 98 |
| N3 | 3 | 101 |

**📌 Gramatika na redu (15):**

- 〜ない (N5, klimavo, zadnji put 2. 11.): lijepi na rječnički oblik (見るない)
- 〜後で (N5, klimavo, zadnji put 2. 11.)
- 〜ことにする (N4, klimavo, zadnji put 2. 11.)
- 〜ことになる (N4, klimavo, zadnji put 2. 11.)
- 〜ことができる (N4, klimavo, zadnji put 2. 11.): kalup je glavni glagol
- 〜の / 〜こと（nominalizer） (N4, klimavo, zadnji put 2. 11.): こと / もの / の; otad nije ponavljano
- 〜ことにしている (N3, klimavo, zadnji put 2. 11.): zaboravlja に
- 〜ことになっている (N3, klimavo, zadnji put 2. 11.)
- 〜たい (N5, klimavo, zadnji put 5. 11.): 3.–7. 11.; たい / たくない
- 〜たことがある (N5, klimavo, zadnji put 5. 11.): 3.–7. 11.; たことがない
- 〜が上手 / 〜が下手 (N5, klimavo, zadnji put 5. 11.): 3.–7. 11.; 生きることが下手
- 〜える / 〜られる（potential） (N4, klimavo, zadnji put 5. 11.): 3.–7. 11.; 信じられない, ら抜き
- 〜ことはない (N3, klimavo, zadnji put 5. 11.): 3.–7. 11.
- 〜で（place of action） (N5, nije sjelo, zadnji put 1. 12.): ザグレブに乗りました → で; で = pozornica radnje
- 〜でした (N5, nije sjelo, zadnji put 1. 12.): 便利いでした → 便利でした (な-pridjev)

**Sljedeće novo s popisa:** 〜てから (N5), 〜ている (N5), 〜の中で〜が一番 (N5), もう〜た (N5), まだ〜ていない (N5)

### Riječi (48 s lekcija)

**📌 Na redu (8):** 料理 (りょうり), 好き (すき), 飲み物 (のみもの), もう (もう), 寝る (ねる), 図書館 (としょかん), 来る (くる), 便利 (べんり)

<!-- PREGLED: kraj -->
