# PromptVault

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı (2.2.0). "İstemlerim" (ekleme / düzenleme / silme / JSON içe-dışa aktarma) 2.0.0'dan beri "Şablonlarım" adıyla vardı; 2.1.0 adını değiştirir, görünür bir "＋ Kendi istemini ekle" düğmesi ve basit bir içe aktarma biçimi ekler; 2.2.0 filtreli isteğe bağlı kategoriler ekler.

**Çevrimdışı:** evet. Tüm istemler ve metinler `index.html` içindedir; sayfa hiçbir ağ isteği yapmaz (CSP `connect-src 'none'`). Service worker (yalnızca HTTPS) sadece dosyayı önbelleğe alır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar** + 8 dil daha

Tek bir HTML dosyasında, arama, kategoriler ve 16 dilde arayüzü olan ücretsiz bir yapay zekâ istemi kütüphanesi.

**Canlı uygulama:** https://chiuta.github.io/PromptVault/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

PromptVault, yapay zekâ araçları için kategorilere (yazı, pazarlama, video ve ses, tasarım, programlama vb.) göre düzenlenmiş bir istem kütüphanesidir. Uygulamanın "Hakkında" sayfasına göre 62 kategoride 500'den fazla istem içerir. Her şey tek bir `index.html` dosyasındadır; hesap ve ödeme gerekmez; istem tek tıkla kopyalanır ve tercih ettiğiniz yapay zekâ aracına yapıştırılır.

## Özellikler

- İstemler içinde arama; imleci arama alanına götürmek için **Ctrl+K** (veya Cmd+K) kısayolu.
- Bir yan panelde kategori ve alt kategorilere göre gezinme (dar ekranlarda ☰ düğmesiyle açılır).
- Sıralama: "Varsayılan", "A→Z", "Z→A".
- İstem penceresinde **[PLACEHOLDER] doldurma**: 502 istemin hepsi `[TOPIC]` gibi yer tutucular içerir; "Boşlukları doldur" paneli her biri için bir alan oluşturur, önizleme canlı güncellenir ve "İstemi kopyala" doldurulmuş metni kopyalar (değerler hiçbir yere kaydedilmez).
- **Yanıtı arayüz dilinde ver** (İngilizce dışındaki diller): istem penceresinde, sonuna "Please write your answer in <language>." cümlesini ekleyen bir seçenek; istemin kendisi İngilizce kalır. Yeni metinler 16 dile çevrilmiştir.
- Her istemin ayrıntı penceresinde **İstemi kopyala** düğmesi, ayrıca kartta bir **Kopyala** düğmesi.
- Açık / koyu tema (☀️ Açık / 🌙 Koyu düğmesi); ilk çalıştırmada sistem tercihini izler.
- 16 arayüz dili: İngilizce, Rumence, İspanyolca, Fransızca, Almanca, İtalyanca, Portekizce, Felemenkçe, Lehçe, Rusça, Arapça, Çince, Japonca, Korece, Türkçe, Macarca.
- Yan panel, sürükleyerek veya tutamaç odaktayken sol/sağ ok tuşları, Home ve End ile yeniden boyutlandırılabilir.
- **Favoriler**: kartın üzerindeki ☆ düğmesi veya istem penceresindeki "☆ Favorilere kaydet" bir istemi işaretler; yan paneldeki "★ Favoriler" öğesi (sayaçlı) bunları listeler. Liste yalnızca bu tarayıcıda tutulur (`promptvault.fav`), 16 dilde.
- **Şablonlarım (2.0)**: `{{name}}` / `{{name|default}}` değişkenli şablonlar; sıfırdan ya da kütüphanedeki herhangi bir istemden ("Şablon olarak kaydet") oluşturulur. Her kayıt, notlu bir sürümdür; geçmiş, düzenleyiciyle satır farkını (diff) ve geri yüklemeyi destekler. **Yerel A/B testi**: iki sürüm seçin, ikisini de aynı değerlerle doldurulmuş olarak ve farkla birlikte görün, yapay zekâ aracınızda hangisinin daha iyi çalıştığını kaydedin (hiçbir şey gönderilmez). JSON dışa/içe aktarma (`promptvault.tpl`; yeni arayüz metinleri İngilizce ve Rumence'dir, diğer diller İngilizceye döner).
- Bilgi pencereleri: Gizlilik, Koşullar, Depolama, Hakkında; kaydedilmiş tercihleri (ve onaydan sonra favorileri) silmek için bir **Sıfırla** düğmesi.
- PWA olarak kaydolmaya çalışır (manifest ve service worker koddan üretilir, yalnızca güvenli bağlantı / HTTPS üzerinden).

## Kullanım kılavuzu

1. Sayfayı (veya yerelde `index.html` dosyasını) açın.
2. Kenar çubuğundaki "Dil" listesinden dili seçin.
3. Kenar çubuğundan bir kategori seçin veya **Ctrl+K** tuşlarına basıp arama alanına bir anahtar sözcük yazın.
4. İsteğe bağlı olarak sırayı "Sırala" listesiyle değiştirin.
5. Tam istemi açmak için bir karta tıklayın; panoya kopyalamak için **İstemi kopyala**'ya basın. Tarayıcı kopyalamayı engellerse uygulama sizden elle seçip kopyalamanızı ister.
6. Pencereyi **Kapat** ile, ✕ ile veya **Esc** ile kapatın.
7. Kayıtlı ayarları (tema, panel genişliği, dil, favoriler) silmek için alt bilgideki **Sıfırla**'ya basın.

## Kendi istemlerim (ekleme, düzenleme, silme, içe / dışa aktarma)

Kenar çubuğunda **"İstemlerim ve şablonlarım"** (sayaçlı) ve bir **"＋ Kendi istemini ekle"** düğmesi bulunur (özellik 2.0.0'dan beri "Şablonlarım" olarak vardı; bu bölümün metinleri İngilizce ve Rumence'dir, diğer diller İngilizce gösterir).

- **Ekle:** düğme, bir ad ve bir metin içeren bir düzenleyici açar. Değişkenler isteğe bağlıdır: `{{name}}` veya `{{name|default}}` alanlar ve canlı önizleme oluşturur; değişkensiz bir istem sade bir istem olarak çalışır. Kütüphanedeki herhangi bir istem de "Şablon olarak kaydet" ile kopyalanabilir.
- **Düzenle:** "Sürümü kaydet", isteğe bağlı bir notla yeni bir sürüm saklar; satır farkı (diff), geri yükleme, sürüm silme ve iki sürüm arasında yerel A/B karşılaştırması içeren sürüm geçmişi. Ad, yazdıkça kaydedilir.
- **Sil:** "Şablonu sil" (onayla) istemi tüm sürümleri ve testleriyle birlikte kaldırır.
- **Dışa aktar:** "İstemlerimi dışa aktar (JSON)", `promptvault-templates.json` dosyasını kaydeder: `{"app":"promptvault","kind":"templates","v":1,"items":[{"id","name","vals","versions":[{"n","ts","text","note"}],"tests":[…]}]}`.
- **İçe aktar:** "İstemleri içe aktar (JSON)" (1) bu dosyayı (istemler, eskiden olduğu gibi kopya olarak eklenir) veya (2) **elle yazılmış basit bir biçimi** kabul eder: `[{"name":"Summary","text":"Summarise in 3 points: {{text}}"}]` veya `{"prompts":[…]}`; `title` / `prompt` anahtarları takma ad olarak kabul edilir, `note` isteğe bağlıdır. Basit biçimde, mevcut bir istemle aynı ada ve metne sahip öğeler atlanır (aynı dosyayı yeniden içe aktarmak kopya oluşturmaz). Sınır: 200 istem, her biri 20.000 karakter, 5 MB'a kadar dosyalar.
- Her şey `localStorage` içinde kalır (`promptvault.tpl`), hiçbir yere hiçbir şey gönderilmez. PromptVault'ta **API anahtarı yoktur**, bu nedenle yapay zekâ uygulamalarına eklenen parolayla şifreleme burada gerekli değildir.
- Testler: `node tests/own-prompts.test.mjs` (ekleme, düzenleme, silme, dışa aktarma, iki içe aktarma biçimi, geçersiz dosyalar, kalıcılık, 360 px) ve `node tests/templates.test.mjs`.

**Kategoriler (2.2.0'dan beri, isteğe bağlı):** her istemin bir kategorisi olabilir (en fazla 40 karakterlik kısa, serbest metin bir etiket; öneriler zaten kullandığınız kategorilerden gelir). En az bir kategori varsa istem listesinin üzerinde bir filtre belirir. Dışa aktarma biçimi kategoriyi korur (`cat` alanı); basit içe aktarma biçimi `category` veya `cat` kabul eder. Kategorisi olmayan eski istemler çalışmaya devam eder. Metinler İngilizce ve Rumence'dir (diğer diller İngilizce gösterir). Test: `node tests/categories.test.mjs`.

## Gizlilik ve ağ

- **Yerel depolama (localStorage):** dört anahtar; `promptvault.theme` (tema), `promptvault.sw` (yan panel genişliği), `promptvault.lang` (dil) ve `promptvault.fav` (favori başlıkların listesi). Çerez kullanılmaz. Veriler cihazdan çıkmaz.
- **Ağ:** uygulamanın kodu üçüncü taraf sunuculara istek, ayrıca dışarıdan yüklenen betik, yazı tipi veya görsel içermez. Uygulamadaki bağlantılar (Buy Me a Coffee, alexio.tf, GitHub) yalnızca tıklarsanız açılır.
- Yerel olarak üretilen service worker, aynı kaynağa yapılan GET isteklerini yakalar ve daha sonra yeniden kullanmak üzere önbelleğe alır; başka sunucularla iletişim kurmaz.
- Uygulama analiz veya telemetri içermez.

## Sınırlamalar ve sorumluluk reddi

İstemler şablondur, tavsiye değildir. Sağlık, ruh sağlığı, tıp, hukuk, muhasebe/vergi, yatırım/alım satım ve sigorta kategorileri kesinlikle bilgilendirme amaçlıdır ve bir uzmanın yerini tutmaz; yapay zekâ tarafından üretilen sonuçlar doğrulanmalıdır. Bu yönde bir not, kenar çubuğunun alt bilgisinde (İngilizce) gösterilir.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın. Tüm istemler, metinler ve diller dosyanın içindedir, bu yüzden internetsiz çalışır. PWA/service worker özelliği HTTPS üzerinden sunulmayı gerektirir (yerel dosya olarak açıldığında çalışmaz); dış bağlantılar internet gerektirir.

## Lisans

MIT — LICENSE dosyasına bakın.

Arayüzdeki "Hakkında" ve "Koşullar" metinleri (16 dilin hepsinde) artık aynı lisansı, MIT'yi belirtir.

## Denetim

Denetim: 2026-10-10 — README'deki ağ/depolama iddiaları koda uyar (tek `fetch`, yerel olarak üretilen service worker'dadır, aynı kaynak içindir; CSP `connect-src 'none'`). Sayfadaki lisans tüm dillerde birleştirildi (2026-10-11; şu an MIT); alt bilgideki sorumluluk reddi notu artık 15 dile çevrilmiştir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## İngilizce özet

PromptVault, arama (Ctrl+K), sıralama, tek tıkla kopyalama, açık/koyu tema ve 16 arayüz diliyle (Hakkında sayfasına göre 62 kategoride 500+) tek dosyalık, istemci tarafı bir yapay zekâ istemi kütüphanesidir. localStorage'da yalnızca temayı, yan panel genişliğini, dili ve favori listenizi saklar ve üçüncü taraf kaynak yüklemez; dış bağlantılar yalnızca tıklamayla açılır. İndirildiğinde çevrimdışı çalışır; isteğe bağlı PWA özelliği HTTPS gerektirir. MIT lisanslıdır.

## Geçmiş / Değişiklik günlüğü

### 1.2.7 — 2026-10-23

- Yerel depolama anahtarları artık `promptvault.` önekini kullanır (başlangıçta, herhangi bir okumadan önce `FFF.store.migrate`): mevcut veriler otomatik korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama gaspına (clickjacking) karşı koruma
- 1.2.3 — 2026-10-22: Gerçek `sw.js` + manifest + simgeler (geçersiz blob: service worker kaldırıldı, böylece çevrimdışı kabuk artık ilk ziyaretten sonra çalışır); dört alert()/confirm() çağrısı sayfa içi bildirimler ve bir iletişim kutusuyla değiştirildi; eksik "kopyalama başarısız" ve "favorileri sıfırla" metinleri 8 dile eklendi (onay önceden ham bir anahtar gösteriyordu); mobilde metin ≥ 12 px.

- 1.2.2 — 2026-10-22: **düzeltme**: dil seçicisinin (ekran okuyucu) etiketi artık seçilen dili izler.
### 1.2.1 — 2026-10-22
- Çeviri düzeltmeleri: istem başlıkları ve etiketleri artık ro, fr, it, es, pt, de ve hu dillerinde çevrilmiştir (arama ve sıralama seçilen dilde çalışır); erişilebilirlik etiketleri ve içeriğe atla bağlantısı arayüz dilini izler. İstem gövdeleri bilerek İngilizce kalır (yapay zekâ araçlarına yapıştırılırlar).

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026
- Favoriler (kartta ve istem penceresinde ☆/★, yan panelde sayaçlı "★ Favoriler" öğesi, `promptvault.fav` altında `localStorage` kalıcılığı, 15 dil); uygulamanın "Depolama" politikası artık `promptvault.fav`'ı da listeler ("üç tercih" yerine).
- Düzeltildi: uygulamanın genel `aside` stili bağış hapına (`#tf-donate`) de uygulanıyordu; bu, ekran görüntüsünün köşesinde beyaz dikdörtgene ve kırpılmış ✕ düğmesine yol açıyordu; mobilde hap ekran dışına itilebiliyordu. Hap kuralı artık miras alınan özellikleri sıfırlıyor.
- `screenshot.png` yenilendi (1280×800, arayüz Rumence).
- İstem penceresi: `[PLACEHOLDER]`'ların etkileşimli doldurulması (doldurulmuş değerlerle kopyalama) ve "yanıtı arayüz dilinde ver" seçeneği, 15 dilde; Chromium'da test edildi (önizleme, pano, yatay kaydırmasız 360 px).
- CSP: `script-src` SHA-256 özetiyle, `'unsafe-inline'` olmadan.
- HTML'deki 23 `onclick`/`onchange` özniteliği devredilmiş bir dinleyiciyle (`data-act`) değiştirildi; davranış değişmedi (doğrulandı: menü, arama, istem penceresi, kopyalama, dil, temalar, yasal pencereler).
- Kenar çubuğu sayaçları (kategoriler ve alt kategoriler) artık etkin aramayı izler, böylece görüntülenen sonuçlarla eşleşir; arama yokken toplamlar olarak kalır (502 istem, 62 kategori, 162 alt kategori).
- İngilizce dışındaki dillerde çevrilmiş bir not görünür: arayüz çevrilmiştir ancak istem metinleri İngilizce kalır (502 istemin 14 dile çevrilmesi yapılmadı).
- Bağış hapı için `aside` (axe: 0 ihlal).
