# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná (2.2.0). „Moje prompty“ (pridávanie / úprava / mazanie / import-export JSON) existujú od verzie 2.0.0 pod názvom „Moje šablóny“; verzia 2.1.0 ich premenúva, pridáva viditeľné tlačidlo „＋ Pridať vlastný prompt“ a jednoduchý formát importu; verzia 2.2.0 pridáva voliteľné kategórie s filtrom.

**Offline:** áno. Všetky prompty a texty sú vnútri súboru `index.html`; stránka neodosiela žiadne sieťové požiadavky (CSP `connect-src 'none'`). Service worker (iba HTTPS) súbor iba ukladá do vyrovnávacej pamäte.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + ďalších 8

Bezplatná knižnica AI promptov v jedinom súbore HTML s vyhľadávaním, kategóriami a rozhraním v 16 jazykoch.

**Živá aplikácia:** https://chiuta.github.io/PromptVault/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

PromptVault je knižnica promptov pre nástroje umelej inteligencie, usporiadaná podľa kategórií (písanie, marketing, video a audio, dizajn, programovanie atď.). Podľa stránky „O aplikácii“ obsahuje vyše 500 promptov v 62 kategóriách. Všetko je v jedinom súbore `index.html`, bez účtu a bez platby; prompt sa skopíruje jedným kliknutím a vloží do obľúbeného nástroja AI.

## Funkcie

- Vyhľadávanie v promptoch so skratkou **Ctrl+K** (alebo Cmd+K) na presun kurzora do poľa vyhľadávania.
- Navigácia podľa kategórií a podkategórií v bočnom paneli (na úzkych obrazovkách sa otvára tlačidlom ☰).
- Triedenie: „Predvolené“, „A→Z“, „Z→A“.
- **Vypĺňanie [PLACEHOLDER]** v okne promptu: všetkých 502 promptov obsahuje miesta ako `[TOPIC]`; panel „Vyplňte prázdne miesta“ vytvorí pole pre každé z nich, náhľad sa aktualizuje naživo a „Kopírovať prompt“ skopíruje vyplnený text (hodnoty sa nikde neukladajú).
- **Odpoveď v jazyku rozhrania** (jazyky ≠ angličtina): možnosť v okne promptu, ktorá na koniec pripojí vetu „Please write your answer in <language>.“; samotný prompt zostáva v angličtine. Nové texty sú preložené do 16 jazykov.
- Tlačidlo **Kopírovať prompt** v okne detailu každého promptu a tlačidlo **Kopírovať** na karte.
- Svetlá / tmavá téma (tlačidlo ☀️ Svetlá / 🌙 Tmavá); pri prvom spustení sleduje nastavenie systému.
- 16 jazykov rozhrania: angličtina, rumunčina, španielčina, francúzština, nemčina, taliančina, portugalčina, holandčina, poľština, ruština, arabčina, čínština, japončina, kórejčina, turečtina, maďarčina.
- Bočný panel s meniteľnou šírkou ťahaním alebo klávesmi šípka vľavo/vpravo, Home a End, keď má úchyt fokus.
- **Obľúbené**: tlačidlo ☆ na karte alebo „☆ Uložiť do obľúbených“ v okne promptu označí prompt; položka „★ Obľúbené“ v bočnom paneli (s počítadlom) ich zobrazí. Zoznam sa uchováva iba v tomto prehliadači (`promptvault.fav`) v 16 jazykoch.
- **Moje šablóny (2.0)**: šablóny s premennými `{{name}}` / `{{name|default}}`, vytvorené od nuly alebo z ľubovoľného promptu z knižnice („Uložiť ako šablónu“). Každé uloženie je verzia s poznámkou; história podporuje riadkový rozdiel (diff) voči editoru a obnovenie. **Lokálny A/B test**: vyberte dve verzie, zobrazte obe vyplnené rovnakými hodnotami spolu s rozdielom a zaznamenajte, ktorá fungovala lepšie vo vašom nástroji AI (nič sa neodosiela). Export/import JSON (`promptvault.tpl`; nové reťazce rozhrania sú v angličtine a rumunčine, ostatné jazyky používajú angličtinu).
- Informačné okná: Súkromie, Podmienky, Úložisko, O aplikácii; tlačidlo **Obnoviť** na vymazanie uložených predvolieb (a po potvrdení aj obľúbených).
- Pokúša sa zaregistrovať ako PWA (manifest a service worker generované z kódu, iba cez zabezpečené pripojenia / HTTPS).

## Používateľská príručka

1. Otvorte stránku (alebo lokálne súbor `index.html`).
2. Vyberte jazyk zo zoznamu „Jazyk“ v bočnom paneli.
3. Vyberte kategóriu v bočnom paneli alebo stlačte **Ctrl+K** a do poľa vyhľadávania napíšte kľúčové slovo.
4. Voliteľne zmeňte poradie zoznamom „Triedenie“.
5. Kliknutím na kartu otvorte celý prompt; stlačením **Kopírovať prompt** ho skopírujete do schránky. Ak prehliadač kopírovanie zablokuje, aplikácia vás vyzve, aby ste text vybrali a skopírovali ručne.
6. Okno zatvoríte tlačidlom **Zavrieť**, symbolom ✕ alebo klávesom **Esc**.
7. Uložené nastavenia (téma, šírka panela, jazyk, obľúbené) vymažete stlačením **Obnoviť** v pätičke.

## Moje vlastné prompty (pridanie, úprava, mazanie, import / export)

Bočný panel obsahuje **„Moje prompty a šablóny“** (počítadlo) a tlačidlo **„＋ Pridať vlastný prompt“** (funkcia existuje od verzie 2.0.0 ako „Moje šablóny“; texty tejto sekcie existujú v angličtine a rumunčine, ostatné jazyky zobrazujú angličtinu).

- **Pridanie:** tlačidlo otvorí editor s názvom a textom. Premenné sú voliteľné: `{{name}}` alebo `{{name|default}}` vytvoria polia a živý náhľad; prompt bez premenných funguje ako obyčajný prompt. Ľubovoľný prompt z knižnice možno skopírovať aj cez „Uložiť ako šablónu“.
- **Úprava:** „Uložiť verziu“ uloží novú verziu s voliteľnou poznámkou; história verzií s riadkovým rozdielom, obnovenie, odstránenie verzie a lokálne porovnanie A/B dvoch verzií. Názov sa ukladá počas písania.
- **Mazanie:** „Odstrániť šablónu“ (s potvrdením) odstráni prompt so všetkými jeho verziami a testmi.
- **Export:** „Exportovať moje prompty (JSON)“ uloží `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Importovať prompty (JSON)“ akceptuje (1) tento súbor (prompty sa pridajú ako kópie, ako doteraz) alebo (2) **jednoduchý ručne písaný formát**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` alebo `{"prompts":[…]}`; kľúče `title` / `prompt` sa akceptujú ako aliasy, `note` je voliteľné. V jednoduchom formáte sa položky s rovnakým názvom a textom ako existujúci prompt preskočia (opätovný import rovnakého súboru nevytvorí duplikáty). Limit: 200 promptov, každý najviac 20 000 znakov, súbory do 5 MB.
- Všetko zostáva v `localStorage` (`promptvault.tpl`), nič sa nikam neodosiela. V PromptVault **nie sú žiadne kľúče API**, takže šifrovanie heslom pridané do aplikácií AI tu nie je potrebné.
- Testy: `node tests/own-prompts.test.mjs` (pridanie, úprava, mazanie, export, oba formáty importu, neplatné súbory, perzistencia, 360 px) a `node tests/templates.test.mjs`.

**Kategórie (od 2.2.0, voliteľné):** každý prompt môže mať kategóriu (krátky voľný štítok, najviac 40 znakov; návrhy pochádzajú z kategórií, ktoré už používate). Keď existuje aspoň jedna kategória, nad zoznamom promptov sa zobrazí filter. Formát exportu uchováva kategóriu (pole `cat`); jednoduchý formát importu akceptuje `category` alebo `cat`. Staršie prompty bez kategórie fungujú naďalej. Texty existujú v angličtine a rumunčine (ostatné jazyky zobrazujú angličtinu). Test: `node tests/categories.test.mjs`.

## Súkromie a sieť

- **Lokálne úložisko (localStorage):** štyri kľúče, `promptvault.theme` (téma), `promptvault.sw` (šírka bočného panela), `promptvault.lang` (jazyk) a `promptvault.fav` (zoznam názvov obľúbených). Nepoužívajú sa žiadne cookies. Dáta neopúšťajú zariadenie.
- **Sieť:** kód aplikácie neobsahuje žiadne požiadavky na servery tretích strán ani skripty, písma či obrázky načítavané zvonka. Odkazy v aplikácii (Buy Me a Coffee, alexio.tf, GitHub) sa otvoria, iba ak na ne kliknete.
- Lokálne generovaný service worker zachytáva požiadavky GET na ten istý pôvod (origin) a ukladá ich do vyrovnávacej pamäte na neskoršie použitie; nekontaktuje iné hostiteľské servery.
- Aplikácia neobsahuje žiadnu analytiku ani telemetriu.

## Obmedzenia a vylúčenie zodpovednosti

Prompty sú šablóny, nie rady. Kategórie zdravie, duševné zdravie, medicína, právo, účtovníctvo/dane, investovanie/obchodovanie a poistenie sú výlučne informatívne a nenahrádzajú odborníka; výsledky vygenerované AI treba overiť. Poznámka v tomto zmysle sa zobrazuje v pätičke bočného panela (v angličtine).

## Lokálne použitie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Všetky prompty, texty a jazyky sú v súbore, takže funguje bez internetu. Funkcia PWA/service worker vyžaduje sprístupnenie cez HTTPS (po otvorení ako lokálny súbor nefunguje); externé odkazy vyžadujú internet.

## Licencia

MIT — pozri súbor LICENSE.

Texty „O aplikácii“ a „Podmienky“ v rozhraní (vo všetkých 16 jazykoch) teraz uvádzajú rovnakú licenciu, MIT.

## Audit

Audit: 2026-10-10 — tvrdenia o sieti/úložisku v README zodpovedajú kódu (jediný `fetch` je v lokálne generovanom service workeri, pre ten istý pôvod; CSP `connect-src 'none'`). Licencia na stránke bola zjednotená vo všetkých jazykoch (2026-10-11; momentálne MIT); poznámka o vylúčení zodpovednosti v pätičke je teraz preložená do 15 jazykov.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie v angličtine

PromptVault je klientska knižnica AI promptov v jedinom súbore (500+ v 62 kategóriách podľa stránky „O aplikácii“) s vyhľadávaním (Ctrl+K), triedením, kopírovaním jedným kliknutím, svetlou/tmavou témou a 16 jazykmi rozhrania. V localStorage uchováva iba tému, šírku bočného panela, jazyk a zoznam obľúbených a nenačítava zdroje tretích strán; externé odkazy sa otvoria iba po kliknutí. Po stiahnutí funguje offline; voliteľná funkcia PWA vyžaduje HTTPS. Licencia MIT.

## História / Zoznam zmien

### 1.2.7 — 2026-10-23

- Kľúče lokálneho úložiska teraz používajú predponu `promptvault.` (`FFF.store.migrate` pri spustení, pred akýmkoľvek čítaním): existujúce dáta sa zachovajú automaticky a staré zálohy `.fff.json` sa stále dajú importovať.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.2.3 — 2026-10-22: skutočný `sw.js` + manifest + ikony (neplatný service worker blob: odstránený, takže offline shell teraz funguje po prvej návšteve); štyri volania alert()/confirm() nahradené oznámeniami na stránke a dialógom; chýbajúce texty „kopírovanie zlyhalo“ a „obnoviť obľúbené“ doplnené v 8 jazykoch (potvrdenie predtým zobrazovalo surový kľúč); text ≥ 12 px na mobile.

- 1.2.2 — 2026-10-22: **oprava**: štítok (pre čítače obrazovky) výberu jazyka teraz sleduje zvolený jazyk.
### 1.2.1 — 2026-10-22
- Opravy prekladov: názvy a štítky promptov sú teraz preložené v ro, fr, it, es, pt, de a hu (vyhľadávanie a triedenie fungujú vo zvolenom jazyku); štítky prístupnosti a odkaz na preskočenie nasledujú jazyk rozhrania. Texty promptov zostávajú zámerne v angličtine (vkladajú sa do nástrojov AI).

### 1.1.0 — 2026-10-14
- Zálohovanie a označovanie dát (fff-kit).

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026
- Obľúbené (☆/★ na karte a v okne promptu, položka „★ Obľúbené“ s počítadlom v bočnom paneli, perzistencia v `localStorage` pod `promptvault.fav`, 15 jazykov); politika „Úložisko“ v aplikácii teraz uvádza aj `promptvault.fav` (namiesto „troch predvolieb“).
- Opravené: globálny štýl `aside` v aplikácii sa uplatňoval aj na darovaciu pilulku (`#tf-donate`), čo spôsobovalo biely obdĺžnik v rohu snímky obrazovky a orezané tlačidlo ✕; na mobile sa pilulka mohla vytlačiť mimo obrazovky. Pravidlo pre pilulku teraz resetuje zdedené vlastnosti.
- `screenshot.png` obnovený (1280×800, rozhranie v rumunčine).
- Okno promptu: interaktívne vypĺňanie `[PLACEHOLDER]` (kopírovanie s vyplnenými hodnotami) a možnosť „odpoveď v jazyku rozhrania“ v 15 jazykoch; testované v Chromiu (náhľad, schránka, 360 px bez horizontálneho posúvania).
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`.
- 23 atribútov `onclick`/`onchange` v HTML bolo nahradených delegovaným poslucháčom (`data-act`); správanie nezmenené (overené: ponuka, vyhľadávanie, okno promptu, kopírovanie, jazyk, témy, právne okná).
- Počítadlá bočného panela (kategórie a podkategórie) teraz sledujú aktívne vyhľadávanie, takže zodpovedajú zobrazeným výsledkom; bez vyhľadávania zostávajú celkovými hodnotami (502 promptov, 62 kategórií, 162 podkategórií).
- V iných jazykoch ako angličtina sa zobrazuje preložená poznámka: rozhranie je preložené, ale texty promptov zostávajú v angličtine (preklad 502 promptov do 14 jazykov nebol vykonaný).
- `aside` pre darovaciu pilulku (axe: 0 porušení).
