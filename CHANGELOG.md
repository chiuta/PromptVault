# Jurnal de modificări

## 2.4.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.

## 2.3.5 — 2026-12-13

- Funcțional: hash-ul CSP al scriptului principal recalculat (scriptul era blocat); SEO: canonical, Open Graph, JSON-LD, hreflang către domeniul propriu, robots.txt, sitemap.xml.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-19

- `<meta charset>` este acum primul element din `<head>`, în primii 1024 de octeți, cum cere specificația HTML; înainte îl depărta un comentariu-banner de câțiva KB, deci declarația codificării era în afara ferestrei pe care browserele o citesc înainte de analiză (constatat de analiza statică din 19 noiembrie 2026; nu s-a observat o afișare greșită în Chrome)
- Ortografie: „naraţiune” (cu sedilă) → „narațiune” în lista de cuvinte-cheie, iar în paginile juridice și „Despre” (română): „şi”, „ştergere”, „Termeni şi Condiții”, „aceşti”, „fişier”, „autor şi” cu sedilă → cu virgulă dedesubt (ș/ț) (constatat de bateria adversarială din 19 noiembrie 2026 — «naraţiune»; restul găsit la verificarea textului românesc)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-11-02

Actualizare a surselor la 2026-11-02.

### Modificat
- Secțiunea „Prompturile mele și șabloane”: cele 56 de texte lipseau în franceză, germană, spaniolă, italiană, portugheză și maghiară (apăreau în engleză); traduse acum în toate cele 8 limbi.
- Etichetele și cuvintele-cheie „DALL-E 3” (în prompturile de imagine, în toate limbile) -> „GPT Image”: OpenAI a scos DALL-E 2 și 3 din API la 12 mai 2026; înlocuitor recomandat: gpt-image-1 / gpt-image-2 (developers.openai.com/api/docs/deprecations).
- `tests/templates.test.mjs` pica deja înainte (eroare Playwright `addInitScript`), neschimbat.

## 2.2.0 — 2026-10-27

### Adăugat
- **Categorii opționale pentru „Prompturile mele”**: câmp „Categorie” (etichetă liberă, max. 40 de caractere, normalizată), listă de sugestii din categoriile existente, **filtru pe categorie** deasupra listei (apare când există cel puțin o categorie; un prompt nou creat sub un filtru primește categoria filtrului; filtrul se resetează când categoria dispare). Exportul păstrează categoria (`cat`); importul simplu acceptă `category` sau `cat`. Datele vechi (fără categorie) se încarcă fără modificări.
- Texte în română și engleză (celelalte limbi afișează engleza, ca restul secțiunii).
- Test nou `tests/categories.test.mjs` (18 verificări): date vechi, normalizare, sugestii, limită, filtru, export/import, ștergere, persistență, RO, 360 px, 0 cereri de rețea. `own-prompts` (20) și `templates` (37, cu axe-core) rămân verzi.
- `sizeBytes`/`sha256` din `app.json` și `fff-info` regenerate.

### Neimplementat
- Etichete multiple per prompt (doar o categorie); sortare după categorie.
- Criptarea cheilor: nu se aplică (PromptVault nu stochează chei API).

## 2.1.0 — 2026-10-27

Recenzie 2026-10-27.

### Adăugat
- Buton vizibil „＋ Adaugă propriul prompt” în bara laterală; secțiunea existentă „Șabloanele mele” (adăugare / editare cu versiuni / ștergere / export-import JSON, din 2.0.0) este redenumită „Prompturile mele și șabloane”, cu textele de ajutor reformulate (en/ro).
- Import în format simplu, scris de mână: `[{"name","text"}]` sau `{"prompts":[…]}` (alias `title`/`prompt`), cu sărirea duplicatelor la reimport. Formatul propriu de export/import rămâne neschimbat.
- Test nou `tests/own-prompts.test.mjs` (20 de verificări); `tests/templates.test.mjs` actualizat la noile denumiri (37 de verificări, toate trecute).
- Linii „Stare” și „Offline” în README și metadate (`app-status`, `app-offline`).

### Modificat
- Etichetele de export/import: „Exportă prompturile mele (JSON)” / „Importă prompturi (JSON)”. Hash-urile CSP ale scripturilor inline au fost recalculate.

### Neschimbat
- Nimic șters; fără dependențe noi, fără cereri de rețea. PromptVault nu stochează chei API, deci nu a primit criptarea cu parolă.

Istoricul anterior (până la 2.0.0, 2026-10-26) este în secțiunea „Istoric / Changelog” din README.md.
