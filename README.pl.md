# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna (2.2.0). „Moje prompty” (dodawanie / edycja / usuwanie / import-eksport JSON) istnieją od wersji 2.0.0 pod nazwą „Moje szablony”; wersja 2.1.0 zmienia ich nazwę, dodaje widoczny przycisk „＋ Dodaj własny prompt” i prosty format importu; wersja 2.2.0 dodaje opcjonalne kategorie z filtrem.

**Offline:** tak. Wszystkie prompty i teksty znajdują się w `index.html`; strona nie wykonuje żadnych żądań sieciowych (CSP `connect-src 'none'`). Service worker (tylko HTTPS) jedynie buforuje plik.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 kolejnych

Darmowa biblioteka promptów AI w jednym pliku HTML, z wyszukiwaniem, kategoriami i interfejsem w 16 językach.

**Aplikacja online:** https://chiuta.github.io/PromptVault/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

PromptVault to biblioteka promptów do narzędzi sztucznej inteligencji, uporządkowana według kategorii (pisanie, marketing, wideo i audio, projektowanie, programowanie itd.). Według strony „O aplikacji” zawiera ponad 500 promptów w 62 kategoriach. Całość to jeden plik `index.html`, bez konta i bez opłat; prompt kopiuje się jednym kliknięciem i wkleja do ulubionego narzędzia AI.

## Funkcje

- Wyszukiwanie w promptach, ze skrótem **Ctrl+K** (lub Cmd+K) przenoszącym kursor do pola wyszukiwania.
- Nawigacja po kategoriach i podkategoriach w panelu bocznym (na wąskich ekranach otwiera się przyciskiem ☰).
- Sortowanie: „Domyślnie”, „A→Z”, „Z→A”.
- **Wypełnianie [PLACEHOLDER]** w oknie promptu: wszystkie 502 prompty zawierają miejsca takie jak `[TOPIC]`; panel „Uzupełnij luki” tworzy pole dla każdego z nich, podgląd aktualizuje się na żywo, a „Kopiuj prompt” kopiuje wypełniony tekst (wartości nie są nigdzie zapisywane).
- **Odpowiedź w języku interfejsu** (języki ≠ angielski): opcja w oknie promptu, która na końcu dodaje zdanie „Please write your answer in <language>.”; sam prompt pozostaje po angielsku. Nowe teksty zostały przetłumaczone na 16 języków.
- Przycisk **Kopiuj prompt** w oknie szczegółów każdego promptu oraz przycisk **Kopiuj** na karcie.
- Motyw jasny / ciemny (przycisk ☀️ Jasny / 🌙 Ciemny); przy pierwszym uruchomieniu zgodny z ustawieniem systemu.
- 16 języków interfejsu: angielski, rumuński, hiszpański, francuski, niemiecki, włoski, portugalski, niderlandzki, polski, rosyjski, arabski, chiński, japoński, koreański, turecki, węgierski.
- Panel boczny z możliwością zmiany rozmiaru przez przeciąganie lub klawiszami strzałek w lewo/w prawo, Home i End, gdy uchwyt ma fokus.
- **Ulubione**: przycisk ☆ na karcie lub „☆ Zapisz w ulubionych” w oknie promptu oznacza prompt; pozycja „★ Ulubione” w panelu bocznym (z licznikiem) wyświetla je na liście. Lista jest przechowywana tylko w tej przeglądarce (`promptvault.fav`), w 16 językach.
- **Moje szablony (2.0)**: szablony ze zmiennymi `{{name}}` / `{{name|default}}`, tworzone od zera lub z dowolnego promptu biblioteki („Zapisz jako szablon”). Każdy zapis to wersja z notatką; historia obsługuje porównanie liniowe (diff) z edytorem i przywracanie. **Lokalny test A/B**: wybierz dwie wersje, zobacz obie wypełnione tymi samymi wartościami wraz z diffem i zapisz, która sprawdziła się lepiej w Twoim narzędziu AI (nic nie jest wysyłane). Eksport/import JSON (`promptvault.tpl`; nowe teksty interfejsu są po angielsku i rumuńsku, pozostałe języki wracają do angielskiego).
- Okna informacyjne: Prywatność, Warunki, Przechowywanie, O aplikacji; przycisk **Reset** do usunięcia zapisanych preferencji (oraz ulubionych, po potwierdzeniu).
- Próbuje zarejestrować się jako PWA (manifest i service worker generowane z kodu, tylko przez połączenie bezpieczne / HTTPS).

## Instrukcja obsługi

1. Otwórz stronę (lub lokalnie plik `index.html`).
2. Wybierz język z listy „Język” w panelu bocznym.
3. Wybierz kategorię z panelu bocznego albo naciśnij **Ctrl+K** i wpisz słowo kluczowe w polu wyszukiwania.
4. Opcjonalnie zmień kolejność za pomocą listy „Sortowanie”.
5. Kliknij kartę, aby otworzyć pełny prompt; naciśnij **Kopiuj prompt**, aby skopiować go do schowka. Jeśli przeglądarka blokuje kopiowanie, aplikacja prosi o zaznaczenie i skopiowanie ręcznie.
6. Zamknij okno przyciskiem **Zamknij**, symbolem ✕ lub klawiszem **Esc**.
7. Aby usunąć zapisane ustawienia (motyw, szerokość panelu, język, ulubione), naciśnij **Reset** w stopce.

## Moje własne prompty (dodawanie, edycja, usuwanie, import / eksport)

Panel boczny zawiera **„Moje prompty i szablony”** (z licznikiem) oraz przycisk **„＋ Dodaj własny prompt”** (funkcja istniała od wersji 2.0.0 jako „Moje szablony”; teksty tej sekcji istnieją po angielsku i rumuńsku, w pozostałych językach wyświetla się angielski).

- **Dodawanie:** przycisk otwiera edytor z nazwą i tekstem. Zmienne są opcjonalne: `{{name}}` lub `{{name|default}}` tworzą pola i podgląd na żywo; prompt bez zmiennych działa jak zwykły prompt. Dowolny prompt z biblioteki można też skopiować za pomocą „Zapisz jako szablon”.
- **Edycja:** „Zapisz wersję” zapisuje nową wersję z opcjonalną notatką; historia wersji z porównaniem liniowym, przywracanie, usuwanie wersji oraz lokalne porównanie A/B dwóch wersji. Nazwa zapisuje się w trakcie pisania.
- **Usuwanie:** „Usuń szablon” (z potwierdzeniem) usuwa prompt ze wszystkimi jego wersjami i testami.
- **Eksport:** „Eksportuj moje prompty (JSON)” zapisuje `promptvault-templates.json`: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **Import:** „Importuj prompty (JSON)” przyjmuje (1) ten plik (prompty są dodawane jako kopie, jak dotychczas) lub (2) **prosty format pisany ręcznie**: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` lub `{"prompts":[…]}`; klucze `title` / `prompt` są akceptowane jako aliasy, `note` jest opcjonalny. W prostym formacie pozycje o tej samej nazwie i tekście co istniejący prompt są pomijane (ponowny import tego samego pliku nie tworzy duplikatów). Limit: 200 promptów, po 20 000 znaków każdy, pliki do 5 MB.
- Wszystko pozostaje w `localStorage` (`promptvault.tpl`), nic nie jest nigdzie wysyłane. W PromptVault **nie ma kluczy API**, więc szyfrowanie hasłem dodane do aplikacji AI nie jest tu potrzebne.
- Testy: `node tests/own-prompts.test.mjs` (dodawanie, edycja, usuwanie, eksport, oba formaty importu, nieprawidłowe pliki, trwałość danych, 360 px) oraz `node tests/templates.test.mjs`.

**Kategorie (od wersji 2.2.0, opcjonalne):** każdy prompt może mieć kategorię (krótka dowolna etykieta tekstowa, do 40 znaków; podpowiedzi pochodzą z kategorii, których już używasz). Gdy istnieje co najmniej jedna kategoria, nad listą promptów pojawia się filtr. Format eksportu zachowuje kategorię (pole `cat`); prosty format importu akceptuje `category` lub `cat`. Starsze prompty bez kategorii nadal działają. Teksty istnieją po angielsku i rumuńsku (w pozostałych językach wyświetla się angielski). Test: `node tests/categories.test.mjs`.

## Prywatność i sieć

- **Pamięć lokalna (localStorage):** cztery klucze, `promptvault.theme` (motyw), `promptvault.sw` (szerokość panelu bocznego), `promptvault.lang` (język) i `promptvault.fav` (lista tytułów ulubionych). Nie są używane pliki cookie. Dane nie opuszczają urządzenia.
- **Sieć:** kod aplikacji nie zawiera żądań do serwerów zewnętrznych, ani skryptów, czcionek czy obrazów ładowanych z zewnątrz. Linki w aplikacji (Buy Me a Coffee, alexio.tf, GitHub) otwierają się tylko po kliknięciu.
- Lokalnie generowany service worker przechwytuje żądania GET do tego samego źródła i buforuje je do ponownego użycia; nie łączy się z innymi hostami.
- Aplikacja nie zawiera analityki ani telemetrii.

## Ograniczenia i zastrzeżenie

Prompty są szablonami, a nie poradami. Kategorie zdrowie, zdrowie psychiczne, medycyna, prawo, księgowość/podatki, inwestowanie/handel i ubezpieczenia mają charakter wyłącznie informacyjny i nie zastępują specjalisty; wyniki wygenerowane przez AI należy weryfikować. Uwaga w tym duchu jest wyświetlana w stopce panelu bocznego (po angielsku).

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Wszystkie prompty, teksty i języki są w pliku, więc działa bez internetu. Funkcja PWA/service worker wymaga udostępniania przez HTTPS (nie działa po otwarciu jako plik lokalny); linki zewnętrzne wymagają internetu.

## Licencja

MIT — zobacz plik LICENSE.

Teksty „O aplikacji” i „Warunki” w interfejsie (we wszystkich 16 językach) wskazują teraz tę samą licencję, MIT.

## Audyt

Audyt: 2026-10-10 — twierdzenia o sieci/przechowywaniu w README odpowiadają kodowi (jedyny `fetch` znajduje się w lokalnie generowanym service workerze, dla tego samego źródła; CSP `connect-src 'none'`). Licencja na stronie została ujednolicona we wszystkich językach (2026-10-11; obecnie MIT); uwaga w stopce jest teraz przetłumaczona na 15 języków.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie po angielsku

PromptVault to działająca po stronie klienta biblioteka promptów AI w jednym pliku (ponad 500 w 62 kategoriach według strony O aplikacji) z wyszukiwaniem (Ctrl+K), sortowaniem, kopiowaniem jednym kliknięciem, motywem jasnym/ciemnym i 16 językami interfejsu. W localStorage zapisuje tylko motyw, szerokość panelu bocznego, język i listę ulubionych oraz nie ładuje żadnych zasobów zewnętrznych; linki zewnętrzne otwierają się tylko po kliknięciu. Po pobraniu działa offline; opcjonalna funkcja PWA wymaga HTTPS. Licencja MIT.

## Historia / Dziennik zmian

### 1.2.7 — 2026-10-23

- Klucze pamięci lokalnej używają teraz prefiksu `promptvault.` (`FFF.store.migrate` przy uruchomieniu, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie zapasowe `.fff.json` nadal można importować.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.2.3 — 2026-10-22: Prawdziwy `sw.js` + manifest + ikony (nieprawidłowy service worker typu blob: usunięto, więc powłoka offline działa teraz po pierwszej wizycie); cztery wywołania alert()/confirm() zastąpiono komunikatami na stronie i oknem dialogowym; brakujące teksty „kopiowanie nie powiodło się” i „resetuj ulubione” dodano w 8 językach (potwierdzenie wyświetlało wcześniej surowy klucz); tekst ≥ 12 px na urządzeniach mobilnych.

- 1.2.2 — 2026-10-22: **poprawka**: etykieta (dla czytników ekranu) selektora języka podąża teraz za wybranym językiem.
### 1.2.1 — 2026-10-22
- Poprawki tłumaczeń: tytuły i tagi promptów są teraz przetłumaczone w ro, fr, it, es, pt, de i hu (wyszukiwanie i sortowanie działają w wybranym języku); etykiety dostępności i link pomijania podążają za językiem interfejsu. Treści promptów celowo pozostają po angielsku (wkleja się je do narzędzi AI).

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026
- Ulubione (☆/★ na karcie i w oknie promptu, pozycja „★ Ulubione” z licznikiem w panelu bocznym, zapis w `localStorage` pod `promptvault.fav`, 15 języków); polityka „Przechowywanie” aplikacji wymienia teraz także `promptvault.fav` (zamiast „trzech preferencji”).
- Naprawiono: globalny styl `aside` aplikacji był stosowany także do przycisku darowizn (`#tf-donate`), co powodowało biały prostokąt w rogu zrzutu ekranu i przycięty przycisk ✕; na urządzeniach mobilnych przycisk mógł zostać wypchnięty poza ekran. Reguła dla przycisku resetuje teraz odziedziczone właściwości.
- Odświeżono `screenshot.png` (1280×800, interfejs po rumuńsku).
- Okno promptu: interaktywne wypełnianie `[PLACEHOLDER]` (kopiowanie z wypełnionymi wartościami) i opcja „odpowiedź w języku interfejsu”, w 15 językach; przetestowano w Chromium (podgląd, schowek, 360 px bez przewijania poziomego).
- CSP: `script-src` na skrócie SHA-256, bez `'unsafe-inline'`.
- 23 atrybuty `onclick`/`onchange` w HTML zastąpiono delegowanym nasłuchiwaczem (`data-act`); zachowanie bez zmian (zweryfikowano: menu, wyszukiwanie, okno promptu, kopiowanie, język, motywy, okna prawne).
- Liczniki panelu bocznego (kategorie i podkategorie) podążają teraz za aktywnym wyszukiwaniem, więc odpowiadają wyświetlanym wynikom; bez wyszukiwania pozostają sumami (502 prompty, 62 kategorie, 162 podkategorie).
- W językach innych niż angielski pojawia się przetłumaczona uwaga: interfejs jest przetłumaczony, ale teksty promptów pozostają po angielsku (tłumaczenie 502 promptów na 14 języków nie zostało wykonane).
- `aside` dla przycisku darowizn (axe: 0 naruszeń).
