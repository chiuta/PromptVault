# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipen:** 2026-11-22

**Statusi:** stabilo (2.2.0). „Mure prompturi” (thol / ćhin / našavel / import-export JSON) si katar 2.0.0 tele o anav „Mure šabloni”; 2.1.0 les nevo anav, thol jekh dikhlo buton „＋ Thol ćhi tut prompt” thaj jekh sasto formato vaś import; 2.2.0 thol kategoriji save naj zuralo te san, la filtrosa.

**Offline:** ha. Sa o prompturi thaj o lila si andi `index.html`; e pagina na kerel ni jekh rodipen ando rrjeti (CSP `connect-src 'none'`). O service worker (numa HTTPS) numa rakhel o fajlo ando cache.

Čhiba e interfaćosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 aver

Jekh biplaćako bibliotekha prompturenqiri vaś AI, andi jekh HTML fajlo, la rodipnaosa, kategorijenca thaj interfaćo ande 16 čhiba.

**Dživdi aplikacia:** https://chiuta.github.io/PromptVault/

![Dikhipen e ekranosqo](screenshot.en.png)

## So si

PromptVault si jekh biblioteka prompturenqiri vaś instrumentura e artificialone inteligencaqe, rodime pe kategoriji (ćhindo, marketingo, video thaj audio, dizajno, programipen thaj aver). Pal i pagina „Pal i aplikacia” e aplikaciaqi, si les maj but sar 500 prompturi ande 62 kategoriji. Sa si andi jekh fajlo `index.html`, bi konto thaj bi pláćako; o prompto kopirimen pe jekh klik thaj thovel ando AI instrumento savo kamesqe.

## Funkcie

- Rodipen maškar o prompturi, la ščipkea **Ctrl+K** (vaj Cmd+K) te źal o kursori ando kanro e rodipnaqo.
- Navigacia pal kategoriji thaj podkategoriji, ando jekh rigutno panel (pe tikne ekrani putrel pe buton ☰).
- Rodipen: „Sar si”, „A→Z”, „Z→A”.
- **Pherdipen e [PLACEHOLDER]-urengo** ando prozoro e promptosqo: sa o 502 prompturi si len pozicii sar `[TOPIC]`; o panel „Pherav e phandle” kerel jekh kanro vaś sakone, o dikhipen angle neveste dživdes, thaj „Kopiri prompto” kopirinel o pherdo lil (e valorsa na ćhuden nikaj).
- **Jeno ando čhib e interfaćosqi** (čhiba ≠ English): jekh opcia ando prozoro e promptosqo savi thol ando agor i fraza „Please write your answer in <language>.”; o prompto korkoro ačhel pe English. O neve lila si ćhivde ande 16 čhiba.
- Buton **Kopiri prompto** ando prozoro e detaliurengo vaś sakoneste prompto, thaj jekh buton **Kopiri** pe kartela.
- Tema ćeri / kali (buton ☀️ Ćeri / 🌙 Kali); ando angluno puterdipen džal pal o sistemo.
- 16 čhiba e interfaćosqe: English, Romanes, Spanisko, Francuzitko, Nemćitko, Italiako, Portugalitko, Olandzitko, Poljako, Rusitko, Arabitko, Činezitko, Japonitko, Koreanitko, Turćitko, Ungritko.
- O rigutno panel šaj te barjarel vaj te tikjarel ćhuteske vaj le shipkenca e kerestarune/dešutne, Home thaj End kana o kapo si ande fokus.
- **Kamle**: o buton ☆ pe kartela vaj „☆ Rakh ando kamle” ando prozoro e promptosqo markinel jekh prompto; o element „★ Kamle” ando rigutno panel (la numaratorea) sikavel len. O lista ačhel numa ande custi browser (`promptvault.fav`), ande 16 čhiba.
- **Mure šabloni (2.0)**: šabloni le variabilenca `{{name}}` / `{{name|default}}`, kerde katar o zero vaj katar sako prompto e bibliotekhatar („Rakh sar šablono”). Sako rakhipen si jekh versia jekha ramomosa; i istoria dikhel diff pe rindura le editorosa thaj sasto-anipen. **Lokalno A/B test**: lel duj versii, dikh len ale duj pherde le ke valorenca, thaj o diff, thaj ramo savo ćerdja maj mištes ando AI instrumento (ništi na bičhalel). Export/import JSON (`promptvault.tpl`; o neve lila e interfaćosqe si pe English thaj Romanes, aver čhiba džan pe English).
- Prozora informaciengere: Privatnost, Termeni, Rakhipen, Pal i aplikacia; jekh buton **Reset** te šuvľarel e rakhle ćhidimata (thaj e kamlen, palo ašarelipen).
- Probalinel te registririnel pes sar PWA (manifest thaj service worker kerde katar o kodo, numa pe sigurno putripen / HTTPS).

## Ghidipen e xasnaristesqo

1. Putar i pagina (vaj o fajlo `index.html` lokalno).
2. Alos i čhib katar i lista „Čhib” ando rigutno panel.
3. Alos jekh kategoria katar o rigutno panel vaj dab **Ctrl+K** thaj ramo jekh lav ando kanro e rodipnaqo.
4. Te kames, ruldes o rodipen e listasa „Rodipen”.
5. Klikin pe jekh kartela te putres o sasto prompto; dab **Kopiri prompto** te kopirines les ando clipboard. Te o browseri phandlel i kopia, i aplikacia mangel te alosares thaj te kopirines duvares.
6. Phanda o prozoro le **Phanda**, le ✕ vaj le **Esc**.
7. Te šuvľares e rakhle sazipnaske (tema, bari e panelosqi, čhib, kamle), dab **Reset** tele ando futer.

## Mure korkore prompturi (thol, ćhin, našavel, import / export)

Ando rigutno panel si **„Mure prompturi thaj šabloni”** (numaratori) thaj jekh buton **„＋ Thol ćhi tut prompto”** (i funkcia sas katar 2.0.0 sar „Mure šabloni”; o lila e kala sekciaqe si pe English thaj Romanes, aver čhiba sikaven English).

- **Thol:** o buton putrel jekh editoro anavesa thaj lilesa. O variabile naj zuralo: `{{name}}` vaj `{{name|default}}` keren kanre thaj dikhipen angle dživdes; jekh prompto bi variabile kerel buti sar jekh sasto prompto. Sako prompto e bibliotekhatar šaj te kopirinel pes thaj „Rakh sar šablono”.
- **Ćhin:** „Rakh versia” rakhel jekh nevi versia jekha naj-zuralo ramomosa; istoria e versiengiri le diff pe rindura, sasto-anipen, našavipen e versiaqo, thaj jekh lokalno A/B paruvipen maškar duj versii. O anav rakhel pes sar ramosares.
- **Našav:** „Našav o šablono” (palo ašarelipen) našavel o prompto le sa lesqe versiencar thaj testencar.
- **Export:** „Export mure prompturi (JSON)” rakhel `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Import prompturi (JSON)” lel (1) kodo fajlo (o prompturi thon pes sar kopii, sar angleder) vaj (2) jekh **sasto formato ramome vastesa**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` vaj `{"prompts":[…]}`; o ćavi `title` / `prompt` len pes sar aver anava, `note` naj zuralo. Ando sasto formato, e elementa le lesqe anavesa thaj lilesa sar jekh prompto so si, na len pes (te importires pale o isto fajlo na kerel duplikatura). Limito: 200 prompturi, 20 000 karakteri sakone, fajlura dži ki 5 MB.
- Sa ačhel ando `localStorage` (`promptvault.tpl`), ništi na bičhalel pes nikaj. Ando PromptVault **naj API ćavi**, andaj kodo i kriptacia le parolaja thodi ando AI aplikacie na trubul adaj.
- Testura: `node tests/own-prompts.test.mjs` (thol, ćhin, našav, export, o duj formati vaś import, nasvale fajlura, rakhipen, 360 px) thaj `node tests/templates.test.mjs`.

**Kategoriji (katar 2.2.0, naj zuralo):** sako prompto šaj te avel les jekh kategoria (jekh tikno liberalo lil, dži ki 40 karakteri; i sugestie aven katar e kategoriji save si tu len dži akana). Kana si te na sas jekh kategoria, ange pe opral e lista e prompturengiri jekh filtro. O formato e exportosqo rakhel i kategoria (o kanro `cat`); o sasto formato vaś import lel `category` vaj `cat`. O purane prompturi bi kategoria kamen te kerel buti. O lila si pe English thaj Romanes (aver čhiba sikaven English). Test: `node tests/categories.test.mjs`.

## Privatnost thaj rrjeti

- **Lokalno rakhipen (localStorage):** štar ćavi, `promptvault.theme` (tema), `promptvault.sw` (bari e rigutne panelosqi), `promptvault.lang` (čhib) thaj `promptvault.fav` (lista e kamle titlurengiri). Na si ćhudine cookies. O datumura na džan katar o aparato.
- **Rrjeti:** o kodo e aplikaciaqo na si les rodipena ke aver serverura, ni scripturi, fontura vaj imaži ankalde andar avri. O linkura ando aplikacia (Buy Me a Coffee, alexio.tf, GitHub) putren numa te klikines pe lende.
- O service worker kerdo lokalno phandlel o GET rodipena ke o isto origin thaj rakhel len ando cache vaś pale-xasnaripen; na kontaktinel aver hostura.
- I aplikacia naj la ni analitika, ni telemetria.

## Limitura thaj phenipen

O prompturi si šabloni, na ni ćhi ghinava. O kategoriji sastipen, mentalo sastipen, medicina, ligo, kontabilitato/taksi, investicie/trejding thaj asiguripen si strikto informativne thaj na paruven jekh specialisto; o rezultati kerde le AI-esa trubun te verifikirinen pes. Jekh nota vaś kava sikavel pes ando futer e rigutne panelosqo (pe English).

## Lokalno / offline xasnaripen

Tele-ćhuv `index.html` thaj putar les ando browseri. Sa o prompturi, o lila thaj o čhiba si ando fajlo, ande kodo kerel buti bi internetosqo. I funkcia PWA/service worker mangel te dines les pe HTTPS (na kerel buti kana si putrdo sar lokalno fajlo); o avrutne linkura mangen internet.

## Licenca

MIT — dik o fajlo LICENSE.

O lila „Pal i aplikacia” thaj „Termeni” ando interfaćo (sa o 16 čhiba) sikaven akana i ista licenca, MIT.

## Audit

Audit: 2026-10-10 — o phenipena pal rrjeti/rakhipen ando README si sar o kodo (o jekhto `fetch` si ando service worker kerdo lokalno, vaś o isto origin; CSP `connect-src 'none'`). I licenca pe pagina sas jekhetani ande sa o čhiba (2026-10-11; akana MIT); i nota e futerosqi si akana ćhivdi ande 15 čhiba.

## Autoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumato pe English

PromptVault si jekh bibliotekha prompturenqiri vaś AI, andi jekh fajlo, tele-klienti (500+ ande 62 kategoriji pal i pagina „Pal i aplikacia”) la rodipnaosa (Ctrl+K), rodipnaosa, kopia pe jekh klik, tema ćeri/kali thaj 16 čhiba e interfaćosqe. Rakhel numa i tema, i bari e rigutne panelosqi, i čhib thaj i lista e tire kamlengiri ando localStorage thaj na tel-ćhuvel ni jekh resurso e trito rigatar; o avrutne linkura putren numa pe klik. Kerel buti offline te si tele-ćhido; i naj zuralo funkcia PWA mangel HTTPS. Licenca MIT.

## Istoria / Lista e paruvipnengiri

### 1.2.7 — 2026-10-23

- O ćavi e lokale rakhipnaske si len akana o prefiksi `promptvault.` (`FFF.store.migrate` ando startu, angle sako ćhitipen): o datumura so si ačhen korkoro, thaj o purane rezervne kopii `.fff.json` šaj te importirinen pes dživdes.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: ciljura tactile thaj minimalo bari e lilesqi; ciljura tactile thaj bari e lilesqi thode ando drom.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracie, arakhipen pal clickjacking
- 1.2.3 — 2026-10-22: Čačo `sw.js` + manifest + ikoni (o nasvalo service worker blob: ankalo avri, vaj o offline shell kerel akana buti palo angluno aviben); o štar vikharipena alert()/confirm() si ćhivde le pagina-ande ćhitipenca thaj jekh dialogo; o lila so našti sas „kopia našti” thaj „reset kamle” si thode ande 8 čhiba (o ašarelipen sikavelas jekh ćavo bi paruvipen); lil ≥ 12 px pe mobil.

- 1.2.2 — 2026-10-22: **thodipen**: o etiketa (vaś ekranosqe čitiste) e alosaripnaqi e čhibaqi džal akana palal i alosardi čhib.
### 1.2.1 — 2026-10-22
- Thodipena e traducisqe: o titluri thaj o tagi e prompturengere si akana ćhivde ande ro, fr, it, es, pt, de thaj hu (o rodipen thaj o rodipen kerel buti ande alosardi čhib); o etiketi e dostupnostiaqe thaj o skip link džan palal i čhib e interfaćosqi. O trupura e prompturengere ačhen pe English ćaćipnasa (si thode ando AI instrumentura).

### 1.1.0 — 2026-10-14
- Rezerva thaj etiketirimen e datumurengo (fff-kit).

### 12 oktombro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data e ultime nevipnaqi sikavel pes ando aplikacia

### 11 oktombro 2026
- Kamle (☆/★ pe kartela thaj ando prozoro e promptosqo, element „★ Kamle” le numaratorea ando rigutno panel, rakhipen ando `localStorage` tele `promptvault.fav`, 15 čhiba); i politika „Rakhipen” e aplikaciaqi akana ramolo ande lista thaj `promptvault.fav` (na „trin sazipna”).
- Thodo: o globalno stilo `aside` e aplikaciaqo sas thodo thaj pe pilula e donaciaqi (`#tf-donate`), so kerdja o parno četvorouglo ando koltuki e skrinšotosqo thaj o buton ✕ ćhindo; pe mobil i pilula šaj sas te ćhudel pes avri katar o ekrani. I regula e pilulaqi akana šuvľarel e ćhuteskere vlastnosti.
- `screenshot.png` neviarđo (1280×800, interfaćo pe Romanes).
- Prozoro e promptosqo: interaktivno pherdipen e `[PLACEHOLDER]`-urengo (kopia e pherde valorenca) thaj opcia „jeno ando čhib e interfaćosqi”, ande 15 čhiba; probalino ando Chromium (dikhipen angle, clipboard, 360 px bi horizontalno skrolo).
- CSP: `script-src` pe SHA-256 hash, bi `'unsafe-inline'`.
- O 23 atributa `onclick`/`onchange` ando HTML si ćhivde le delegirimen slušatelosa (`data-act`); o ćerdipen na paruvdilo (verifikirimen: meni, rodipen, prozoro e promptosqo, kopia, čhib, temi, pravne prozora).
- O numaratora e rigutne panelosqe (kategoriji thaj podkategoriji) džan akana palal o aktivno rodipen, vaj si sar o sikavde rezultati; bi rodipen ačhen o totali (502 prompturi, 62 kategoriji, 162 podkategoriji).
- Ande čhiba avera sar English sikavel pes jekh ćhivdi nota: o interfaćo si ćhivdo, ali o lila e prompturengere ačhen pe English (o ćhipen e 502 prompturengo ande 14 čhiba na si kerdo).
- `aside` vaś i pilula e donaciaqi (axe: 0 narušipena).
