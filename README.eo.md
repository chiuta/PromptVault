# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila (2.2.0). "Miaj prompt-oj" (aldoni / redakti / forigi / enporti-elporti JSON) ekzistas ekde 2.0.0 sub la nomo "Miaj ŝablonoj"; 2.1.0 renomas ĝin, aldonas videblan butonon "＋ Aldoni vian propran prompt-on" kaj simplan enporta formaton; 2.2.0 aldonas laŭvolajn kategoriojn kun filtrilo.

**Senrete:** jes. Ĉiuj prompt-oj kaj tekstoj estas ene de `index.html`; la paĝo faras neniujn retajn petojn (CSP `connect-src 'none'`). La servolaboristo (service worker, nur HTTPS) nur konservas la dosieron en la kaŝmemoro.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 pliaj

Senpaga biblioteko de AI-prompt-oj, en unu sola HTML-dosiero, kun serĉo, kategorioj kaj interfaco en 16 lingvoj.

**Retumebla apo:** https://chiuta.github.io/PromptVault/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

PromptVault estas biblioteko de prompt-oj por iloj de artefarita inteligento, organizita laŭ kategorioj (verkado, merkatiko, video kaj sono, dezajno, programado ktp.). Laŭ la paĝo "Pri" de la apo, ĝi enhavas pli ol 500 prompt-ojn en 62 kategorioj. Ĉio estas unu sola dosiero `index.html`, sen konto kaj sen pago; la prompt-o estas kopiata per unu alklako kaj algluata en vian preferatan AI-ilon.

## Funkcioj

- Serĉo inter la prompt-oj, kun la ŝparvojo **Ctrl+K** (aŭ Cmd+K) por movi la kursoron al la serĉa kampo.
- Navigado per kategorioj kaj subkategorioj, en flanka panelo (sur mallarĝaj ekranoj ĝi malfermiĝas per la butono ☰).
- Ordigo: "Defaŭlta", "A→Z", "Z→A".
- **Plenigo de [PLACEHOLDER]** en la prompt-fenestro: ĉiuj 502 prompt-oj enhavas lokojn kiel `[TOPIC]`; la panelo "Plenigu la malplenojn" generas kampon por ĉiu el ili, la antaŭrigardo ĝisdatiĝas viva, kaj "Kopii prompt-on" kopias la plenigitan tekston (la valoroj estas konservataj nenie).
- **Respondo en la interfaca lingvo** (lingvoj ≠ la angla): opcio en la prompt-fenestro, kiu aldonas ĉe la fino la frazon "Please write your answer in <language>."; la prompt-o mem restas en la angla. La novaj tekstoj estas tradukitaj en la 16 lingvojn.
- Butono **Kopii prompt-on** en la detala fenestro de ĉiu prompt-o, plus butono **Kopii** sur la karto.
- Hela / malhela etoso (butono ☀️ Hela / 🌙 Malhela); je la unua lanĉo ĝi sekvas la sisteman preferon.
- 16 interfacaj lingvoj: angla, rumana, hispana, franca, germana, itala, portugala, nederlanda, pola, rusa, araba, ĉina, japana, korea, turka, hungara.
- Flanka panelo larĝo-ŝanĝebla per trenado aŭ per la sagoklavoj maldekstren/dekstren, Home kaj End kiam la tenilo havas fokuson.
- **Favoratoj**: la butono ☆ sur la karto aŭ "☆ Konservi en favoratoj" en la prompt-fenestro markas prompt-on; la elemento "★ Favoratoj" en la flanka panelo (kun nombrilo) listigas ilin. La listo estas konservata nur en ĉi tiu retumilo (`promptvault.fav`), en 16 lingvoj.
- **Miaj ŝablonoj (2.0)**: ŝablonoj kun variabloj `{{name}}` / `{{name|default}}`, kreitaj de nulo aŭ el iu ajn prompt-o de la biblioteko ("Konservi kiel ŝablonon"). Ĉiu konservo estas versio kun noto; la historio subtenas liniodiferencon kun la redaktilo kaj restarigon. **Loka A/B-testo**: elektu du versiojn, vidu ambaŭ plenigitajn per la samaj valoroj plus la diferencon, kaj registru kiu funkciis pli bone en via AI-ilo (nenio estas sendata). Elporto/enporto de JSON (`promptvault.tpl`; la novaj interfacaj ĉenoj ekzistas en la angla kaj la rumana, aliaj lingvoj reuzas la anglan).
- Informaj fenestroj: Privateco, Kondiĉoj, Konservado, Pri; butono **Restarigi** por forviŝi konservitajn preferojn (kaj favoratojn, post konfirmo).
- Provas registriĝi kiel PWA (manifesto kaj servolaboristo generitaj per kodo, nur tra sekuraj konektoj / HTTPS).

## Gvidilo por uzantoj

1. Malfermu la paĝon (aŭ la dosieron `index.html` loke).
2. Elektu la lingvon el la listo "Lingvo" en la flanka breto.
3. Elektu kategorion el la flanka breto aŭ premu **Ctrl+K** kaj tajpu ŝlosilvorton en la serĉa kampo.
4. Laŭvole, ŝanĝu la ordon per la listo "Ordigi".
5. Alklaku karton por malfermi la plenan prompt-on; premu **Kopii prompt-on** por kopii ĝin al la tondejo. Se la retumilo blokas la kopiadon, la apo petas, ke vi elektu kaj kopiu mane.
6. Fermu la fenestron per **Fermi**, per ✕ aŭ per **Esc**.
7. Por forviŝi konservitajn agordojn (etoso, panela larĝo, lingvo, favoratoj), premu **Restarigi** en la piedo.

## Miaj propraj prompt-oj (aldoni, redakti, forigi, enporti / elporti)

La flanka panelo havas **"Miaj prompt-oj kaj ŝablonoj"** (kun nombrilo) kaj butonon **"＋ Aldoni vian propran prompt-on"** (la funkcio ekzistis ekde 2.0.0 kiel "Miaj ŝablonoj"; la tekstoj de ĉi tiu sekcio ekzistas en la angla kaj la rumana, aliaj lingvoj montras la anglan).

- **Aldoni:** la butono malfermas redaktilon kun nomo kaj teksto. Variabloj estas laŭvolaj: `{{name}}` aŭ `{{name|default}}` kreas kampojn kaj vivan antaŭrigardon; prompt-o sen variabloj funkcias kiel simpla prompt-o. Ĉiu prompt-o de la biblioteko ankaŭ povas esti kopiita per "Konservi kiel ŝablonon".
- **Redakti:** "Konservi version" konservas novan version kun laŭvola noto; versia historio kun liniodiferenco, restarigo, forigo de versio, kaj loka A/B-komparo inter du versioj. La nomo estas konservata dum vi tajpas.
- **Forigi:** "Forigi ŝablonon" (kun konfirmo) forigas la prompt-on kun ĉiuj ĝiaj versioj kaj testoj.
- **Elporti:** "Elporti miajn prompt-ojn (JSON)" konservas `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Enporti:** "Enporti prompt-ojn (JSON)" akceptas (1) tiun dosieron (la prompt-oj estas aldonataj kiel kopioj, kiel antaŭe) aŭ (2) **simplan mane skribitan formaton**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` aŭ `{"prompts":[…]}`; la ŝlosiloj `title` / `prompt` estas akceptataj kiel aliasoj, `note` estas laŭvola. En la simpla formato, eroj kun sama nomo kaj teksto kiel jam ekzistanta prompt-o estas preterlasataj (reenporto de la sama dosiero ne duobligas). Limo: 200 prompt-oj, 20 000 signoj ĉiu, dosieroj ĝis 5 MB.
- Ĉio restas en `localStorage` (`promptvault.tpl`), nenio estas sendata ien ajn. En PromptVault ne ekzistas **API-ŝlosiloj**, do la pasvorta ĉifrado aldonita al la AI-apoj ne necesas ĉi tie.
- Testoj: `node tests/own-prompts.test.mjs` (aldoni, redakti, forigi, elporti, ambaŭ enportaj formatoj, nevalidaj dosieroj, persisto, 360 px) kaj `node tests/templates.test.mjs`.

**Kategorioj (ekde 2.2.0, laŭvolaj):** ĉiu prompt-o povas havi kategorion (mallonga libera teksta etikedo, ĝis 40 signoj; sugestoj venas el la kategorioj, kiujn vi jam uzas). Kiam ekzistas almenaŭ unu kategorio, filtrilo aperas super la listo de prompt-oj. La elporta formato konservas la kategorion (kampo `cat`); la simpla enporta formato akceptas `category` aŭ `cat`. Pli malnovaj prompt-oj sen kategorio daŭre funkcias. La tekstoj ekzistas en la angla kaj la rumana (aliaj lingvoj montras la anglan). Testo: `node tests/categories.test.mjs`.

## Privateco kaj reto

- **Loka konservado (localStorage):** kvar ŝlosiloj, `promptvault.theme` (etoso), `promptvault.sw` (larĝo de la flanka panelo), `promptvault.lang` (lingvo) kaj `promptvault.fav` (listo de favorataj titoloj). Neniuj kuketoj estas uzataj. La datumoj ne forlasas la aparaton.
- **Reto:** la kodo de la apo enhavas neniujn petojn al triaj serviloj, nek skriptojn, tiparojn aŭ bildojn ŝargatajn de ekstere. La ligiloj en la apo (Buy Me a Coffee, alexio.tf, GitHub) malfermiĝas nur se vi alklakas ilin.
- La loke generita servolaboristo kaptas GET-petojn al la sama origino kaj konservas ilin en la kaŝmemoro por posta reuzo; ĝi ne kontaktas aliajn gastigantojn.
- La apo enhavas nek analizilojn nek telemetrion.

## Limigoj kaj malgarantio

La prompt-oj estas ŝablonoj, ne konsiloj. La kategorioj sano, mensa sano, medicino, juro, kontado/impostoj, investado/komerco kaj asekuro estas strikte informaj kaj ne anstataŭas fakulon; rezultoj generitaj de AI devas esti kontrolitaj. Noto pri tio estas montrata en la piedo de la flanka panelo (en la angla).

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. Ĉiuj prompt-oj, tekstoj kaj lingvoj estas en la dosiero, do ĝi funkcias sen interreto. La funkcio PWA/servolaboristo postulas servadon per HTTPS (ĝi ne funkcias kiam malfermita kiel loka dosiero); eksteraj ligiloj postulas interreton.

## Licenco

MIT — vidu la dosieron LICENSE.

La tekstoj "Pri" kaj "Kondiĉoj" en la interfaco (ĉiuj 16 lingvoj) nun indikas la saman licencon, MIT.

## Revizio

Revizio: 2026-10-10 — la asertoj pri reto/konservado en la README kongruas kun la kodo (la sola `fetch` estas en la loke generita servolaboristo, por la sama origino; CSP `connect-src 'none'`). La licenco sur la paĝo estis unuformigita en ĉiuj lingvoj (2026-10-11; nuntempe MIT); la noto de malgarantio en la piedo nun estas tradukita en la 15 lingvojn.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Angla resumo

PromptVault estas unu-dosiera, klient-flanka biblioteko de AI-prompt-oj (500+ en 62 kategorioj laŭ ĝia paĝo Pri) kun serĉo (Ctrl+K), ordigo, kopiado per unu alklako, hela/malhela etoso kaj 16 interfacaj lingvoj. Ĝi konservas en localStorage nur la etoson, la larĝon de la flanka breto, la lingvon kaj vian liston de favoratoj kaj ŝargas neniujn rimedojn de triaj partioj; eksteraj ligiloj malfermiĝas nur per alklako. Funkcias senrete post elŝuto; la laŭvola PWA-funkcio postulas HTTPS. Licencita MIT.

## Historio / Ŝanĝolisto

### 1.2.7 — 2026-10-23

- La ŝlosiloj de loka konservado nun uzas la prefikson `promptvault.` (`FFF.store.migrate` ĉe lanĉo, antaŭ iu ajn legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj rezervkopioj `.fff.json` ankoraŭ povas esti enportataj.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; tuŝcelaj areoj kaj teksta grandeco korektitaj.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.2.3 — 2026-10-22: Vera `sw.js` + manifesto + piktogramoj (la nevalida servolaboristo blob: forigita, do la senreta ŝelo nun funkcias post la unua vizito); la kvar alvokoj alert()/confirm() estas anstataŭitaj per surpaĝaj avizoj kaj dialogo; la mankantaj tekstoj "kopiado malsukcesis" kaj "restarigi favoratojn" aldonitaj en la 8 lingvoj (la konfirmo antaŭe montris krudan ŝlosilon); teksto ≥ 12 px en poŝtelefono.

- 1.2.2 — 2026-10-22: **riparo**: la (ekranlegila) etikedo de la lingvoelektilo nun sekvas la elektitan lingvon.
### 1.2.1 — 2026-10-22
- Tradukriparoj: titoloj kaj etikedoj de prompt-oj nun estas tradukitaj en ro, fr, it, es, pt, de kaj hu (serĉo kaj ordigo funkcias en la elektita lingvo); alirebleco-etikedoj kaj la pretersalta ligilo sekvas la interfacan lingvon. La korpoj de prompt-oj restas en la angla intence (ili estas algluataj en AI-ilojn).

### 1.1.0 — 2026-10-14
- Rezervkopio kaj etikedado de datumoj (fff-kit).

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo

### 11 oktobro 2026
- Favoratoj (☆/★ sur la karto kaj en la prompt-fenestro, elemento "★ Favoratoj" kun nombrilo en la flanka panelo, persisto en `localStorage` sub `promptvault.fav`, 15 lingvoj); la politiko "Konservado" de la apo nun listigas ankaŭ `promptvault.fav` (anstataŭ "tri preferoj").
- Riparite: la tutapa stilo `aside` de la apo estis aplikata ankaŭ al la donaca pilolo (`#tf-donate`), kaŭzante la blankan rektangulon en la angulo de la ekrankopio kaj la detranĉitan butonon ✕; en poŝtelefono la pilolo povis esti ŝovita ekster la ekranon. La regulo de la pilolo nun restarigas la heredatajn ecojn.
- `screenshot.png` refreŝigita (1280×800, interfaco en la rumana).
- Prompt-fenestro: interaga plenigo de `[PLACEHOLDER]`-oj (kopiado kun la plenigitaj valoroj) kaj opcio "respondi en la interfaca lingvo", en 15 lingvoj; testita en Chromium (antaŭrigardo, tondejo, 360 px sen horizontala rulumo).
- CSP: `script-src` per SHA-256-haketo, sen `'unsafe-inline'`.
- La 23 atributoj `onclick`/`onchange` en la HTML estis anstataŭitaj per delegita aŭskultanto (`data-act`); konduto neŝanĝita (kontrolite: menuo, serĉo, prompt-fenestro, kopiado, lingvo, etosoj, juraj fenestroj).
- La nombriloj de la flanka panelo (kategorioj kaj subkategorioj) nun sekvas la aktivan serĉon, do ili kongruas kun la montrataj rezultoj; sen serĉo ili restas la sumoj (502 prompt-oj, 62 kategorioj, 162 subkategorioj).
- En lingvoj krom la angla aperas tradukita noto: la interfaco estas tradukita, sed la tekstoj de la prompt-oj restas en la angla (traduko de la 502 prompt-oj en 14 lingvojn ne estis farita).
- `aside` por la donaca pilolo (axe: 0 malobservoj).
