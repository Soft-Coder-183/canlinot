# CanlıNote — arayüz prototipi

Öğrenciler ders materyallerini yükler, yapay zekâ bunlardan **animasyonlu ve
düzenlenebilir bir çalışma kağıdı** üretir. Bu depo o ürünün **ön yüz
prototipidir**: gerçek yapay zekâ ve arka uç yoktur, tüm veriler mock'tur ve
tarayıcının `localStorage`'ında saklanır (sayfayı yenileyince kaybolmaz).

## Kurulum

```bash
npm install
npm run dev
```

Ardından http://localhost:3000 adresini aç. Başka bir servis, ortam değişkeni ya
da API anahtarı gerekmez. Node 20+ yeterli.

## 60 saniyede dene

Uygulama açılır açılmaz iki dolu örnek notla karşılaşırsın. Hızlı tur:

1. **Türev — Zincir Kuralı** notunda animasyon bloğuna in, **Adım adım**'a
   birkaç kez bas — formül adım adım kurulur.
2. **Fizyoloji — Aksiyon Potansiyeli** notunda **Oynat**'a bas — zar potansiyeli
   eğrisi evre evre çizilir, her adımda açık iyon kanalı vurgulanır.
3. Herhangi bir bloğun köşesindeki **Sor / değiştir**'e tıkla, “Bunu daha basit
   anlat” de — blok yerinde güncellenir, sürüm artar, **Geri al** çıkar.
4. **Yeni not** → “Demo için örnek dosya ekle” ile üç sekmeye kaynak at, bir tarz
   seç, **Notu üret**'e bas.
5. Tüm notları silersen karşılama ekranı çıkar; **Örnek notları geri yükle** ile
   başa dönersin.

Diğer komutlar: `npm run build` (üretim derlemesi), `npx eslint .` (lint),
`npx tsc --noEmit` (tip kontrolü).

## Ekran akışı

**1 · Karşılama (boş durum).** Hiç not yokken ürünün üç adımını anlatan
karşılama ekranı çıkar. “Örnek notları geri yükle” ile iki dolu örnek nota her an
geri dönebilirsin — sunum sırasında sıfırlamak için pratiktir.

**2 · Yeni not akışı (3 adım).**

1. **Kaynakları ekle** — üç ayrı sekme: *Notlar & slaytlar*, *Çıkmış sınavlar*,
   *Kitap bölümleri*. Her sekmeye sürükle-bırak ya da dosya seçerek ekleme
   yapılır; eklenen dosyalar tür etiketi ve sahte sayfa sayısıyla listelenir.
   Gerçek dosyan yoksa “Demo için örnek dosya ekle” yeter.
2. **Tarzını seç** — İşlem ağırlıklı · Basit ve uzun · Görsel ağırlıklı ·
   Dengeli. Altta opsiyonel serbest istek kutusu (“ör. integrale ağırlık ver”).
3. **Notu üret** — özet ekranından sonra ~4 saniyelik sahte üretim ekranı akar
   (“Metin çıkarılıyor… Bölümler yazılıyor… Animasyonlar hazırlanıyor…”), sonra
   not açılır. Seçilen tarz blok dağılımını gerçekten değiştirir: görselde iki
   animasyon sahnesi, işlem ağırlıklıda üç çözümlü soru üretilir.

**3 · Not görünümü.** Kağıt blok blok akar. Blok türleri: **özet** (önemli
kelimeler mor vurgulu), **tanım**, **animasyon**, **örnek soru** (çözüm “göster”
ile açılır) ve **cheatsheet**. Her bloğun altında kaynağa atıf satırı bulunur:
“Slayt 3 · s. 14”. Üst barda not başlığı, mod rozeti, sürüm göstergesi (v1, v2…)
ve “PDF indir” (mock) yer alır.

**4 · Canlı düzenleme.** Bloğun köşesinde hover'da çıkan **“Sor / değiştir”**
butonu sağdan sohbet panelini açar. Mesaj yazılınca ~1,5 saniye sonra sahte cevap
gelir, blok görünür biçimde güncellenir (değişen blok kısa süre mor vurgulanır),
sürüm bir artar ve **“Geri al”** belirir.

**5 · Kenar çubuğu.** Üstte “Yeni not”, altında çalışma kağıdı listesi (başlık +
ders + tarih + mod). Sağ tık ya da üç nokta menüsünden **yeniden adlandır** ve
**sil** (silmeden önce onay sorulur). En altta mock kullanıcı alanı.

## İçi dolu örnek notlar

- **Türev — Zincir Kuralı** (işlem ağırlıklı) — formülün adım adım kurulduğu SVG
  animasyonu, iki çözümlü sınav sorusu, sınav kalıpları cheatsheet'i.
- **Fizyoloji — Aksiyon Potansiyeli** (görsel ağırlıklı) — zar potansiyeli
  eğrisinin evre evre çizildiği, her adımda açık iyon kanalının vurgulandığı
  animasyon.

## Teknoloji ve dosya düzeni

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. Arka uç yok.

```
app/
  layout.tsx           kök düzen, StoreProvider
  page.tsx             kabuk: kenar çubuğu + aktif görünüm
  globals.css          mor tema (#5B2D82) ve animasyon keyframe'leri
components/
  Sidebar.tsx          not listesi, yeniden adlandır / sil, mobil çekmece
  NewNoteFlow.tsx      3 adımlı yeni not akışı
  SourcePanel.tsx      üç sekmeli kaynak ekleme (sürükle-bırak)
  ModePicker.tsx       4 tarz kartı + serbest istek
  GeneratingScreen.tsx sahte üretim ekranı
  NoteView.tsx         çalışma kağıdı ekranı, üst bar
  SheetBlock.tsx       blok türlerinin render'ı
  AnimationPlayer.tsx  oynat / duraklat / adım adım SVG sahneleri
  ChatPanel.tsx        blok bazlı sohbet ve geri alma
  EmptyState.tsx       karşılama ekranı
lib/
  types.ts             Note, Block, SourceFile tipleri
  mock-data.ts         iki örnek not
  mock-ai.ts           sahte üretim ve blok düzenleme mantığı
  store.tsx            durum yönetimi + localStorage kalıcılığı
```

Kayıtlı veriyi tamamen temizlemek için tarayıcı konsolunda:
`localStorage.removeItem("canlinote:v1")`.

## Bilinçli sınırlar

Prototip; gerçek dosya işleme, gerçek model çağrısı, PDF çıktısı ve kullanıcı
hesabı yoktur. Yüklenen dosyaların yalnızca adı okunur, içeriği hiçbir yere
gönderilmez.
