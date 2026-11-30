# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis (2.2.0). "Mea mandata" (addere / recensere / delere / importare-exportare JSON) inde a 2.0.0 sub nomine "Mea exemplaria" exstat; 2.1.0 id renominat, additque bullam conspicuam "＋ Adde mandatum tuum" et formam importandi simplicem; 2.2.0 categorias optativas cum cribro addit.

**Sine rete:** ita. Omnia mandata et textus intra `index.html` sunt; pagina nullas petitiones retiales facit (CSP `connect-src 'none'`). Operarius servitii (service worker, tantum HTTPS) fasciculum tantum in cella reponit.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 aliae

Bibliotheca gratuita mandatorum (prompt) ad intellegentiam artificialem, in uno fasciculo HTML, cum quaestione, categoriis et interfacie in 16 linguis.

**Applicatio viva:** https://chiuta.github.io/PromptVault/

![Imago ex pantheca](screenshot.en.png)

## Quid sit

PromptVault bibliotheca est mandatorum (prompt) ad instrumenta intellegentiae artificialis, per categorias ordinata (scriptio, mercatura, video et sonus, designatio, programmatio, etc.). Secundum paginam "De applicatione" plus quam 500 mandata in 62 categoriis continet. Omnia sunt unus fasciculus `index.html`, sine ratione et sine pretio; mandatum uno ictu copiatur et in instrumentum AI a te dilectum inseritur.

## Facultates

- Quaestio inter mandata, cum compendio **Ctrl+K** (vel Cmd+K) ad cursorem in campum quaestionis movendum.
- Navigatio per categorias et subcategorias, in tabula laterali (in screnis angustis bulla ☰ aperitur).
- Ordinatio: "Praedefinita", "A→Z", "Z→A".
- **Repletio [PLACEHOLDER]** in fenestra mandati: omnia 502 mandata loca habent qualia `[TOPIC]`; tabula "Imple lacunas" campum pro singulis generat, praevisio statim renovatur, et "Copia mandatum" textum repletum copiat (valores nusquam servantur).
- **Responsum in lingua interfaciei** (linguae ≠ Anglica): optio in fenestra mandati quae in fine sententiam "Please write your answer in <language>." adiungit; mandatum ipsum Anglice manet. Textus novi in 16 linguas translati sunt.
- Bulla **Copia mandatum** in fenestra singulorum mandatorum, atque bulla **Copia** in charta.
- Thema clarum / obscurum (bulla ☀️ Clarum / 🌙 Obscurum); primo usu praeferentiam systematis sequitur.
- 16 linguae interfaciei: Anglica, Romanica, Hispanica, Gallica, Germanica, Italica, Lusitana, Batava, Polonica, Russica, Arabica, Sinica, Iaponica, Coreana, Turcica, Hungarica.
- Tabula lateralis latitudine mutabilis trahendo vel clavibus sagittarum sinistrorsum/dextrorsum, Home et End cum manubrium focum habet.
- **Favorita**: bulla ☆ in charta vel "☆ Serva in favoritis" in fenestra mandati mandatum notat; elementum "★ Favorita" in tabula laterali (cum numeratore) ea enumerat. Index in hoc navigatro tantum servatur (`promptvault.fav`), in 16 linguis.
- **Mea exemplaria (2.0)**: exemplaria cum variabilibus `{{name}}` / `{{name|default}}`, ab initio vel ex quolibet mandato bibliothecae creata ("Serva ut exemplar"). Quaeque servatio versio est cum nota; historia differentiam linearum cum editore et restitutionem sustinet. **Probatio A/B localis**: duas versiones elige, utramque iisdem valoribus repletam et differentiam vide, et nota quae melius in instrumento tuo AI valuerit (nihil mittitur). Exportatio/importatio JSON (`promptvault.tpl`; catenae interfaciei novae Anglice et Romanice exstant, aliae linguae ad Anglicam recurrunt).
- Fenestrae informationis: Secretum, Condiciones, Repositio, De applicatione; bulla **Restitue** ad praeferentias servatas delendas (et favorita, post confirmationem).
- Conatur ut PWA se inscribere (manifestum et operarius servitii ex codice generata, tantum per nexus securos / HTTPS).

## Manuale usoris

1. Aperi paginam (vel fasciculum `index.html` localiter).
2. Linguam elige ex indice "Lingua" in tabula laterali.
3. Categoriam elige ex tabula laterali vel preme **Ctrl+K** et verbum clavem in campo quaestionis scribe.
4. Si vis, ordinem muta per indicem "Ordina".
5. Chartam preme ut mandatum plenum aperias; preme **Copia mandatum** ut in tabulam memoriae (clipboard) copietur. Si navigatrum copiationem impedit, applicatio te rogat ut manu eligas et copies.
6. Fenestram claude per **Clausura**, per ✕ vel per **Esc**.
7. Ut configurationes servatas deleas (thema, latitudinem tabulae, linguam, favorita), preme **Restitue** in pede.

## Mea propria mandata (addere, recensere, delere, importare / exportare)

Tabula lateralis habet **"Mea mandata et exemplaria"** (cum numeratore) et bullam **"＋ Adde mandatum tuum"** (facultas inde a 2.0.0 ut "Mea exemplaria" exstabat; textus huius sectionis Anglice et Romanice exstant, aliae linguae Anglicam ostendunt).

- **Addere:** bulla editorem aperit cum nomine et textu. Variabiles optativae sunt: `{{name}}` vel `{{name|default}}` campos et praevisionem vivam creant; mandatum sine variabilibus ut mandatum simplex operatur. Quodlibet mandatum bibliothecae etiam per "Serva ut exemplar" copiari potest.
- **Recensere:** "Serva versionem" novam versionem cum nota optativa reponit; historia versionum cum differentia linearum, restitutio, deletio versionis, et comparatio A/B localis inter duas versiones. Nomen dum scribis servatur.
- **Delere:** "Dele exemplar" (cum confirmatione) mandatum cum omnibus versionibus et probationibus removet.
- **Exportare:** "Exporta mea mandata (JSON)" servat `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Importare:** "Importa mandata (JSON)" accipit (1) illum fasciculum (mandata ut exemplaria adduntur, ut antea) vel (2) **formam simplicem manu scriptam**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` vel `{"prompts":[…]}`; claves `title` / `prompt` ut alia nomina accipiuntur, `note` optativa est. In forma simplici, elementa eodem nomine et textu quo mandatum exstans omittuntur (iterata importatio eiusdem fasciculi non duplicat). Terminus: 200 mandata, 20 000 characteres singula, fasciculi usque ad 5 MB.
- Omnia in `localStorage` manent (`promptvault.tpl`), nihil usquam mittitur. In PromptVault **nullae claves API** sunt, itaque cryptographia per tesseram applicationibus AI addita hic non necessaria est.
- Probationes: `node tests/own-prompts.test.mjs` (addere, recensere, delere, exportare, utraque forma importandi, fasciculi invalidi, perseverantia, 360 px) et `node tests/templates.test.mjs`.

**Categoriae (inde a 2.2.0, optativae):** quodque mandatum categoriam habere potest (breve signum liberi textus, usque ad 40 characteres; suggestiones ex categoriis iam adhibitis veniunt). Cum saltem una categoria exstat, cribrum supra indicem mandatorum apparet. Forma exportandi categoriam servat (campus `cat`); forma importandi simplex `category` vel `cat` accipit. Mandata antiquiora sine categoria perstant operari. Textus Anglice et Romanice exstant (aliae linguae Anglicam ostendunt). Probatio: `node tests/categories.test.mjs`.

## Secretum et rete

- **Repositio localis (localStorage):** quattuor claves, `promptvault.theme` (thema), `promptvault.sw` (latitudo tabulae lateralis), `promptvault.lang` (lingua) et `promptvault.fav` (index titulorum favoritorum). Nullae crustulae adhibentur. Data dispositivum non relinquunt.
- **Rete:** codex applicationis nullas petitiones ad servitores tertios continet, neque scripta, litterarum formas aut imagines extrinsecus oneratas. Nexus in applicatione (Buy Me a Coffee, alexio.tf, GitHub) tantum aperiuntur si eos premis.
- Operarius servitii localiter generatus petitiones GET ad eandem originem intercipit et in cella ad usum posteriorem reponit; alios hospites non contactat.
- Applicatio nullas analyses nec telemetriam continet.

## Limites et exclusio responsabilitatis

Mandata exemplaria sunt, non consilia. Categoriae salus, salus mentis, medicina, ius, ratiocinium/tributa, collocatio/mercatura pecuniae et assecuratio stricte informativae sunt nec peritum substituunt; eventus ab AI geniti verificandi sunt. Nota ad hoc in pede tabulae lateralis ostenditur (Anglice).

## Usus localis / sine rete

Fasciculum `index.html` descarga et in navigatro aperi. Omnia mandata, textus et linguae in fasciculo sunt, itaque sine interrete operatur. Facultas PWA/operarii servitii postulat ut per HTTPS ministretur (non operatur cum ut fasciculus localis aperitur); nexus externi interrete egent.

## Licentia

MIT — vide fasciculum LICENSE.

Textus "De applicatione" et "Condiciones" in interfacie (omnes 16 linguae) nunc eandem licentiam, MIT, indicant.

## Recognitio

Recognitio: 2026-10-10 — assertiones de rete/repositione in README codici congruunt (unicum `fetch` in operario servitii localiter generato est, pro eadem origine; CSP `connect-src 'none'`). Licentia in pagina in omnibus linguis unificata est (2026-10-11; nunc MIT); nota exclusionis responsabilitatis in pede nunc in 15 linguas translata est.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium Anglicum

PromptVault bibliotheca est mandatorum AI, in uno fasciculo, ex parte clientis (500+ in 62 categoriis secundum paginam De applicatione) cum quaestione (Ctrl+K), ordinatione, copiatione uno ictu, thema claro/obscuro et 16 linguis interfaciei. In localStorage tantum thema, latitudinem tabulae lateralis, linguam et indicem favoritorum tuorum servat nec ullas res tertiarum partium onerat; nexus externi tantum ad ictum aperiuntur. Sine rete operatur post descarcationem; facultas PWA optativa HTTPS postulat. Licentia MIT.

## Historia / Index mutationum

### 1.2.7 — 2026-10-23

- Claves repositionis localis nunc praefixo `promptvault.` utuntur (`FFF.store.migrate` in initio, ante ullam lectionem): data exstantia automatice servantur, et exempla subsidiaria antiqua `.fff.json` adhuc importari possunt.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus et magnitudo textus correctae.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 1.2.3 — 2026-10-22: `sw.js` verus + manifestum + icones (operarius servitii blob: invalidus remotus, itaque involucrum sine rete nunc post primam visitationem operatur); quattuor vocationes alert()/confirm() per monita in pagina et dialogum substitutae sunt; textus desiderati "copiatio defecit" et "restitue favorita" in 8 linguis addita (confirmatio antea clavem crudam ostendebat); textus ≥ 12 px in telephono mobili.

- 1.2.2 — 2026-10-22: **correctio**: titulus (pro lectore screni) selectoris linguae nunc linguam electam sequitur.
### 1.2.1 — 2026-10-22
- Correctiones translationis: tituli et etiquettae mandatorum nunc in ro, fr, it, es, pt, de et hu translati sunt (quaestio et ordinatio in lingua electa operantur); tituli accessibilitatis et nexus transiliendi linguam interfaciei sequuntur. Corpora mandatorum consulto Anglice manent (in instrumenta AI inseruntur).

### 1.1.0 — 2026-10-14
- Subsidium et notatio datorum (fff-kit).

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026
- Favorita (☆/★ in charta et in fenestra mandati, elementum "★ Favorita" cum numeratore in tabula laterali, perseverantia in `localStorage` sub `promptvault.fav`, 15 linguae); consilium "Repositio" applicationis nunc etiam `promptvault.fav` enumerat (pro "tribus praeferentiis").
- Correctum: stilus `aside` globalis applicationis etiam pilulae donationis (`#tf-donate`) applicabatur, causans rectangulum album in angulo imaginis ex pantheca et bullam ✕ praecisam; in telephono mobili pilula extra scrinium pelli poterat. Regula pilulae nunc proprietates hereditatas restituit.
- `screenshot.png` renovata (1280×800, interfacies Romanice).
- Fenestra mandati: repletio interactiva `[PLACEHOLDER]`rum (copiatio cum valoribus repletis) et optio "responde in lingua interfaciei", in 15 linguis; in Chromium probata (praevisio, clipboard, 360 px sine volutatione horizontali).
- CSP: `script-src` per hash SHA-256, sine `'unsafe-inline'`.
- Attributa `onclick`/`onchange` 23 in HTML per auditorem delegatum (`data-act`) substituta sunt; mores immutati (verificatum: menu, quaestio, fenestra mandati, copiatio, lingua, themata, fenestrae iuridicae).
- Numeratores tabulae lateralis (categoriae et subcategoriae) nunc quaestionem activam sequuntur, itaque eventibus ostensis congruunt; sine quaestione summae manent (502 mandata, 62 categoriae, 162 subcategoriae).
- In linguis praeter Anglicam nota translata apparet: interfacies translata est, sed textus mandatorum Anglice manent (translatio 502 mandatorum in 14 linguas facta non est).
- `aside` pro pilula donationis (axe: 0 violationes).
