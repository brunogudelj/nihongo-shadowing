# Bilješke s lekcija japanskog (Claude u chatu)

## Crvena olovka: stranica s ispravljenim rečenicama

Stranica (artifact) na kojoj se skupljaju korisnikove japanske rečenice iz vježbi, s označenim greškama, ispravcima i objašnjenjima na hrvatskom.

- **Link:** https://claude.ai/artifact/U8sWfSSviBuFqF4VS61kNk
- Korisnik je želi **i dalje koristiti**: svaku novu rundu vježbi dodaj na ovu istu stranicu, ne pravi novu.

## NAČIN RADA OD 1. 12. 2026. (kasno navečer): gramatika i riječi iz repoa
Korisnik je tražio da se na lekcijama stvarno koristi repo, a ne samo Claudeovo znanje. Pravila:
- **Na početku svake lekcije kloniraj repo** `brunogudelj/nihongo-shadowing` (javni). Projekt sinkronizira samo `CLAUDE.md` i `index.html`; mapa `data/` NIJE u projektu.
- **Gramatika se bira iz `data/grammar-n3.json`** (280 oblika: 81 N5, 98 N4, 101 N3; polja `id`, `pattern`, `level`, `meaning` na engleskom, `formation`), **redom po razinama**: prvo dovršiti N5, pa N4, pa N3. Objašnjenja, kvake i primjere Claude piše sam, na hrvatskom (popis ima samo kratko englesko značenje). Uz novu točku na lekciji navedi njezin `id` i razinu.
- **Riječi iz `data/rijeci.json`** (polja `word`, `reading`, `level`, `pos`, `hr`). Hrvatsko značenje uzmi odande, da se poklapa s karticama u aplikaciji. Prije zadatka provjeri svaku riječ; one kojih nema na popisu jasno označi korisniku (npr. 新幹線, 浴びる, 読書 nisu na popisu).
- `data/kanji.json`: kanjije iz rečenica s lekcije koji su na popisu može se istaknuti za prepoznavanje.
- Izvor popisa: OpenJLPT (CC BY-SA 4.0; JMdict, KANJIDIC2, JLPT popisi Jonathana Wallera, Tatoeba), preuzeto skriptom `pipeline/lists.mjs`. Nije službeni JLPT popis (službeni ne postoji).
- Stanje gramatike je u `lekcije/gramatika.csv` (odjeljak ispod je sažetak od 1. 12.).

## Napredak se vodi u repou (od 2. 12. 2026.)
Korisnik ne želi pratiti napredak u aplikaciji ni u zasebnoj tablici: **repo je glavni**, sve je u mapi `lekcije/`.
- `lekcije/gramatika.csv`: svih 280 oblika iz `data/grammar-n3.json` (id, oblik, razina, ocjena, prvi_put, zadnji_put, interval_dana, plan (redoslijed sljedećih novih točaka: 1, 2, 3…), biljeska, znacenje_en).
- `lekcije/rijeci.csv`: riječi s lekcija (rijec, citanje, znacenje iz `data/rijeci.json`, razina ili "izvan popisa", ocjena, prvi_put, zadnji_put, interval_dana, biljeska).
- `lekcije/README.md`: pregled (prođeno po razinama, 📌 na redu, sljedeće s popisa) koji piše `python3 lekcije/osvjezi.py [YYYY-MM-DD]`.
- Ocjene: Sjelo / Klimavo / Nije sjelo (+ Novo kod riječi); prazno = nije prođeno. **Intervali:** Nije sjelo → 1 dan, Klimavo → 3, Novo → 3, Sjelo → dvostruko od prošlog (najmanje 7).
- **Na početku lekcije:** kloniraj repo, pročitaj `lekcije/README.md` i `lekcije/biljeske.md`, ponovi 2–3 gramatičke točke i nekoliko riječi s 📌, pa nova točka po redu s popisa.
- **Kad korisnik napiše "kraj" (ili "gotovo za danas"):** upiši ocjene, zadnji_put i novi interval za sve ponovljeno i novo, dodaj nove riječi u `rijeci.csv`, ažuriraj `biljeske.md` (što smo prošli, plan), pokreni `osvjezi.py`, napravi commit (poruka npr. "Lekcija 2. 12.: てから, ponavljanje で/に") i pošalji ga na `main`. Ako izravan push na `main` nije dopušten, otvori pull request i korisniku pošalji link da ga spoji (Merge). Javi korisniku kad je spremljeno.
- Repo je javni: u bilješkama nema osobnih podataka, samo napredak u japanskom.
- **Shadowing iz lekcija (od 2. 12.):** stare priče su arhivirane (popis `ARHIVA` u `src/features.ts`, u aplikaciji pod "🗄️ Arhivirano"). Nove priče rade se iz tema s lekcija: za temu lekcije napravi `themes/<tema>.yaml` (naziv, opis, gramatika s lekcije, `upute` s riječima i rečenicama s lekcije, malo prošireno vremenom i mjestom), pa se pokrene **Actions → Nova priča** (tema = naziv datoteke, light). Trošak: Claude API ≈ 0,2–0,6 $ po priči, zvuk besplatan (Azure). Prva: `vlakovi-hr-japan` (lekcija 1. 12. navečer).
- **Aplikacija čita ove tablice (od 2. 12.):** početni zaslon ima samo 3 gumba: 🎧 Shadowing, 📖 Riječi s lekcija (`rijeci.csv`), 📐 Gramatika s lekcija (`gramatika.csv`). Kad se tablice promijene na `main`, aplikacija se sama objavi s novim stanjem. Zato pazi na format CSV-a (isti stupci, datumi YYYY-MM-DD). Ostali dijelovi aplikacije su skriveni prekidačima u `src/features.ts`, ne obrisani.

## Gramatika po popisu: sažetak (stanje 1. 12. 2026.; aktualno je u `gramatika.csv`)
- **N5 (18/81):** `mae-ni`, `ato-de`, `tai`, `ta-koto-ga-aru`, `ga-jouzu-ga-heta`, `kara-reason`, `tari-tari-suru`, `nai`, `ta`, `te` (nije sjela って-grupa i 来る), `ni-location`, `ni-destination`, `de-place`, `yori`, `no-hou-ga-yori`, `to-to-dochira-ga`, `ku-nai-katta-ku-nakatta`, `deshita` (な-pridjevi: 便利でした).
- **N4 (5/98):** `no-koto-nominalizer`, `koto-ga-dekiru`, `koto-ni-suru`, `koto-ni-naru`, `eru-rareru-potential`.
- **N3 (3/101):** `koto-ni-shite-iru`, `koto-ni-natte-iru`, `koto-wa-nai`.
- **Korišteno usput, nije posebno obrađeno:** `wa`, `ga-subject`, `o`, `desu`, `masu`, `mashita`, `masen`, `ga-suki-ga-kirai` (zaboravlja が uz 好き), `ga-aru-ga-iru`.
- **Sljedeće iz popisa (N5, redom):** `te-kara` (već u planu), `te-iru`, `no-naka-de-ga-ichiban` (nastavak usporedbi), `mou-ta` / `mada-te-inai`, `te-kudasai`, `te-mo-ii` / `te-wa-ikenai`, `ni-iku`, `ku-naru-ni-naru`, `nagara`.

## NAJNOVIJE (1. 12. 2026.): bez samostalnog rada, sve se radi na lekciji
Korisnik: "ja neću raditi ništa solo, kad je lekcija, javit ću". Dakle:
- **Ne slaži setove / domaće zadaće za sutra.** Sve (pa i pisanje papirom i olovkom) radi se **za vrijeme lekcije u chatu**: Claude da zadatak, korisnik piše rukom i pošalje odgovor (tipkano ili slikom), Claude ispravi.
- Lekcija počinje kad se korisnik javi. Na kraju lekcije samo kratko: što smo prošli, riječi koje su zapele (upisane u `lekcije/rijeci.csv`), plan za sljedeću lekciju (bez zadataka).
- Zamjenjuje ritam od 22. 11. (točka 2. i 3. ispod više ne vrijede).
- **Format zadataka (1. 12.):** kad Claude šalje rečenice za prijevod, **iznad** napiše riječi potrebne za te rečenice (s čitanjem) i gramatiku, a **ispod** same rečenice.
- Korisnik voli kad mu se zadaci odmah obogate (traži "dodaj odmah drugo vrijeme, vrijeme i mjesto").
- Od 1. 12. korisnik tipka japanski na mobitelu (romaji / flick). Mnoge greške su krive konverzije (電 umjesto 電車, 葉い umjesto 速い, slijepljene riječi よれい, きよねん s velikim よ); odvojiti ih od gramatičkih grešaka. Na Crvenoj olovci za to postoji kategorija `tipk`.
- Kviz u chatu ne javlja Claudeu korisnikove odgovore; korisnik šalje screenshot ili brojeve promašenih pitanja.

## Ritam od 22. 11. 2026. (djelomično zastario, vidi gore)
Korisniku je zabavnije učiti razgovorom nego kroz aplikaciju.
1. **Lekcija u chatu:** odaberemo temu (ili korisnik kaže što ga zanima) i pričamo o njoj: Claude daje riječi, 1–2 gramatičke točke, korisnik odmah slaže rečenice, Claude ispravlja usput. Rečenice na Crvenu olovku, riječi za ☆ u aplikaciji.
2. ~~Na kraju večeri Claude složi set za sutra (45 min).~~ (ukinuto 1. 12.)
3. ~~Sutradan kroz dan korisnik šalje odgovore.~~ (ukinuto 1. 12.)
- Gramatika minimalna i praktična. ~~Riječi i oblici po mogućnosti iz repoa~~ → od 1. 12. kasno: strogo iz repoa, vidi "Način rada" gore.
- Claude u chatu koristi repo `brunogudelj/nihongo-shadowing` (klonira ga sam): priče `content/stories/<tema>/NNN.json` (rečenice, prijevod, uloge riječi), snimke `content/audio/<tema>-NNN-<rečenica>.mp3` (može ih poslati korisniku), izgovor riječi `public/izgovor/`.
- Aplikacija ostaje za: shadowing (brzine, petlja), FSRS ponavljanje riječi, konjugator, stranicu Pisanje.

## Što korisniku najviše odgovara (rekao 2. 12. 2026.)
- **Kvizovi** u chatu: sviđaju mu se, koristiti ih redovito. Kvizovi su UVIJEK u chatu, ne u aplikaciji.
- **Kviz s upisivanjem (2. 12.):** želi i kvizove u kojima sam upisuje odgovor. Format: interaktivni widget u chatu, jedno pitanje po zaslonu (uputa, japanska rečenica s ＿＿, hrvatski prijevod), polje za odgovor, "Provjeri" → točno/netočno + kratko objašnjenje s kvakom, na kraju rezultat, popis promašaja i gumb "Pošalji rezultat Claudeu" (sendPrompt), pa nema screenshotova. Prihvaćati kanu, kanji i romaji; ignorirati razmake i interpunkciju. ~10 pitanja, uglavnom ono što je 📌 na redu + nova točka. Kombinirati s običnim kvizom s izborom.
- **Format zadatka:** prvo riječi (s čitanjem) i kratko objašnjenje gramatike, zatim **3 rečenice za prijevod**. Taj format mu se sviđa, držati ga se.
- Flashcards (kartice za učenje u kvizu) još nije pravo probao; može ih se ponuditi, ali nisu glavni format.
- **Zvuk (dogovor 2. 12.):** NE slati mp3 datoteke (ni riječi ni rečenice) i ne raditi automatiku za izgovor. Korisnik koristi **Google Translate**. Uz japanske rečenice koje Claude napiše (primjeri, ispravci, točni odgovori; ne uz korisnikove neispravljene rečenice) dodaj link 🔊: `https://translate.google.com/?sl=ja&tl=hr&op=translate&text=<rečenica, URL-kodirana>`. Na računalu može i Edge → desni klik → „Read aloud selection” (glas Nanami).

## Što korisniku pali (30. 11. – 1. 12. 2026.)
- **Kviz u chatu** (widget s višestrukim izborom, ~12–14 pitanja). Javlja koje je promašio → Claude objasni s kvakom za pamćenje (npr. 聞 = uho 耳 na vratima 門; 帰る = かえる = žaba 🐸 koja skoči → malo っ; で = pozornica radnje). Variraj položaj točnog odgovora (ne uvijek a).
- **Lanac s dovršavanjem:** Claude da početak rečenice + 3–4 ideje, korisnik dovrši; njegov kraj postaje početak sljedeće karike. Prazan papir mu ide teže; dovršavanje ide odlično.
- Rado postavlja "zašto" pitanja (シャワーを浴びる = "obliti se tušem", 読書する = "raditi čitanje", です prije から) — odgovarati doslovnim prijevodom, to mu sjeda. Voli i sam formulirati pravilo (npr. のほうが = pobjednik, より = ono s čim uspoređuješ) — potvrditi.
- **Čestica = jedna osnovna slika (2. 12.):** oduševio ga je koncept da から znači "polazište" za mjesto, vrijeme, osobu, sirovinu, redoslijed, てから i razlog (prostor → vrijeme → razlog, kao hrvatski "od"/"iz"). Česticu objašnjavati kao jednu sliku prenesenu s prostora na apstraktno, a ne kao popis značenja (で = pozornica, に = točka u koju nešto upire, から = polazište); usporediti s hrvatskim.
- **Konjugacije: "klasika, papir i olovka"** — oblike uvježbava pisanjem rukom (na lekciji), chat i kviz služe za provjeru.
- Kad kaže "ne obaziri se na vrijeme", ne podsjećaj ga na 45 minuta.
- Nakon ~45 min pada koncentracija: u 2. kvizu 1. 12. 7/12 krivo, nasumični odgovori (買んだり, くらない). Tada ne davati još kviz, nego zaključiti. (Navečer 1. 12. kviz nakon ~40 min ipak 12/14.)

## Plan pisanja kane (17. 11. 2026.)
- Dokument: https://claude.ai/artifact/Bc31hZWNjtxe38sRSFr4A1 (21 dan, 30 min). U aplikaciji: stranica ✍️ Pisanje (`data/pisanje-plan.json`, PR #12–#14).
- 22. 11.: korisnik preskočio 1. dan; želi **samo riječi dana**, bez tablice napamet i novih slova.
- Za izgovor novih tekstova iz plana korisnik treba pokrenuti `npm run izgovor` u Codespaceu (Azure ključ je samo tamo).

## Dnevna rutina: 90 minuta ukupno (dogovoreno 2. 11. 2026., zastarjelo)
Aplikacija i gramatika s Claudeom stanu u isto vrijeme. Riječi se ponavljaju **samo u aplikaciji** (FSRS), ne u chatu.

| Min | Gdje | Što |
|---|---|---|
| 15 | Aplikacija | Sesija 15 min (riječi i fraze na redu, dok je glava svježa) |
| 40 | Chat s Claudeom | 5 ponavljanje prošlog sata · 10 nova gramatika · 20 slaganje rečenica · 5 sažetak |
| 35 | Aplikacija | Sesije (nova rečenica, priča, konjugator, nove riječi) |

- U rečenicama za vježbu Claude koristi riječi iz `data/rijeci.json` (N5/N4) i iz korisnikovih priča.
- Na kraju chata Claude izlista **riječi na kojima je korisnik zapeo**; korisnik ih u aplikaciji označi ☆ pa postaju FSRS kartice.
- Gramatiku po mogućnosti uskladiti s gramatičkom metom priče koju trenutno uči (`docs/japanski-plan-ucenja.md`).
- Konjugaciju korisnik vježba kratko i izmiješano, ne cijele tablice redom. Oblike iz animea samo prepoznaje i rastavljamo ih u chatu.

## Kako ažurirati stranicu (upute za Claudea)
1. Pročitaj stranicu alatom Artifact (`action: "read"`, `url` gore).
2. Nove rečenice dodaj u polje `ROUNDS` u skripti, kao novu rundu `{title, items:[...]}`.
   - Svaka rečenica: `hr` (hrvatski zadatak), `you` (korisnikov pokušaj), `fix` (točno), `cats`, `notes`, po želji `good` i `alt`.
   - Označeni dio: `["tekst", n]`. Nešto fali: `{miss:1, n}`. Furigana: `{漢字|かな}`.
   - Kategorije (`cats`): `cestica`, `rijec`, `oblik`, `negacija`, `visak`, `izost`, `tipk` (kriva konverzija tipkovnice, od 1. 12.).
   - Uz objašnjenje se automatski prikazuje "pogrešno → točno" (bez brojeva, korisnik kopira rečenice u Google Translate).
3. Ažuriraj popis "Sljedeće" na dnu stranice (sad: rečenice koje ćemo raditi na sljedećoj lekciji, ne domaća zadaća).
4. Objavi s istim `url` (stranica zadržava link). Zadnja runda: 7. (1. 12. navečer, vlakovi).

## Baze u aplikaciji (repo brunogudelj/nihongo-shadowing, javni)
- `data/rijeci.json`: 1304 riječi (674 N5, 630 N4) s hrvatskim značenjem (napomena: せっけん i ゆっくり imaju krive prijevode).
- `data/konjugator.json`: 495 glagola i pridjeva (vrsta, razina, hrvatski).
- `data/grammar-n3.json`: 280 oblika (81 N5, 98 N4, 101 N3), značenja na engleskom.
- `data/kanji.json`: 2383 kanjija (samo prepoznavanje).
- Priče (14, 9 tema): hrvatska-hrana, incheon, japanske-zeljeznice, kyushu, mirko-filipovic, putovanje-avionom, putovanje-po-japanu, ramen (light+fat), vijesti (5).
- Korisnikov popis "Moje riječi" je u pregledniku na mobitelu; Claude ga vidi samo ako korisnik pošalje izvoz napretka.

## Što smo prošli
- **2. 11.:** こと / もの / の, ことができる, ことにする, ことにしている, ことになる, ことになっている, のを見る / と聞く, negacija, 前 i 後.
- **3.–7. 11. (pitanja iz animea i sl.):** 生きること, 生きることが下手 (X が 下手/上手/苦手), izbacivanje imenice u odgovoru (私の), が→の u opisnom bloku, 生きる / 暮らす / 生活する / 住む, たい i たくない, たことがない, ことはない, potencijal (信じられない, ら抜き), ぎりぎり, 初めて (のは初めてです).
- **30. 11. (tema: zima):** riječi 冬, 寒い, 暖かい, 雪, 降る, コート, 着る, 風邪を引く (風 vs 風邪), お茶, たくさん. Gramatika: **から** (冬だから / 冬ですから — pristojni oblik prije から je ok, za razliku od blokova ispred こと/前/の), ponovljeno **前に**, **〜たり〜たりする** (nabrajanje primjera; svaka radnja dobije たり, vrijeme samo u する). Lanac od 3 karike bez greške.
- **1. 12. (konjugacije, 20 glagola):** た-oblik za う-glagole (tablica po zadnjem slogu), たり s う-glagolima, **て-oblik** (= た s て/で; nizanje redom, vrijeme samo zadnji glagol; razlika て vs たり), imenica + する (読書する, 料理する → して), シャワーを浴びる, お風呂に入る, 読書. **Sigurno:** る-glagoli, んで/んだ (飲む, 読む), いて (書く, 聞く), して (話す nakon ispravka), nizanje s て u rečenici (家に帰って、料理して、浴びて). **Nije sjelo:** cijela **って-grupa** (買う, 待つ, 帰る, 分かる, 作る — sustavno ispušta malo っ: 帰て, 分かた, 待て; ili lijepi na ます-osnovu: 買いて) i **来る** (くた, くて, くらない umjesto き/こ). Kvake: žaba 🐸, "く samo u rječniku, ます/て/た → き, ない → こ", "た u たり nije prošlost".
- **1. 12. navečer (tema: vlakovi HR vs Japan, ~1 h, Crvena olovka runda 7):** 今朝〜にいました (に uz mjesto postojanja, 今朝 → prošlo vrijeme, は uz 私). Riječi: 電車, 新幹線, 駅, 切符, 速い, 遅い, 高い, 安い, 新しい, 古い, きれい, 便利, 飛行機, 昨日, 去年, 昔, 今, 乗る (電車**に**乗る), バス. Gramatika: **AはBより〜です**, **Bのほうが〜です**, **AとBと、どちらが〜ですか**, **prošlo vrijeme pridjeva** (い: 速かったです; な: 便利でした), vrijeme na početku bez čestice, **mjesto: で (radnja) / では (opis) / に (postojanje, smjer)**. Korisnik sam formulirao: のほうが uz "pobjednika", より uz ono s čim se uspoređuje. **Sigurno:** より/のほうが, prošlo vrijeme い-pridjeva (速かった, 遅かった). **Kviz 12/14**, promašio: 便利いでした (misli da べんり ima い) i ザグレブに乗りました (に umjesto で). Kvake: "nema pravog slova い na kraju → nema かった, ide でした" (zamka: きれい je な!); "で = pozornica radnje, に = gdje nešto jest / kamo ideš". Rečenice 6 i 7 nisu stigle.
- Mentalni model u 3 koraka: (1) nađi glavni glagol i napiši kraj (vrijeme samo tu), (2) za svaku imenicu pitaj "kakva je prema glagolu?" → čestica, (3) sve ispred こと / 前 / の je blok s glagolom u običnom obliku. Kod kalupa (ことにする, ことになる, ことができる) kalup je glavni glagol.
- Riječi za ☆ (2. 11.): 料理, 好き, 飲みもの, 習う, 引っ越す, もう, 寝る, 図書館.
- Riječi za ☆ (30. 11.): 引っ越す (miješa s 引く), 習う (miješa s 寝る), 帰る (mislio da je る-glagol), 聞く (miješa s 書く), 来る (čitao きる), 分かる + が (stavio を).
- Riječi za ☆ (1. 12.): 浴びる (シャワーを浴びる), 読書, 待つ, 作る.
- Riječi za ☆ (1. 12. navečer): 速い (tipkovnica dala 葉), 去年 (きょねん, malo ょ), 便利 (な-pridjev), 電車 (cijela riječ), 乗る (+ に), 今朝.

## Plan za sljedeću lekciju (dogovoreno 1. 12.; korisnik se javlja kad krene)
Sve ide na lekciji, redom (korisnik može izabrati i drugu temu, kao 1. 12. navečer). Prije početka: kloniraj repo (vidi "Način rada").
0. **Kratko ponavljanje od vlakova:** rečenice 6 i 7 (Nekad su hrvatski vlakovi bili jeftiniji nego sad — 今より; Jučer sam se u Zagrebu vozio vlakom jer je bio jeftiniji od autobusa — で, 安かったから) + で / では / に i 便利でした vs 速かったです.
1. **Konjugacije papirom i olovkom (na lekciji):** って-tablica (買う, 待つ, 帰る, 分かる, 作る × て/た/たり) + 来る (くる/きます/きて/きた/こない); zatim て/た za 飲む, 読む, 書く, 話す, 行く, 食べる. Korisnik piše rukom, šalje, Claude ispravlja.
2. **Ponoviti から (zašto/jer)** — korisnik izričito tražio; rečenice s から (Hladno je, pa ostajem doma; Padat će snijeg, pa ću obući kaput; Prehladio sam se, pa neću ići na posao).
3. **Nova gramatika: 〜てから** (`te-kara`, N5) (nakon što..., tek onda) — spaja て-oblik i から; obavezno razlikovati od から = jer (帰るから = jer idem kući vs 帰ってから = nakon što dođem kući). Alternativa ako korisnik želi drugo: 〜ています (`te-iru`, N5).
4. Rečenice s て (Ujutro ustanem, popijem kavu i odem na posao; Vratim se kući pa napravim večeru; Jučer je došao prijatelj pa smo gledali film), lanac s dovršavanjem, kviz samo ako je svjež. Tekst 冬の一日 može poslužiti za čitanje naglas na lekciji. Mogući nastavak teme vlakova: ほど〜ない (`hodo-nai`, N4), priča japanske-zeljeznice iz repoa.
- Pravila koja mu pomažu: る-glagoli završavaju na -iru/-eru (帰る iznimka); "う/つ/る → uvijek malo っ"; て-oblik = た-oblik s て.

## Česte greške korisnika
- Čestice: が umjesto を uz objekt, に umjesto を, zaboravljeno が uz 好き / 分かる, zaboravljeno に u ことにしている / 前に i uz mjesto kod いる. **に umjesto で/では za mjesto** (日本に新幹線は速かった, ザグレブに乗りました). Izostavlja objekt (あびて bez シャワーを, 読む bez 本を).
- Negacija na krivom mjestu ili krivi oblik (見るない, 食べ bez る/ない).
- **Lijepi nastavke na krivu osnovu**: na rječnički oblik (見るない, 習うています) ili na ます-osnovu (買いて, 待ちて). Kod う-glagola briše zadnji slog kao kod る-glagola (話たり, 帰たり, 分かた). Kod な-pridjeva dodaje い (便利いでした).
- Miješa oblike međusobno (話さり: ない-osnova + たり).
- Zaboravlja zatvoriti niz (〜たり bez します/しました) ili ostavi zadnji glagol bez ます.
- Tipkovnica pretvori kanu u krivi kanji (犬 umjesto 行く, 吸い umjesto 好き, 葉い umjesto 速い, 電 umjesto 電車, 寄与年 umjesto 去年).
- Glagol iz bloka uzima kao glavni glagol (kod rečenica s kalupom).
- Pismo (kana) još nije sigurno; vježba ga pisanjem rukom. Malo ょ/ゃ/ゅ zna napisati veliko.
