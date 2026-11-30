# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna (2.2.0). „Moji promptovi“ (dodavanje / uređivanje / brisanje / uvoz-izvoz JSON-a) postoje od verzije 2.0.0 pod nazivom „Moji predlošci“; verzija 2.1.0 ih preimenuje, dodaje vidljivu tipku „＋ Dodaj vlastiti prompt“ i jednostavan format uvoza; verzija 2.2.0 dodaje neobavezne kategorije s filtrom.

**Izvan mreže:** da. Svi promptovi i tekstovi nalaze se unutar datoteke `index.html`; stranica ne šalje nikakve mrežne zahtjeve (CSP `connect-src 'none'`). Service worker (samo HTTPS) samo sprema datoteku u predmemoriju.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + još 8

Besplatna knjižnica AI promptova u jednoj HTML datoteci, s pretraživanjem, kategorijama i sučeljem na 16 jezika.

**Aplikacija uživo:** https://chiuta.github.io/PromptVault/

![Snimka zaslona](screenshot.en.png)

## Što je to

PromptVault je knjižnica promptova za alate umjetne inteligencije, organizirana po kategorijama (pisanje, marketing, video i audio, dizajn, programiranje itd.). Prema stranici „O aplikaciji“ sadrži više od 500 promptova u 62 kategorije. Sve je u jednoj datoteci `index.html`, bez računa i bez plaćanja; prompt se kopira jednim klikom i zalijepi u vaš omiljeni AI alat.

## Značajke

- Pretraživanje promptova, uz prečac **Ctrl+K** (ili Cmd+K) za premještanje kursora u polje za pretraživanje.
- Navigacija po kategorijama i potkategorijama, u bočnoj ploči (na uskim zaslonima otvara se tipkom ☰).
- Sortiranje: „Zadano“, „A→Z“, „Z→A“.
- **Popunjavanje [PLACEHOLDER]** u prozoru prompta: svih 502 prompta sadrže mjesta poput `[TOPIC]`; ploča „Popunite praznine“ stvara polje za svako od njih, pregled se ažurira uživo, a „Kopiraj prompt“ kopira popunjeni tekst (vrijednosti se nigdje ne spremaju).
- **Odgovor na jeziku sučelja** (jezici ≠ engleski): opcija u prozoru prompta koja na kraj dodaje rečenicu „Please write your answer in <language>.“; sam prompt ostaje na engleskom. Novi tekstovi prevedeni su na 16 jezika.
- Tipka **Kopiraj prompt** u prozoru detalja svakog prompta te tipka **Kopiraj** na kartici.
- Svijetla / tamna tema (tipka ☀️ Svijetla / 🌙 Tamna); pri prvom pokretanju prati postavku sustava.
- 16 jezika sučelja: engleski, rumunjski, španjolski, francuski, njemački, talijanski, portugalski, nizozemski, poljski, ruski, arapski, kineski, japanski, korejski, turski, mađarski.
- Širina bočne ploče mijenja se povlačenjem ili tipkama sa strelicama lijevo/desno, Home i End kada ručka ima fokus.
- **Favoriti**: tipka ☆ na kartici ili „☆ Spremi u favorite“ u prozoru prompta označava prompt; stavka „★ Favoriti“ u bočnoj ploči (s brojačem) ih prikazuje. Popis se čuva samo u ovom pregledniku (`promptvault.fav`), na 16 jezika.
- **Moji predlošci (2.0)**: predlošci s varijablama `{{name}}` / `{{name|default}}`, stvoreni od nule ili iz bilo kojeg prompta iz knjižnice („Spremi kao predložak“). Svako spremanje je verzija s bilješkom; povijest podržava redovnu usporedbu (diff) s uređivačem i vraćanje. **Lokalni A/B test**: odaberite dvije verzije, pogledajte obje popunjene istim vrijednostima uz razlike i zabilježite koja je bolje radila u vašem AI alatu (ništa se ne šalje). Izvoz/uvoz JSON-a (`promptvault.tpl`; novi nizovi sučelja na engleskom su i rumunjskom, ostali jezici koriste engleski).
- Informativni prozori: Privatnost, Uvjeti, Pohrana, O aplikaciji; tipka **Resetiraj** za brisanje spremljenih postavki (i favorita, nakon potvrde).
- Pokušava se registrirati kao PWA (manifest i service worker generiraju se iz koda, samo preko sigurnih veza / HTTPS-a).

## Korisnički vodič

1. Otvorite stranicu (ili lokalno datoteku `index.html`).
2. Odaberite jezik s popisa „Jezik“ u bočnoj traci.
3. Odaberite kategoriju u bočnoj traci ili pritisnite **Ctrl+K** i upišite ključnu riječ u polje za pretraživanje.
4. Po želji promijenite redoslijed popisom „Sortiranje“.
5. Kliknite karticu da otvorite cijeli prompt; pritisnite **Kopiraj prompt** da ga kopirate u međuspremnik. Ako preglednik blokira kopiranje, aplikacija traži da tekst ručno odaberete i kopirate.
6. Prozor zatvorite tipkom **Zatvori**, znakom ✕ ili tipkom **Esc**.
7. Da biste izbrisali spremljene postavke (tema, širina ploče, jezik, favoriti), pritisnite **Resetiraj** u podnožju.

## Moji vlastiti promptovi (dodavanje, uređivanje, brisanje, uvoz / izvoz)

Bočna traka ima **„Moji promptovi i predlošci“** (brojač) i tipku **„＋ Dodaj vlastiti prompt“** (značajka postoji od verzije 2.0.0 kao „Moji predlošci“; tekstovi ovog odjeljka postoje na engleskom i rumunjskom, ostali jezici prikazuju engleski).

- **Dodavanje:** tipka otvara uređivač s nazivom i tekstom. Varijable su neobavezne: `{{name}}` ili `{{name|default}}` stvaraju polja i pregled uživo; prompt bez varijabli radi kao običan prompt. Svaki prompt iz knjižnice može se kopirati i putem „Spremi kao predložak“.
- **Uređivanje:** „Spremi verziju“ sprema novu verziju s neobveznom bilješkom; povijest verzija s redovnom usporedbom, vraćanje, brisanje verzije i lokalna A/B usporedba dviju verzija. Naziv se sprema dok tipkate.
- **Brisanje:** „Izbriši predložak“ (uz potvrdu) uklanja prompt sa svim njegovim verzijama i testovima.
- **Izvoz:** „Izvezi moje promptove (JSON)“ sprema `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Uvoz:** „Uvezi promptove (JSON)“ prihvaća (1) tu datoteku (promptovi se dodaju kao kopije, kao i prije) ili (2) **jednostavan ručno napisan format**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` ili `{"prompts":[…]}`; ključevi `title` / `prompt` prihvaćaju se kao aliasi, `note` je neobavezan. U jednostavnom formatu stavke s istim nazivom i tekstom kao postojeći prompt preskaču se (ponovni uvoz iste datoteke ne stvara duplikate). Ograničenje: 200 promptova, po 20 000 znakova, datoteke do 5 MB.
- Sve ostaje u `localStorage` (`promptvault.tpl`), ništa se nigdje ne šalje. U PromptVaultu **nema API ključeva**, pa šifriranje lozinkom dodano AI aplikacijama ovdje nije potrebno.
- Testovi: `node tests/own-prompts.test.mjs` (dodavanje, uređivanje, brisanje, izvoz, oba formata uvoza, neispravne datoteke, trajnost, 360 px) i `node tests/templates.test.mjs`.

**Kategorije (od 2.2.0, neobavezno):** svaki prompt može imati kategoriju (kratku slobodnu oznaku, do 40 znakova; prijedlozi dolaze iz kategorija koje već koristite). Kad postoji barem jedna kategorija, iznad popisa promptova pojavljuje se filtar. Format izvoza čuva kategoriju (polje `cat`); jednostavan format uvoza prihvaća `category` ili `cat`. Stariji promptovi bez kategorije i dalje rade. Tekstovi postoje na engleskom i rumunjskom (ostali jezici prikazuju engleski). Test: `node tests/categories.test.mjs`.

## Privatnost i mreža

- **Lokalna pohrana (localStorage):** četiri ključa, `promptvault.theme` (tema), `promptvault.sw` (širina bočne ploče), `promptvault.lang` (jezik) i `promptvault.fav` (popis naslova favorita). Kolačići se ne koriste. Podaci ne napuštaju uređaj.
- **Mreža:** kôd aplikacije ne sadrži zahtjeve prema poslužiteljima trećih strana, niti skripte, fontove ili slike učitane izvana. Poveznice u aplikaciji (Buy Me a Coffee, alexio.tf, GitHub) otvaraju se samo ako kliknete na njih.
- Lokalno generirani service worker presreće GET zahtjeve prema istom podrijetlu (origin) i sprema ih u predmemoriju za kasniju ponovnu uporabu; ne kontaktira druge hostove.
- Aplikacija ne sadrži analitiku ni telemetriju.

## Ograničenja i odricanje od odgovornosti

Promptovi su predlošci, a ne savjeti. Kategorije zdravlje, mentalno zdravlje, medicina, pravo, računovodstvo/oporezivanje, ulaganje/trgovanje i osiguranje strogo su informativne i ne zamjenjuju stručnjaka; rezultate koje generira AI treba provjeriti. Napomena u tom smislu prikazuje se u podnožju bočne trake (na engleskom).

## Lokalna uporaba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Svi promptovi, tekstovi i jezici nalaze se u datoteci, pa radi bez interneta. Značajka PWA/service worker zahtijeva posluživanje preko HTTPS-a (ne radi kad se otvori kao lokalna datoteka); vanjske poveznice zahtijevaju internet.

## Licenca

MIT — pogledajte datoteku LICENSE.

Tekstovi „O aplikaciji“ i „Uvjeti“ u sučelju (svih 16 jezika) sada navode istu licencu, MIT.

## Revizija

Revizija: 2026-10-10 — tvrdnje o mreži/pohrani u README-u odgovaraju kodu (jedini `fetch` nalazi se u lokalno generiranom service workeru, za isto podrijetlo; CSP `connect-src 'none'`). Licenca na stranici ujednačena je na svim jezicima (2026-10-11; trenutačno MIT); napomena o odricanju od odgovornosti u podnožju sada je prevedena na 15 jezika.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak na engleskom

PromptVault je klijentska knjižnica AI promptova u jednoj datoteci (500+ u 62 kategorije prema stranici „O aplikaciji“) s pretraživanjem (Ctrl+K), sortiranjem, kopiranjem jednim klikom, svijetlom/tamnom temom i 16 jezika sučelja. U localStorage sprema samo temu, širinu bočne trake, jezik i popis favorita te ne učitava resurse trećih strana; vanjske poveznice otvaraju se samo na klik. Radi izvan mreže nakon preuzimanja; neobavezna PWA značajka zahtijeva HTTPS. Licenca MIT.

## Povijest / Popis promjena

### 1.2.7 — 2026-10-23

- Ključevi lokalne pohrane sada koriste prefiks `promptvault.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći podaci automatski se zadržavaju, a stare sigurnosne kopije `.fff.json` i dalje se mogu uvesti.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; dodirne površine i veličina teksta ispravljene.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga
- 1.2.3 — 2026-10-22: pravi `sw.js` + manifest + ikone (nevažeći service worker s blob: uklonjen, pa offline ljuska sada radi nakon prvog posjeta); četiri poziva alert()/confirm() zamijenjena su obavijestima na stranici i dijalogom; nedostajući tekstovi „kopiranje nije uspjelo“ i „resetiraj favorite“ dodani na 8 jezika (potvrda je prije prikazivala sirovi ključ); tekst ≥ 12 px na mobitelu.

- 1.2.2 — 2026-10-22: **ispravak**: oznaka (za čitače zaslona) birača jezika sada prati odabrani jezik.
### 1.2.1 — 2026-10-22
- Ispravci prijevoda: naslovi i oznake promptova sada su prevedeni na ro, fr, it, es, pt, de i hu (pretraživanje i sortiranje rade na odabranom jeziku); oznake pristupačnosti i poveznica za preskakanje prate jezik sučelja. Tijela promptova namjerno ostaju na engleskom (lijepe se u AI alate).

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Favoriti (☆/★ na kartici i u prozoru prompta, stavka „★ Favoriti“ s brojačem u bočnoj ploči, trajnost u `localStorage` pod `promptvault.fav`, 15 jezika); pravilnik „Pohrana“ aplikacije sada navodi i `promptvault.fav` (umjesto „tri postavke“).
- Ispravljeno: globalni `aside` stil aplikacije primjenjivao se i na pilulu za donacije (`#tf-donate`), što je uzrokovalo bijeli pravokutnik u kutu snimke zaslona i odsječenu tipku ✕; na mobitelu je pilula mogla biti izgurana izvan zaslona. Pravilo za pilulu sada resetira naslijeđena svojstva.
- `screenshot.png` osvježen (1280×800, sučelje na rumunjskom).
- Prozor prompta: interaktivno popunjavanje `[PLACEHOLDER]` (kopiranje s popunjenim vrijednostima) i opcija „odgovor na jeziku sučelja“, na 15 jezika; testirano u Chromiumu (pregled, međuspremnik, 360 px bez vodoravnog pomicanja).
- CSP: `script-src` na SHA-256 hash, bez `'unsafe-inline'`.
- 23 atributa `onclick`/`onchange` u HTML-u zamijenjena su delegiranim slušačem (`data-act`); ponašanje nepromijenjeno (provjereno: izbornik, pretraživanje, prozor prompta, kopiranje, jezik, teme, pravni prozori).
- Brojači bočne trake (kategorije i potkategorije) sada prate aktivno pretraživanje, pa odgovaraju prikazanim rezultatima; bez pretraživanja ostaju ukupne vrijednosti (502 prompta, 62 kategorije, 162 potkategorije).
- Na jezicima koji nisu engleski pojavljuje se prevedena napomena: sučelje je prevedeno, ali tekstovi promptova ostaju na engleskom (prevođenje 502 prompta na 14 jezika nije učinjeno).
- `aside` za pilulu za donacije (axe: 0 povreda).
