# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní (2.2.0). „Moje prompty“ (přidání / úprava / smazání / import-export JSON) existují od verze 2.0.0 pod názvem „Moje šablony“; verze 2.1.0 je přejmenovává, přidává viditelné tlačítko „＋ Přidat vlastní prompt“ a jednoduchý formát importu; verze 2.2.0 přidává volitelné kategorie s filtrem.

**Offline:** ano. Všechny prompty a texty jsou uvnitř `index.html`; stránka neprovádí žádné síťové požadavky (CSP `connect-src 'none'`). Service worker (pouze HTTPS) soubor jen ukládá do mezipaměti.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 dalších

Bezplatná knihovna promptů pro AI v jediném souboru HTML, s vyhledáváním, kategoriemi a rozhraním v 16 jazycích.

**Živá aplikace:** https://chiuta.github.io/PromptVault/

![Snímek obrazovky](screenshot.en.png)

## Co to je

PromptVault je knihovna promptů pro nástroje umělé inteligence, uspořádaná podle kategorií (psaní, marketing, video a audio, design, programování atd.). Podle stránky „O aplikaci“ obsahuje více než 500 promptů v 62 kategoriích. Vše je jediný soubor `index.html`, bez účtu a bez platby; prompt se zkopíruje jedním kliknutím a vloží do vašeho oblíbeného nástroje AI.

## Funkce

- Vyhledávání v promptech se zkratkou **Ctrl+K** (nebo Cmd+K), která přesune kurzor do pole vyhledávání.
- Navigace podle kategorií a podkategorií v postranním panelu (na úzkých obrazovkách se otevírá tlačítkem ☰).
- Řazení: „Výchozí“, „A→Z“, „Z→A“.
- **Vyplňování [PLACEHOLDER]** v okně promptu: všech 502 promptů obsahuje zástupné položky jako `[TOPIC]`; panel „Vyplňte prázdná místa“ vytvoří pole pro každou z nich, náhled se aktualizuje živě a „Kopírovat prompt“ zkopíruje vyplněný text (hodnoty se nikam neukládají).
- **Odpověď v jazyce rozhraní** (jazyky ≠ angličtina): volba v okně promptu, která na konec připojí větu „Please write your answer in <language>.“; samotný prompt zůstává v angličtině. Nové texty jsou přeloženy do 16 jazyků.
- Tlačítko **Kopírovat prompt** v detailním okně každého promptu a také tlačítko **Kopírovat** na kartě.
- Světlý / tmavý motiv (tlačítko ☀️ Světlý / 🌙 Tmavý); při prvním spuštění se řídí nastavením systému.
- 16 jazyků rozhraní: angličtina, rumunština, španělština, francouzština, němčina, italština, portugalština, nizozemština, polština, ruština, arabština, čínština, japonština, korejština, turečtina, maďarština.
- Postranní panel se dá měnit tažením nebo klávesami šipka vlevo/vpravo, Home a End, když má úchyt fokus.
- **Oblíbené**: tlačítko ☆ na kartě nebo „☆ Uložit do oblíbených“ v okně promptu označí prompt; položka „★ Oblíbené“ v postranním panelu (s počítadlem) je vypíše. Seznam se uchovává jen v tomto prohlížeči (`promptvault.fav`), v 16 jazycích.
- **Moje šablony (2.0)**: šablony s proměnnými `{{name}}` / `{{name|default}}`, vytvářené od nuly nebo z libovolného promptu knihovny („Uložit jako šablonu“). Každé uložení je verze s poznámkou; historie podporuje řádkový diff oproti editoru a obnovení. **Lokální A/B test**: vyberte dvě verze, zobrazí se obě vyplněné stejnými hodnotami spolu s diffem a zaznamenáte, která fungovala lépe ve vašem nástroji AI (nic se neodesílá). Export/import JSON (`promptvault.tpl`; nové texty rozhraní jsou v angličtině a rumunštině, ostatní jazyky se vracejí k angličtině).
- Informační okna: Soukromí, Podmínky, Úložiště, O aplikaci; tlačítko **Reset** pro smazání uložených předvoleb (a po potvrzení i oblíbených).
- Pokouší se zaregistrovat jako PWA (manifest a service worker generované z kódu, pouze přes zabezpečené připojení / HTTPS).

## Návod k použití

1. Otevřete stránku (nebo lokálně soubor `index.html`).
2. V seznamu „Jazyk“ v postranním panelu vyberte jazyk.
3. Vyberte kategorii v postranním panelu nebo stiskněte **Ctrl+K** a do pole vyhledávání napište klíčové slovo.
4. Volitelně změňte pořadí v seznamu „Řazení“.
5. Kliknutím na kartu otevřete celý prompt; stisknutím **Kopírovat prompt** jej zkopírujete do schránky. Pokud prohlížeč kopírování zablokuje, aplikace vás požádá, abyste text označili a zkopírovali ručně.
6. Okno zavřete tlačítkem **Zavřít**, symbolem ✕ nebo klávesou **Esc**.
7. Chcete-li smazat uložená nastavení (motiv, šířka panelu, jazyk, oblíbené), stiskněte **Reset** v patičce.

## Moje vlastní prompty (přidání, úprava, smazání, import / export)

Postranní panel obsahuje **„Moje prompty a šablony“** (s počítadlem) a tlačítko **„＋ Přidat vlastní prompt“** (funkce existovala od verze 2.0.0 jako „Moje šablony“; texty této sekce existují v angličtině a rumunštině, ostatní jazyky zobrazují angličtinu).

- **Přidání:** tlačítko otevře editor s názvem a textem. Proměnné jsou volitelné: `{{name}}` nebo `{{name|default}}` vytvoří pole a živý náhled; prompt bez proměnných funguje jako běžný prompt. Jakýkoli prompt z knihovny lze také zkopírovat pomocí „Uložit jako šablonu“.
- **Úprava:** „Uložit verzi“ uloží novou verzi s volitelnou poznámkou; historie verzí s řádkovým diffem, obnovení, smazání verze a lokální A/B porovnání dvou verzí. Název se ukládá při psaní.
- **Smazání:** „Smazat šablonu“ (s potvrzením) odstraní prompt se všemi jeho verzemi a testy.
- **Export:** „Exportovat moje prompty (JSON)“ uloží `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Importovat prompty (JSON)“ přijímá (1) tento soubor (prompty se přidají jako kopie, jako dříve) nebo (2) **jednoduchý ručně psaný formát**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` nebo `{"prompts":[…]}`; klíče `title` / `prompt` se přijímají jako aliasy, `note` je volitelný. V jednoduchém formátu se položky se stejným názvem a textem jako existující prompt přeskakují (opakovaný import téhož souboru nevytváří duplicity). Limit: 200 promptů, každý max. 20 000 znaků, soubory do 5 MB.
- Vše zůstává v `localStorage` (`promptvault.tpl`), nic se nikam neodesílá. V PromptVault **nejsou žádné klíče API**, takže šifrování heslem přidané do aplikací AI zde není potřeba.
- Testy: `node tests/own-prompts.test.mjs` (přidání, úprava, smazání, export, oba formáty importu, neplatné soubory, uchování dat, 360 px) a `node tests/templates.test.mjs`.

**Kategorie (od verze 2.2.0, volitelné):** každý prompt může mít kategorii (krátký volný textový štítek, nejvýše 40 znaků; návrhy pocházejí z kategorií, které už používáte). Pokud existuje alespoň jedna kategorie, nad seznamem promptů se objeví filtr. Formát exportu kategorii uchovává (pole `cat`); jednoduchý formát importu přijímá `category` nebo `cat`. Starší prompty bez kategorie fungují dál. Texty existují v angličtině a rumunštině (ostatní jazyky zobrazují angličtinu). Test: `node tests/categories.test.mjs`.

## Soukromí a síť

- **Lokální úložiště (localStorage):** čtyři klíče, `promptvault.theme` (motiv), `promptvault.sw` (šířka postranního panelu), `promptvault.lang` (jazyk) a `promptvault.fav` (seznam oblíbených názvů). Nepoužívají se žádné cookies. Data neopouštějí zařízení.
- **Síť:** kód aplikace neobsahuje žádné požadavky na servery třetích stran, ani skripty, písma či obrázky načítané zvenčí. Odkazy v aplikaci (Buy Me a Coffee, alexio.tf, GitHub) se otevřou, jen pokud na ně kliknete.
- Lokálně generovaný service worker zachytává požadavky GET na stejný původ a ukládá je do mezipaměti pro pozdější použití; nekontaktuje jiné hostitele.
- Aplikace neobsahuje žádnou analytiku ani telemetrii.

## Omezení a zřeknutí se odpovědnosti

Prompty jsou šablony, nikoli rady. Kategorie zdraví, duševní zdraví, medicína, právo, účetnictví/daně, investování/obchodování a pojištění jsou striktně informativní a nenahrazují odborníka; výsledky generované AI je třeba ověřovat. Upozornění tohoto znění se zobrazuje v patičce postranního panelu (v angličtině).

## Lokální použití / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Všechny prompty, texty a jazyky jsou v souboru, takže funguje bez internetu. Funkce PWA/service worker vyžaduje poskytování přes HTTPS (při otevření jako lokální soubor nefunguje); externí odkazy vyžadují internet.

## Licence

MIT — viz soubor LICENSE.

Texty „O aplikaci“ a „Podmínky“ v rozhraní (všech 16 jazyků) nyní uvádějí stejnou licenci, MIT.

## Audit

Audit: 2026-10-10 — tvrzení o síti/úložišti v README odpovídají kódu (jediný `fetch` je v lokálně generovaném service workeru, pro stejný původ; CSP `connect-src 'none'`). Licence na stránce byla sjednocena ve všech jazycích (2026-10-11; aktuálně MIT); upozornění v patičce je nyní přeloženo do 15 jazyků.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí v angličtině

PromptVault je klientská knihovna promptů pro AI v jediném souboru (podle stránky O aplikaci přes 500 promptů v 62 kategoriích) s vyhledáváním (Ctrl+K), řazením, kopírováním jedním kliknutím, světlým/tmavým motivem a 16 jazyky rozhraní. V localStorage ukládá pouze motiv, šířku postranního panelu, jazyk a váš seznam oblíbených a nenačítá žádné zdroje třetích stran; externí odkazy se otevřou jen po kliknutí. Po stažení funguje offline; volitelná funkce PWA vyžaduje HTTPS. Licence MIT.

## Historie / Seznam změn

### 1.2.7 — 2026-10-23

- Klíče lokálního úložiště nyní používají předponu `promptvault.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze stále importovat.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle a velikost textu opraveny.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.2.3 — 2026-10-22: Skutečný `sw.js` + manifest + ikony (neplatný service worker typu blob: odstraněn, takže offline shell nyní funguje po první návštěvě); čtyři volání alert()/confirm() nahrazena oznámeními na stránce a dialogem; chybějící texty „kopírování selhalo“ a „obnovit oblíbené“ doplněny v 8 jazycích (potvrzení dříve zobrazovalo surový klíč); text ≥ 12 px na mobilu.

- 1.2.2 — 2026-10-22: **oprava**: popisek (pro čtečky obrazovky) výběru jazyka nyní následuje zvolený jazyk.
### 1.2.1 — 2026-10-22
- Opravy překladů: názvy a štítky promptů jsou nyní přeloženy v ro, fr, it, es, pt, de a hu (vyhledávání a řazení fungují ve zvoleném jazyce); popisky přístupnosti a odkaz pro přeskočení následují jazyk rozhraní. Texty promptů zůstávají záměrně v angličtině (vkládají se do nástrojů AI).

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026
- Oblíbené (☆/★ na kartě a v okně promptu, položka „★ Oblíbené“ s počítadlem v postranním panelu, uchování v `localStorage` pod `promptvault.fav`, 15 jazyků); zásady „Úložiště“ aplikace nyní uvádějí také `promptvault.fav` (místo „tří předvoleb“).
- Opraveno: globální styl `aside` aplikace se používal i na plovoucí tlačítko pro dary (`#tf-donate`), což způsobovalo bílý obdélník v rohu snímku obrazovky a oříznuté tlačítko ✕; na mobilu mohlo být tlačítko vytlačeno mimo obrazovku. Pravidlo pro tlačítko nyní resetuje zděděné vlastnosti.
- `screenshot.png` obnoven (1280×800, rozhraní v rumunštině).
- Okno promptu: interaktivní vyplňování `[PLACEHOLDER]` (kopírování s vyplněnými hodnotami) a volba „odpověď v jazyce rozhraní“, v 15 jazycích; testováno v Chromiu (náhled, schránka, 360 px bez vodorovného posuvníku).
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`.
- 23 atributů `onclick`/`onchange` v HTML bylo nahrazeno delegovaným posluchačem (`data-act`); chování beze změny (ověřeno: nabídka, vyhledávání, okno promptu, kopírování, jazyk, motivy, právní okna).
- Počítadla v postranním panelu (kategorie a podkategorie) nyní sledují aktivní vyhledávání, takže odpovídají zobrazeným výsledkům; bez vyhledávání zůstávají součty (502 promptů, 62 kategorií, 162 podkategorií).
- V jiných jazycích než angličtině se zobrazuje přeložená poznámka: rozhraní je přeloženo, ale texty promptů zůstávají v angličtině (překlad 502 promptů do 14 jazyků nebyl proveden).
- `aside` pro plovoucí tlačítko pro dary (axe: 0 porušení).
