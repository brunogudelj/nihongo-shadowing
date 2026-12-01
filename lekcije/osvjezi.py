"""Osvježi pregled napretka u lekcije/README.md iz gramatika.csv i rijeci.csv.

Pokreće ga Claude nakon svake lekcije:  python3 lekcije/osvjezi.py [YYYY-MM-DD]
Datum je "danas" (zadano: današnji datum). Ništa se ne instalira, samo standardni Python.

Pravila ponavljanja (pojednostavljeni FSRS):
  Nije sjelo -> za 1 dan, Klimavo -> za 3 dana, Novo -> za 3 dana,
  Sjelo -> dvostruko od prošlog intervala (najmanje 7 dana).
"Sljedeće ponavljanje" = zadnji_put + interval_dana.
"""
import csv
import datetime as dt
import pathlib
import sys

DIR = pathlib.Path(__file__).parent
POCETAK = "<!-- PREGLED: početak (ovaj dio piše osvjezi.py) -->"
KRAJ = "<!-- PREGLED: kraj -->"


def ucitaj(ime):
    with open(DIR / ime, encoding="utf-8") as f:
        return list(csv.DictReader(f))


def sljedece(red):
    if not red["zadnji_put"] or not red["interval_dana"]:
        return None
    return dt.date.fromisoformat(red["zadnji_put"]) + dt.timedelta(days=int(red["interval_dana"]))


def hr_datum(d):
    return f"{d.day}. {d.month}."


def pregled(danas):
    gram = ucitaj("gramatika.csv")
    rijeci = ucitaj("rijeci.csv")
    v = [f"_Stanje na dan {hr_datum(danas)} {danas.year}._", ""]

    v += ["### Gramatika (popis `data/grammar-n3.json`)", "", "| Razina | Prođeno | Ukupno |", "|---|---|---|"]
    for lv in ("N5", "N4", "N3"):
        sve = [g for g in gram if g["razina"] == lv]
        v.append(f"| {lv} | {sum(1 for g in sve if g['ocjena'])} | {len(sve)} |")

    na_redu = sorted((g for g in gram if g["ocjena"] and sljedece(g) <= danas), key=sljedece)
    v += ["", f"**📌 Gramatika na redu ({len(na_redu)}):**", ""]
    v += [f"- {g['oblik']} ({g['razina']}, {g['ocjena'].lower()}, zadnji put {hr_datum(dt.date.fromisoformat(g['zadnji_put']))})"
          + (f": {g['biljeska']}" if g["biljeska"] else "") for g in na_redu] or ["- ništa"]

    # Prvo ono što je dogovoreno u stupcu "plan" (1, 2, 3...), zatim redom s popisa.
    neprodeno = [g for g in gram if not g["ocjena"] and "usput" not in g["biljeska"]]
    sljedeca = (sorted((g for g in neprodeno if g["plan"]), key=lambda g: int(g["plan"]))
                + [g for g in neprodeno if not g["plan"]])[:5]
    v += ["", "**Sljedeće novo s popisa:** " + ", ".join(f"{g['oblik']} ({g['razina']})" for g in sljedeca), ""]

    r_na_redu = sorted((r for r in rijeci if sljedece(r) and sljedece(r) <= danas), key=sljedece)
    v += [f"### Riječi ({len(rijeci)} s lekcija)", "", f"**📌 Na redu ({len(r_na_redu)}):** "
          + (", ".join(f"{r['rijec']} ({r['citanje']})" for r in r_na_redu) or "ništa"), ""]
    return "\n".join(v)


def main():
    danas = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else dt.date.today()
    readme = DIR / "README.md"
    tekst = readme.read_text(encoding="utf-8")
    prije, ostalo = tekst.split(POCETAK)
    _, poslije = ostalo.split(KRAJ)
    readme.write_text(f"{prije}{POCETAK}\n{pregled(danas)}\n{KRAJ}{poslije}", encoding="utf-8")


if __name__ == "__main__":
    main()
