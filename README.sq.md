# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22.11.2026

**Statusi:** i qëndrueshëm (2.2.0). „Promptet e mia“ (shtim / ndryshim / fshirje / import-eksport JSON) ekzistojnë që nga 2.0.0 me emrin „Shabllonet e mia“; 2.1.0 e riemërton, shton një buton të dukshëm „＋ Shto promptin tënd“ dhe një format të thjeshtë importimi; 2.2.0 shton kategori opsionale me filtër.

**Pa internet (offline):** po. Të gjitha promptet dhe tekstet janë brenda `index.html`; faqja nuk bën asnjë kërkesë rrjeti (CSP `connect-src 'none'`). Service worker-i (vetëm HTTPS) thjesht e ruan skedarin në cache.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 të tjera

Një bibliotekë falas promptesh për AI, në një skedar të vetëm HTML, me kërkim, kategori dhe ndërfaqe në 16 gjuhë.

**Aplikacioni live:** https://chiuta.github.io/PromptVault/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

PromptVault është një bibliotekë promptesh për mjetet e inteligjencës artificiale, e organizuar sipas kategorive (shkrim, marketing, video dhe audio, dizajn, programim etj.). Sipas faqes „Rreth“ të aplikacionit, përmban mbi 500 prompte në 62 kategori. Gjithçka është një skedar i vetëm `index.html`, pa llogari dhe pa pagesë; prompti kopjohet me një klik dhe ngjitet në mjetin tuaj të preferuar AI.

## Veçoritë

- Kërkim në prompte, me shkurtoren **Ctrl+K** (ose Cmd+K) për ta çuar kursorin te fusha e kërkimit.
- Navigim sipas kategorive dhe nënkategorive, në një panel anësor (në ekranet e ngushta hapet me butonin ☰).
- Renditje: „Parazgjedhur“, „A→Z“, „Z→A“.
- **Plotësimi i [PLACEHOLDER]** në dritaren e promptit: të 502 promptet përmbajnë vende të lira si `[TOPIC]`; paneli „Plotëso vendet bosh“ krijon një fushë për secilin, pamja paraprake përditësohet drejtpërdrejt, dhe „Kopjo promptin“ kopjon tekstin e plotësuar (vlerat nuk ruhen askund).
- **Përgjigje në gjuhën e ndërfaqes** (gjuhë ≠ anglisht): një opsion në dritaren e promptit që shton në fund fjalinë „Please write your answer in <language>.“; vetë prompti mbetet në anglisht. Tekstet e reja janë përkthyer në 16 gjuhë.
- Butoni **Kopjo promptin** në dritaren e detajeve të çdo prompti, plus një buton **Kopjo** në kartë.
- Temë e çelët / e errët (butoni ☀️ E çelët / 🌙 E errët); në ekzekutimin e parë ndjek preferencën e sistemit.
- 16 gjuhë të ndërfaqes: anglisht, rumanisht, spanjisht, frëngjisht, gjermanisht, italisht, portugalisht, holandisht, polonisht, rusisht, arabisht, kinezisht, japonisht, koreanisht, turqisht, hungarisht.
- Paneli anësor mund të ndryshohet në përmasa duke e tërhequr ose me tastet shigjeta majtas/djathtas, Home dhe End kur doreza ka fokusin.
- **Të preferuarat**: butoni ☆ në kartë ose „☆ Ruaj te të preferuarat“ në dritaren e promptit shënon një prompt; zëri „★ Të preferuarat“ në panelin anësor (me numërues) i liston. Lista ruhet vetëm në këtë shfletues (`promptvault.fav`), në 16 gjuhë.
- **Shabllonet e mia (2.0)**: shabllone me ndryshore `{{name}}` / `{{name|default}}`, të krijuara nga e para ose nga çdo prompt i bibliotekës („Ruaj si shabllon“). Çdo ruajtje është një version me shënim; historiku mbështet diferencë rreshtash (diff) me redaktuesin dhe rikthim. **Test A/B lokal**: zgjidhni dy versione, shihni të dyja të plotësuara me të njëjtat vlera plus diferencën, dhe regjistroni cili funksionoi më mirë në mjetin tuaj AI (asgjë nuk dërgohet). Eksport/import JSON (`promptvault.tpl`; vargjet e reja të ndërfaqes janë në anglisht dhe rumanisht, gjuhët e tjera kalojnë te anglishtja).
- Dritare informuese: Privatësia, Kushtet, Ruajtja, Rreth; një buton **Rivendos** për të pastruar preferencat e ruajtura (dhe të preferuarat, pas konfirmimit).
- Përpiqet të regjistrohet si PWA (manifesti dhe service worker-i gjenerohen nga kodi, vetëm mbi lidhje të sigurta / HTTPS).

## Udhëzues përdorimi

1. Hapni faqen (ose skedarin `index.html` lokalisht).
2. Zgjidhni gjuhën nga lista „Gjuha“ në shiritin anësor.
3. Zgjidhni një kategori nga shiriti anësor ose shtypni **Ctrl+K** dhe shkruani një fjalë kyçe në fushën e kërkimit.
4. Opsionalisht, ndryshoni renditjen me listën „Renditja“.
5. Klikoni një kartë për të hapur promptin e plotë; shtypni **Kopjo promptin** për ta kopjuar në clipboard. Nëse shfletuesi e bllokon kopjimin, aplikacioni ju kërkon ta zgjidhni dhe ta kopjoni manualisht.
6. Mbylleni dritaren me **Mbyll**, me ✕ ose me **Esc**.
7. Për të pastruar cilësimet e ruajtura (tema, gjerësia e panelit, gjuha, të preferuarat), shtypni **Rivendos** në fund të faqes.

## Promptet e mia (shtim, ndryshim, fshirje, import / eksport)

Shiriti anësor ka **„Promptet dhe shabllonet e mia“** (me numërues) dhe një buton **„＋ Shto promptin tënd“** (veçoria ekzistonte që nga 2.0.0 si „Shabllonet e mia“; tekstet e kësaj seksioni ekzistojnë në anglisht dhe rumanisht, gjuhët e tjera shfaqin anglisht).

- **Shtim:** butoni hap një redaktues me një emër dhe një tekst. Ndryshoret janë opsionale: `{{name}}` ose `{{name|default}}` krijojnë fusha dhe një pamje paraprake të drejtpërdrejtë; një prompt pa ndryshore funksionon si prompt i thjeshtë. Çdo prompt i bibliotekës mund të kopjohet gjithashtu me „Ruaj si shabllon“.
- **Ndryshim:** „Ruaj versionin“ ruan një version të ri me shënim opsional; historik versionesh me diferencë rreshtash (diff), rikthim, fshirje të një versioni dhe krahasim lokal A/B ndërmjet dy versioneve. Emri ruhet gjatë shkrimit.
- **Fshirje:** „Fshi shabllonin“ (me konfirmim) heq promptin me të gjitha versionet dhe testet e tij.
- **Eksport:** „Eksporto promptet e mia (JSON)“ ruan `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Importo prompte (JSON)“ pranon (1) atë skedar (promptet shtohen si kopje, si më parë) ose (2) një **format të thjeshtë të shkruar me dorë**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` ose `{"prompts":[…]}`; çelësat `title` / `prompt` pranohen si pseudonime, `note` është opsional. Në formatin e thjeshtë, elementet me të njëjtin emër dhe tekst si një prompt ekzistues anashkalohen (ri-importimi i të njëjtit skedar nuk krijon dublikate). Kufiri: 200 prompte, 20 000 karaktere secili, skedarë deri në 5 MB.
- Gjithçka mbetet në `localStorage` (`promptvault.tpl`), asgjë nuk dërgohet askund. Në PromptVault **nuk ka çelësa API**, ndaj enkriptimi me fjalëkalim i shtuar te aplikacionet AI nuk nevojitet këtu.
- Teste: `node tests/own-prompts.test.mjs` (shtim, ndryshim, fshirje, eksport, të dy formatet e importit, skedarë të pavlefshëm, ruajtje e qëndrueshme, 360 px) dhe `node tests/templates.test.mjs`.

**Kategoritë (që nga 2.2.0, opsionale):** çdo prompt mund të ketë një kategori (një etiketë e shkurtër me tekst të lirë, deri në 40 karaktere; sugjerimet vijnë nga kategoritë që përdorni tashmë). Kur ekziston të paktën një kategori, mbi listën e prompteve shfaqet një filtër. Formati i eksportit e ruan kategorinë (fusha `cat`); formati i thjeshtë i importit pranon `category` ose `cat`. Promptet më të vjetra pa kategori vazhdojnë të funksionojnë. Tekstet ekzistojnë në anglisht dhe rumanisht (gjuhët e tjera shfaqin anglisht). Test: `node tests/categories.test.mjs`.

## Privatësia dhe rrjeti

- **Ruajtja lokale (localStorage):** katër çelësa, `promptvault.theme` (tema), `promptvault.sw` (gjerësia e panelit anësor), `promptvault.lang` (gjuha) dhe `promptvault.fav` (lista e titujve të preferuar). Nuk përdoren cookie. Të dhënat nuk largohen nga pajisja.
- **Rrjeti:** kodi i aplikacionit nuk përmban kërkesa drejt serverëve të palëve të treta, as skripte, shkronja ose imazhe të ngarkuara nga jashtë. Lidhjet në aplikacion (Buy Me a Coffee, alexio.tf, GitHub) hapen vetëm nëse i klikoni.
- Service worker-i i gjeneruar lokalisht përgjon kërkesat GET drejt të njëjtit origjinë dhe i ruan në cache për ripërdorim; nuk kontakton host të tjerë.
- Aplikacioni nuk përmban analitikë apo telemetri.

## Kufizime dhe heqje përgjegjësie

Promptet janë shabllone, jo këshilla. Kategoritë shëndet, shëndet mendor, mjekësi, ligj, kontabilitet/tatime, investime/tregtim dhe sigurime janë rreptësisht informuese dhe nuk zëvendësojnë një specialist; rezultatet e gjeneruara nga AI duhen verifikuar. Një shënim me këtë kuptim shfaqet në fundin e panelit anësor (në anglisht).

## Përdorim lokal / pa internet

Shkarkoni `index.html` dhe hapeni në një shfletues. Të gjitha promptet, tekstet dhe gjuhët janë në skedar, ndaj funksionon pa internet. Veçoria PWA/service worker kërkon shërbim përmes HTTPS (nuk funksionon kur hapet si skedar lokal); lidhjet e jashtme kërkojnë internet.

## Licenca

MIT — shihni skedarin LICENSE.

Tekstet „Rreth“ dhe „Kushtet“ në ndërfaqe (të 16 gjuhët) tani tregojnë të njëjtën licencë, MIT.

## Auditimi

Auditim: 2026-10-10 — pohimet për rrjetin/ruajtjen në README përputhen me kodin (i vetmi `fetch` është në service worker-in e gjeneruar lokalisht, për të njëjtin origjinë; CSP `connect-src 'none'`). Licenca në faqe u unifikua në të gjitha gjuhët (2026-10-11; aktualisht MIT); shënimi i heqjes së përgjegjësisë në fund tani është përkthyer në 15 gjuhë.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje në anglisht

PromptVault është një bibliotekë promptesh AI në një skedar të vetëm, nga ana e klientit (500+ në 62 kategori sipas faqes Rreth), me kërkim (Ctrl+K), renditje, kopjim me një klik, temë të çelët/të errët dhe 16 gjuhë ndërfaqeje. Ruan në localStorage vetëm temën, gjerësinë e shiritit anësor, gjuhën dhe listën tuaj të të preferuarave dhe nuk ngarkon asnjë burim të palëve të treta; lidhjet e jashtme hapen vetëm me klik. Funksionon pa internet pasi shkarkohet; veçoria opsionale PWA kërkon HTTPS. Licencuar MIT.

## Historiku / Regjistri i ndryshimeve

### 1.2.7 — 2026-10-23

- Çelësat e ruajtjes lokale tani përdorin prefiksin `promptvault.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet rezervë të vjetra `.fff.json` mund të importohen ende.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking
- 1.2.3 — 2026-10-22: `sw.js` i vërtetë + manifest + ikona (service worker-i i pavlefshëm blob: u hoq, kështu që guaska offline tani funksionon pas vizitës së parë); katër thirrjet alert()/confirm() u zëvendësuan me njoftime brenda faqes dhe një dialog; tekstet që mungonin „kopjimi dështoi“ dhe „rivendos të preferuarat“ u shtuan në 8 gjuhë (konfirmimi më parë shfaqte një çelës të papërpunuar); tekst ≥ 12 px në celular.

- 1.2.2 — 2026-10-22: **korrigjim**: etiketa (për lexuesit e ekranit) e zgjedhësit të gjuhës tani ndjek gjuhën e zgjedhur.
### 1.2.1 — 2026-10-22
- Korrigjime përkthimi: titujt dhe etiketat e prompteve tani janë përkthyer në ro, fr, it, es, pt, de dhe hu (kërkimi dhe renditja funksionojnë në gjuhën e zgjedhur); etiketat e aksesueshmërisë dhe lidhja e anashkalimit ndjekin gjuhën e ndërfaqes. Trupat e prompteve mbeten në anglisht qëllimisht (ngjiten në mjetet AI).

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Të preferuarat (☆/★ në kartë dhe në dritaren e promptit, zëri „★ Të preferuarat“ me numërues në panelin anësor, ruajtje në `localStorage` nën `promptvault.fav`, 15 gjuhë); politika „Ruajtja“ e aplikacionit tani liston edhe `promptvault.fav` (në vend të „tri preferencave“).
- Rregulluar: stili global `aside` i aplikacionit po zbatohej edhe te pastilja e dhurimit (`#tf-donate`), duke shkaktuar drejtkëndëshin e bardhë në cep të pamjes së ekranit dhe butonin ✕ të prerë; në celular pastilja mund të shtyhej jashtë ekranit. Rregulli i pastilës tani rivendos vetitë e trashëguara.
- `screenshot.png` u rifreskua (1280×800, ndërfaqja në rumanisht).
- Dritarja e promptit: plotësim ndërveprues i `[PLACEHOLDER]` (kopjim me vlerat e plotësuara) dhe një opsion „përgjigje në gjuhën e ndërfaqes“, në 15 gjuhë; testuar në Chromium (pamje paraprake, clipboard, 360 px pa rrëshqitje horizontale).
- CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`.
- 23 atributet `onclick`/`onchange` në HTML u zëvendësuan me një dëgjues të deleguar (`data-act`); sjellja e pandryshuar (verifikuar: menuja, kërkimi, dritarja e promptit, kopjimi, gjuha, temat, dritaret ligjore).
- Numëruesit e panelit anësor (kategori dhe nënkategori) tani ndjekin kërkimin aktiv, kështu që përputhen me rezultatet e shfaqura; pa kërkim mbeten totalet (502 prompte, 62 kategori, 162 nënkategori).
- Në gjuhë të ndryshme nga anglishtja shfaqet një shënim i përkthyer: ndërfaqja është përkthyer, por tekstet e prompteve mbeten në anglisht (përkthimi i 502 prompteve në 14 gjuhë nuk është bërë).
- `aside` për pastilën e dhurimit (axe: 0 shkelje).
