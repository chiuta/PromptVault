# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** muvazeneli (2.2.0). «Menim promptlarım» (ilâve etmek / tüzetmek / silmek / JSON'nı ithal ve ihraç etmek) 2.0.0 versiyasından berli «Menim şablonlarım» adı ile bar edi; 2.1.0 onı yañıdan adlandıra, körüngen «＋ Öz promptuñnı ilâve et» tüymesini ve add-i bir ithal biçimini ilâve ete; 2.2.0 süzgüçli ihtiyariy kategoriyalarnı ilâve ete.

**Oflayn:** evet. Bütün promptlar ve metinler `index.html` içindedir; sayfa hiç bir ağ talebi yapmay (CSP `connect-src 'none'`). Service worker (yalıñız HTTPS) faqat fayldı keşte saqlay.

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 daa

Bir HTML faylında, qıdıruv, kategoriyalar ve 16 tilde interfeysli bedava süni zekâ promptları kitapanesi.

**Canlı ilâve:** https://chiuta.github.io/PromptVault/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

PromptVault — süni zekâ vasıtaları içün promptlar kitapanesidir; kategoriyalarğa (yazuv, marketing, video ve audio, dizayn, programmalaştırma ve ilh.) köre tertiplengen. İlâvenin «Aqqında» sahifesine köre, 62 kategoriyada 500'den ziyade prompt bar. Er şey bir `index.html` faylındadır, hesapsız ve aqçasız; prompt bir basuv ile köçürile ve sevgen süni zekâ vasıtañızğa yapıştırıla.

## İmkânlar

- Promptlar arasında qıdıruv; kursornı qıdıruv maydanına keçirmek içün **Ctrl+K** (yaki Cmd+K) qısqa yolu.
- Yan panelde kategoriyalar ve alt kategoriyalar boyunca gezinüv (dar ekranlarda ☰ tüymesi ile açıla).
- Tertiplev: «Kelişken», «A→Z», «Z→A».
- Prompt penceresinde **[PLACEHOLDER] toldurmaq**: bütün 502 prompt `[TOPIC]` kibi yerler ihtiva ete; «Boşluqlarnı told» paneli er biri içün bir saha yarata, ögünden baquv canlı yañara ve «Promptnı köçür» toldurılğan metinni köçüre (qıymetler hiç yerde saqlanmay).
- **Cevapnı interfeys tilinde ber** (ingliz tilinden başqa tiller): prompt penceresinde soñuna «Please write your answer in <language>.» cümlesini ilâve etken bir tercih; promptnıñ ozü ingliz tilinde qala. Yañı metinler 16 tilge tercime etilgen.
- Er promptnıñ tafsilât penceresinde **Promptnı köçür** tüymesi, ve kartada **Köçür** tüymesi.
- Açıq / qaranğı tema (☀️ Açıq / 🌙 Qaranğı tüymesi); ilk açılışta sistema tercihini kete.
- 16 interfeys tili: ingliz, rumın, ispan, fransuz, alman, italyan, portugal, golland, leh, rus, arab, çin, yapon, koreý, türk, macar.
- Yan panelni sürüklep yaki tutqıç fokusta ekende sol/oñ oq tüymeleri, Home ve End ile ölçüsini deñiştirmek mümkün.
- **Sevgenler**: kartadaki ☆ tüymesi yaki prompt penceresindeki «☆ Sevgenlerge saqla» promptnı işaretley; yan paneldeki «★ Sevgenler» unsuru (sayğıçlı) olarnı köstere. Liste yalıñız bu brauzerde saqlana (`promptvault.fav`), 16 tilde.
- **Menim şablonlarım (2.0)**: `{{name}}` / `{{name|default}}` deñişkenli şablonlar, noldan yaki kitapanedeki er hangi promptan yaratıla («Şablon olaraq saqla»). Er saqlav — bir not ile bir versiya; tarih satır farqını (diff) redaktor ile ve keri qaytarmaqnı destekley. **Yerli A/B sınav**: eki versiyanı sayla, ekisini de aynı qıymetlerle toldurılğan alda ve diff ile kör, ve süni zekâ vasıtañızda qaysı yahşı çalışqanını yaz (hiç bir şey yollanmay). JSON ihraç/ithal (`promptvault.tpl`; yañı interfeys metinleri ingliz ve rumın tillerindedir, diger tiller ingliz tiline qayta).
- Malümat pencereleri: Mahremiyet, Şartlar, Saqlav, Aqqında; saqlanğan tercihlerni (ve tasdıqtan soñ sevgenlerni) temizlemek içün **Sıfırla** tüymesi.
- PWA olaraq qayd olmağa tırışa (manifest ve service worker kodtan yaratıla, yalıñız emin bağlanuv / HTTPS üzerinden).

## Qullanıcı qılavuzı

1. Sahifeni (yaki `index.html` faylını yerli) aç.
2. Yan paneldeki «Til» listesinden tilni sayla.
3. Yan paneldan kategoriya sayla yaki **Ctrl+K** bas ve qıdıruv maydanına bir açar söz yaz.
4. İstegen olsañ, tertipni «Tertiple» listesi ile deñiştir.
5. Tam promptnı açmaq içün kartağa bas; panoğa köçürmek içün **Promptnı köçür** bas. Brauzer köçürmeni bloklasa, ilâve seni qolınen saylap köçürmege soray.
6. Pencerenı **Qapat** ile, ✕ ile yaki **Esc** ile qapat.
7. Saqlanğan ayarlarnı (tema, panel eni, til, sevgenler) temizlemek içün alt kısımdaki **Sıfırla**'nı bas.

## Menim öz promptlarım (ilâve etmek, tüzetmek, silmek, ithal / ihraç)

Yan panelde **«Menim promptlarım ve şablonlarım»** (sayğıç) ve **«＋ Öz promptuñnı ilâve et»** tüymesi bar (imkân 2.0.0'dan berli «Menim şablonlarım» olaraq bar edi; bu bölümniñ metinleri ingliz ve rumın tillerindedir, diger tiller ingliz tilini köstere).

- **İlâve etmek:** tüyme at ve metinli bir redaktor aça. Deñişkenler ihtiyariy: `{{name}}` yaki `{{name|default}}` sahalarnı ve canlı ögünden baquvnı yarata; deñişkensiz prompt add-i prompt kibi çalışa. Kitapanedeki er hangi prompt da «Şablon olaraq saqla» ile köçürilip ola.
- **Tüzetmek:** «Versiyanı saqla» ihtiyariy not ile yañı bir versiya saqlay; satır farqlı (diff) versiya tarihi, keri qaytarmaq, versiyanı silmek ve eki versiya arasında yerli A/B muqayese.  Ad yazğan sırada saqlana.
- **Silmek:** «Şablonnı sil» (tasdıqnen) promptnı bütün versiyaları ve sınavları ile beraber ketere.
- **İhraç:** «Promptlarımnı ihraç et (JSON)» `promptvault-templates.json` faylını saqlay: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **İthal:** «Promptlarnı ithal et (JSON)» (1) şu faylnı (promptlar evelki kibi kopiya olaraq ilâve etile) yaki (2) **qol ile yazılğan add-i bir biçimni** qabul ete: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` yaki `{"prompts":[…]}`; `title` / `prompt` açarları taqma ad olaraq qabul etile, `note` ihtiyariy. Add-i biçimde, bar olğan bir prompt ile aynı adlı ve aynı metinli unsurlar atlana (aynı faylnı tekrar ithal etmek kopiya yaratmay). Cek: 200 prompt, er biri 20 000 işaret, 5 MB'qadar fayllar.
- Er şey `localStorage` içinde qala (`promptvault.tpl`), hiç bir yerge hiç bir şey yollanmay. PromptVault'ta **API açarları yoq**, onıñ içün süni zekâ ilâvelerine ilâve etilgen parol ile şifrelev bu yerde kerek degil.
- Sınavlar: `node tests/own-prompts.test.mjs` (ilâve etmek, tüzetmek, silmek, ihraç, eki ithal biçimi, yaramaz fayllar, saqlanuv, 360 px) ve `node tests/templates.test.mjs`.

**Kategoriyalar (2.2.0'dan berli, ihtiyariy):** er promptnıñ kategoriyası ola bile (qısqa serbest metinli işaret, 40 işaretke qadar; teklifler onsuz da qullanğan kategoriyalarıñızdan kele). Eñ az bir kategoriya olsa, promptlar listesiniñ üstünde süzgüç peyda ola. İhraç biçimi kategoriyanı saqlay (`cat` sahası); add-i ithal biçimi `category` yaki `cat` qabul ete. Kategoriyasız eski promptlar çalışmağa devam ete. Metinler ingliz ve rumın tillerindedir (diger tiller ingliz tilini köstere). Sınav: `node tests/categories.test.mjs`.

## Mahremiyet ve ağ

- **Yerli saqlav (localStorage):** tört açar, `promptvault.theme` (tema), `promptvault.sw` (yan panel eni), `promptvault.lang` (til) ve `promptvault.fav` (sevgen başlıqlar listesi). Cookie'ler qullanılmay. Malümatlar cihazdan çıqmay.
- **Ağ:** ilâvenıñ kodunda üçünci taraf serverlerge talepler, şeyle de tışarıdan yüklengen skriptler, şriftler yaki resimler yoq. İlâvedeki bağlantılar (Buy Me a Coffee, alexio.tf, GitHub) yalıñız basqanıñızda açıla.
- Yerli yaratılğan service worker aynı menşege GET taleplerini tuta ve soñra tekrar qullanmaq içün keşte saqlay; başqa hostlarğa muracaat etmey.
- İlâvede analitika yaki telemetriya yoq.

## Cekler ve mesuliyetten voz keçüv

Promptlar şablondır, tavsiye degil. Sağlıq, ruhiy sağlıq, tıp, ququq, muhasebe/vergi, yatırım/trading ve sığorta kategoriyaları sırf malümat içündir ve mutahassısnı deñiştirmey; süni zekâ yaratqan neticeler tekşerilmelidir. Bu aqqında bir not yan panelniñ alt kısmında (ingliz tilinde) kösterile.

## Yerli / oflayn qullanuv

`index.html` faylını yükle ve brauzerde aç. Bütün promptlar, metinler ve tiller faylda, onıñ içün internetsiz çalışa. PWA/service worker imkânı HTTPS üzerinden hızmet etilüvni talap ete (yerli fayl olaraq açılğanda çalışmay); tışqı bağlantılar internet talap ete.

## Lisenziya

MIT — LICENSE faylına baq.

İnterfeystekı «Aqqında» ve «Şartlar» metinleri (16 tilniñ episi) endi aynı lisenziyanı, MIT'ni köstere.

## Teftiş

Teftiş: 2026-10-10 — README'deki ağ/saqlav iddiaları kodğa uyğundır (yegane `fetch` yerli yaratılğan service worker'dadır, aynı menşe içün; CSP `connect-src 'none'`). Sahifedeki lisenziya bütün tillerde birleştirildi (2026-10-11; şimdi MIT); alt kısımdaki mesuliyetten voz keçüv notu endi 15 tilge tercime etilgen.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alaqa: alexio@trom.tf

## İngliz tilinde hulâsa

PromptVault — bir fayllı, müşteri tarafındaki süni zekâ promptları kitapanesidir («Aqqında» sahifesine köre 62 kategoriyada 500+); qıdıruv (Ctrl+K), tertiplev, bir basuv ile köçürüv, açıq/qaranğı tema ve 16 interfeys tili bar. localStorage'da yalıñız temanı, yan panel enini, tilni ve sevgenler listesini saqlay ve üçünci taraf resurslarnı yüklemey; tışqı bağlantılar yalıñız basqanda açıla. Yüklengen soñ oflayn çalışa; ihtiyariy PWA imkânı HTTPS talap ete. Lisenziya: MIT.

## Tarih / Deñişiklikler jurnalı

### 1.2.7 — 2026-10-23

- Yerli saqlav açarları endi `promptvault.` ön ekini qullana (başlanğıçta, er hangi oqumadan evel `FFF.store.migrate`): bar olğan malümatlar avtomatik saqlana, ve eski `.fff.json` ihtiyat nusqaları aman da ithal etilip ola.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuvuşuv maqsatları ve eñ az metin ölçüsi; tuvuşuv maqsatları ve metin ölçüsi tüzetildi.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterasiya, clickjacking'ke qarşı qorçalav
- 1.2.3 — 2026-10-22: Aqiqiy `sw.js` + manifest + işaretçikler (yaramaz blob: service worker çıqarıldı, onıñ içün oflayn qabuq endi birinci ziyaretten soñ çalışa); tört alert()/confirm() çağırışı sahife ichindeki bildirimler ve bir diyalog ile deñiştirildi; yoq «köçürüv olmadı» ve «sevgenlerni sıfırla» metinleri 8 tilge ilâve etildi (tasdıq evelden ham bir açarnı köstere edi); mobilde metin ≥ 12 px.

- 1.2.2 — 2026-10-22: **tüzetme**: til sayloçısınıñ (ekran oquvcısı içün) etiketi endi saylanğan tilni kete.
### 1.2.1 — 2026-10-22
- Tercime tüzetmeleri: prompt başlıqları ve etiketleri endi ro, fr, it, es, pt, de ve hu tillerinde tercime etilgen (qıdıruv ve tertiplev saylanğan tilde çalışa); erişilebilirlik etiketleri ve keçip ketüv bağlantısı interfeys tilini kete. Prompt metinleri bilgen alda ingliz tilinde qala (olar süni zekâ vasıtalarına yapıştırıla).

### 1.1.0 — 2026-10-14
- Malümatnıñ ihtiyat nusqası ve etiketlenüvi (fff-kit).

### 12 oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilâvede kösterile

### 11 oktyabr 2026
- Sevgenler (kartada ve prompt penceresinde ☆/★, yan panelde sayğıçlı «★ Sevgenler» unsuru, `promptvault.fav` altında `localStorage`'da saqlanuv, 15 til); ilâvenıñ «Saqlav» siyasetı endi `promptvault.fav`'nı da sanay («üç tercih» yerine).
- Tüzetildi: ilâvenıñ umumiy `aside` stili bağış hapına da (`#tf-donate`) qullanıla edi, bu ekran körünişiniñ buçağındaki aq to'rtburçlıqnı ve kesilgen ✕ tüymesini sebep ete edi; mobilde hap ekrandan tışqarığa itilip ola edi. Hap qaidesi endi mirasqa qalğan hasiyetlerni sıfırlay.
- `screenshot.png` yañartıldı (1280×800, interfeys rumın tilinde).
- Prompt penceresi: `[PLACEHOLDER]`larnıñ interaktiv toldurılması (toldurılğan qıymetlerle köçürüv) ve «cevapnı interfeys tilinde ber» tercihi, 15 tilde; Chromium'da sınaldı (ögünden baquv, pano, gorizontal sürüştirmesiz 360 px).
- CSP: `script-src` SHA-256 hash üzerinde, `'unsafe-inline'` olmadan.
- HTML'deki 23 `onclick`/`onchange` atributı delegirlengen bir dinleyici (`data-act`) ile deñiştirildi; hareket deñişmedi (tekşerildi: menü, qıdıruv, prompt penceresi, köçürüv, til, temalar, ququqiy pencereler).
- Yan panel sayğıçları (kategoriyalar ve alt kategoriyalar) endi faal qıdıruvnı kete, onıñ içün körsetilgen neticelerge uyğun kele; qıdıruvsız olarda jemi sanlar qala (502 prompt, 62 kategoriya, 162 alt kategoriya).
- İngliz tilinden başqa tillerde tercime etilgen bir not peyda ola: interfeys tercime etilgen, amma prompt metinleri ingliz tilinde qala (502 promptnıñ 14 tilge tercimesi yapılmadı).
- Bağış hapı içün `aside` (axe: 0 bozuv).
