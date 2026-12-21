# PromptVault

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.5 · **Ultima actualizare:** 2026-12-13

**Stare:** stabilă (2.2.0). „Prompturile mele” (adăugare / editare / ștergere / import-export JSON) există din 2.0.0 sub numele „Șabloanele mele”; 2.1.0 o redenumește, adaugă un buton vizibil „＋ Adaugă propriul prompt” și un format simplu de import. 2.2.0 adaugă categorii opționale cu filtru.

**Offline:** da. Toate prompturile și textele sunt în `index.html`; pagina nu face cereri de rețea (CSP `connect-src 'none'`). Service worker-ul (doar HTTPS) doar ține fișierul în cache.

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + încă 8

Bibliotecă gratuită de prompturi AI, într-un singur fișier HTML, cu căutare, categorii și interfață în 16 limbi.

**Live:** https://chiuta.github.io/PromptVault/

![Captura de ecran](screenshot.ro.png)

## Ce este

PromptVault este o bibliotecă de prompturi pentru instrumente de inteligență artificială, organizată pe categorii (scriere, marketing, video și audio, design, programare etc.). Conform paginii „About” din aplicație, conține peste 500 de prompturi în 62 de categorii. Totul este un singur fișier `index.html`, fără cont și fără plată; promptul se copiază cu un clic și se lipește în instrumentul AI preferat.

## Funcții

- Căutare în prompturi, cu scurtătura **Ctrl+K** (sau Cmd+K) pentru a muta cursorul în câmpul de căutare.
- Navigare pe categorii și subcategorii, într-un panou lateral (pe ecrane înguste se deschide cu butonul ☰).
- Sortare: „Default”, „A→Z”, „Z→A”.
- **Completare [PLACEHOLDER]** în fereastra promptului: toate cele 502 prompturi conțin spații de tip `[TOPIC]`; panoul „Completează spațiile” generează câte un câmp pentru fiecare, previzualizarea se actualizează live, iar „Copy prompt” copiază textul completat (valorile nu sunt salvate nicăieri).
- **Răspuns în limba interfeței** (limbi ≠ engleză): opțiune în fereastra promptului, care adaugă la final propoziția „Please write your answer in <limba>.”; promptul în sine rămâne în engleză. Textele noi sunt traduse în cele 16 limbi.
- Buton **Copy prompt** (Copiază promptul) în fereastra de detaliu a fiecărui prompt, plus buton **Copy** pe card.
- Temă luminoasă / întunecată (buton ☀️ Light / 🌙 Dark); la prima rulare se urmează preferința sistemului.
- 16 limbi de interfață: engleză, română, spaniolă, franceză, germană, italiană, portugheză, olandeză, poloneză, rusă, arabă, chineză, japoneză, coreeană, turcă, maghiară.
- Panou lateral redimensionabil prin tragere sau cu tastele săgeți stânga/dreapta, Home și End când mânerul are focus.
- **Favorite**: butonul ☆ de pe card sau „☆ Salvează la favorite” din fereastra promptului marchează un prompt; elementul „★ Favorite” din panoul lateral (cu contor) îl listează. Lista se păstrează doar în acest browser (`promptvault.fav`), în 16 limbi.
- **Șabloanele mele (2.0)**: șabloane cu variabile `{{nume}}` sau `{{nume|implicit}}`, create de la zero sau din orice prompt din bibliotecă („Salvează ca șablon”). Fiecare salvare creează o versiune cu notă; istoricul permite comparare pe linii cu editorul și restaurare. **Test A/B local**: alegi două versiuni, le vezi completate cu aceleași valori, plus diferențele, și notezi care a mers mai bine în instrumentul tău AI (nimic nu e trimis). Export/import prin fișier JSON (`promptvault.tpl`; interfața nouă este tradusă în română și engleză, restul limbilor revin la engleză).
- Ferestre informative: Privacy, Terms, Storage, About; buton **Reset** pentru ștergerea preferințelor salvate (și a favoritelor, după confirmare).
- Încearcă să se înregistreze ca PWA (manifest și service worker generate din cod, doar pe conexiuni securizate / HTTPS).

## Manual de utilizare

1. Deschide pagina (sau fișierul `index.html` local).
2. Alege limba din lista „Language” din bara laterală.
3. Alege o categorie din bara laterală sau apasă **Ctrl+K** și scrie un cuvânt-cheie în câmpul de căutare.
4. Opțional, schimbă ordinea cu lista „Sort”.
5. Apasă pe un card pentru a deschide promptul complet; apasă **Copy prompt** pentru a-l copia în clipboard. Dacă browserul blochează copierea, aplicația cere să selectezi și să copiezi manual.
6. Închide fereastra cu **Close**, cu ✕ sau cu **Esc**.
7. Pentru a șterge setările salvate (temă, lățime panou, limbă, favorite), apasă **Reset** din subsol.

## Prompturile mele (adăugare, editare, ștergere, import / export)

În bara laterală există **„Prompturile mele și șabloane”** (cu contor) și butonul **„＋ Adaugă propriul prompt”** (funcția există din 2.0.0 ca „Șabloanele mele”; textele acestei secțiuni există în română și engleză, celelalte limbi afișează engleza).

- **Adăugare:** butonul deschide un editor cu nume și text. Variabilele sunt opționale: `{{nume}}` sau `{{nume|implicit}}` creează câmpuri și previzualizare în timp real; un prompt fără variabile merge ca prompt obișnuit. Orice prompt din bibliotecă poate fi copiat cu „Salvează ca șablon”.
- **Editare:** „Salvează versiunea” păstrează o versiune nouă, cu notă opțională; istoric de versiuni cu diferențe pe linii, restaurare, ștergerea unei versiuni și comparație A/B locală între două versiuni. Numele se salvează pe măsură ce scrii.
- **Ștergere:** „Șterge șablonul” (cu confirmare) elimină promptul cu toate versiunile și testele lui.
- **Export:** „Exportă prompturile mele (JSON)” salvează `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Importă prompturi (JSON)” acceptă (1) acel fișier (prompturile se adaugă ca duplicate, ca înainte) sau (2) un **format simplu, scris de mână**: `[{"name":"Rezumat","text":"Rezumă în 3 puncte: {{text}}"}]` sau `{"prompts":[…]}`; cheile `title` / `prompt` sunt acceptate ca sinonime, `note` e opțional. În formatul simplu, elementele cu același nume și același text ca un prompt existent sunt sărite (reimportul aceluiași fișier nu dublează). Limite: 200 de prompturi, 20 000 de caractere fiecare, fișiere de până la 5 MB.
- Totul rămâne în `localStorage` (`promptvault.tpl`), nimic nu pleacă nicăieri. PromptVault **nu are chei API**, deci criptarea cu parolă adăugată în aplicațiile AI nu e necesară aici.
- Teste: `node tests/own-prompts.test.mjs` (adăugare, editare, ștergere, export, ambele formate de import, fișiere invalide, persistență, 360 px) și `node tests/templates.test.mjs`.

**Categorii (din 2.2.0, opțional):** fiecare prompt poate avea o categorie (o etichetă scurtă, liberă, până la 40 de caractere; sugestiile vin din categoriile deja folosite). Când există cel puțin o categorie, apare un filtru deasupra listei de prompturi. Formatul de export păstrează categoria (câmpul `cat`); formatul simplu de import acceptă `category` sau `cat`. Prompturile vechi, fără categorie, funcționează la fel. Textele există în română și engleză (celelalte limbi afișează engleza). Test: `node tests/categories.test.mjs`.

## Confidențialitate și rețea

- **Stocare locală (localStorage):** patru chei, `promptvault.theme` (temă), `promptvault.sw` (lățimea panoului lateral), `promptvault.lang` (limbă) și `promptvault.fav` (lista titlurilor favorite). Nu se folosesc cookie-uri. Datele nu părăsesc dispozitivul.
- **Rețea:** în codul aplicației nu există cereri către servere terțe, nici scripturi, fonturi sau imagini încărcate din exterior. Linkurile din aplicație (Buy Me a Coffee, alexio.tf, GitHub) se deschid doar dacă le apeși.
- Service worker-ul generat local interceptează cererile GET către aceeași origine și le ține în cache, pentru reutilizare ulterioară; nu contactează alte gazde.
- Aplicația nu conține analytics sau telemetrie.

## Limitări și disclaimer

Prompturile sunt șabloane, nu sfaturi. Categoriile de sănătate, sănătate mintală, medicină, drept, contabilitate/fiscalitate, investiții/trading și asigurări sunt strict informative și nu înlocuiesc un specialist; rezultatele generate de AI trebuie verificate. O notă în acest sens este afișată în subsolul barei laterale (în engleză).

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser. Toate prompturile, textele și limbile sunt în fișier, deci funcționează fără internet. Funcția PWA/service worker necesită servire prin HTTPS (nu funcționează la deschiderea ca fișier local); linkurile externe necesită internet.

## Licență

Apache-2.0 — vezi fișierul LICENSE.

Textele „About” și „Terms” din interfață (toate cele 16 limbi) indică acum aceeași licență, Apache-2.0.

## Audit

Audit: 2026-10-10 — afirmațiile de rețea/stocare din README corespund codului (singurul `fetch` este în service worker-ul generat local, pentru aceeași origine; CSP `connect-src 'none'`). Licența din pagină a fost unificată în toate limbile (2026-10-11; în prezent Apache-2.0); nota de subsol cu disclaimer este acum tradusă în cele 15 limbi.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Contact: alexio@trom.tf

## Rezumat

PromptVault este o bibliotecă de prompturi AI în partea clientului, într-un singur fișier (peste 500 în 62 de categorii, conform paginii „Despre”), cu căutare (Ctrl+K), sortare, copiere cu un clic, temă luminoasă/întunecată și 16 limbi de interfață. Stochează în localStorage doar tema, lățimea barei laterale, limba și lista de favorite și nu încarcă resurse terțe; linkurile externe se deschid doar la clic. Funcționează offline după descărcare; funcția PWA opțională necesită HTTPS. Licență Apache-2.0.

## Istoric / Changelog

### 1.2.7 — 2026-10-23

- Cheile din stocarea locală folosesc acum prefixul `promptvault.` (`FFF.store.migrate` la pornire, înainte de orice citire): datele existente se păstrează automat, iar copiile `.fff.json` vechi se pot importa în continuare.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking
- 1.2.3 — 2026-10-22: `sw.js` real + manifest + icoane (service worker-ul invalid din blob: a fost eliminat, deci shell-ul offline funcționează după prima vizită); cele patru alert()/confirm() sunt înlocuite cu notificări în pagină și un dialog; textele lipsă „copierea a eșuat” și „resetare favorite” adăugate în cele 8 limbi (confirmarea afișa o cheie brută); text ≥ 12 px pe mobil.

- 1.2.2 — 2026-10-22: **remediere**: eticheta (pentru cititoare de ecran) a selectorului de limbă urmează acum limba aleasă.
### 1.2.1 — 2026-10-22
- Corecturi de traducere: titlurile și etichetele prompturilor sunt traduse în ro, fr, it, es, pt, de și hu (căutarea și sortarea funcționează în limba aleasă); etichetele de accesibilitate și linkul de salt urmează limba interfeței. Corpurile prompturilor rămân intenționat în engleză (se lipesc în unelte AI).

### 1.1.0 — 2026-10-14
- Copie de rezervă și etichetare date (fff-kit).

### 12 octombrie 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026
- Favorite (☆/★ pe card și în fereastra promptului, element „★ Favorite” cu contor în panoul lateral, persistență în `localStorage` sub `promptvault.fav`, 15 limbi); politica „Storage” din aplicație listează acum și `promptvault.fav` (în loc de „trei preferințe”).
- Reparat: stilul global `aside` al aplicației se aplica și pastilei de donații (`#tf-donate`), de unde dreptunghiul alb din colț în captură și butonul ✕ tăiat; pe mobil pastila putea fi împinsă în afara ecranului. Regula pastilei resetează acum proprietățile moștenite.
- `screenshot.png` reactualizat (1280×800, interfață în română).
- Fereastra promptului: completare interactivă a `[PLACEHOLDER]`-elor (copiere cu valorile completate) și opțiune „răspunde în limba interfeței”, în 15 limbi; testat în Chromium (previzualizare, clipboard, 360 px fără scroll orizontal).
- CSP: `script-src` pe hash SHA-256, fără `'unsafe-inline'`.
- Cele 23 de atribute `onclick`/`onchange` din HTML au fost înlocuite cu un ascultător delegat (`data-act`); comportamentul este neschimbat (verificat: meniu, căutare, fereastră prompt, copiere, limbă, teme, ferestre legale).
- Contoarele din bara laterală (categorii și subcategorii) urmăresc acum căutarea activă, deci coincid cu rezultatele afișate; fără căutare rămân totalurile (502 prompturi, 62 categorii, 162 subcategorii).
- În limbile diferite de engleză apare o notă traducată: interfața e tradusă, dar textele prompturilor rămân în engleză (traducerea celor 502 prompturi în 14 limbi nu a fost făcută).
- `aside` pentru pastila de donații (axe: 0 încălcări).
