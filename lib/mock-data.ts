import type { Note } from "./types";

export const SAMPLE_NOTES: Note[] = [
  {
    id: "note-turev-zincir",
    title: "Türev — Zincir Kuralı",
    subject: "Matematik",
    createdAt: "2026-07-24T09:30:00.000Z",
    mode: "islem",
    version: 2,
    sources: [
      { id: "s1", name: "Analiz-1_Hafta6_Turev.pdf", pages: 32, kind: "notlar" },
      { id: "s2", name: "2024_Vize_Sorulari.pdf", pages: 6, kind: "sinavlar" },
      { id: "s3", name: "Thomas_Calculus_Bolum3.pdf", pages: 48, kind: "kitap" },
    ],
    blocks: [
      {
        id: "b1",
        type: "ozet",
        title: "Zincir kuralı nedir?",
        content:
          "Bir fonksiyonun içinde başka bir fonksiyon varsa, yani **bileşke fonksiyon** ile çalışıyorsak, türevi tek adımda alamayız. Zincir kuralı bize şunu söyler: önce **dış fonksiyonun** türevini al, iç fonksiyonu olduğu gibi bırak; sonra bunu **iç fonksiyonun** türeviyle çarp. Kısacası türev, halkaları birbirine bağlı bir zincir gibi **dışarıdan içeriye** doğru ilerler.",
        citation: "Slayt 3 · s. 14",
      },
      {
        id: "b2",
        type: "tanim",
        term: "Zincir Kuralı (Chain Rule)",
        content:
          "f ve g türevlenebilir fonksiyonlar olmak üzere, y = f(g(x)) bileşke fonksiyonunun türevi: (f∘g)'(x) = f'(g(x)) · g'(x). Leibniz gösterimiyle: dy/dx = (dy/du) · (du/dx), burada u = g(x).",
        citation: "Thomas Calculus · Bölüm 3.6 · s. 152",
      },
      {
        id: "b3",
        type: "animasyon",
        title: "Adım adım: y = (3x² + 1)⁵ türevi",
        animation: "zincir-kurali",
        caption:
          "Dış fonksiyon kuvvet, iç fonksiyon polinom. Animasyon her adımda hangi parçanın türevlendiğini gösterir.",
        citation: "Slayt 7 · s. 21",
      },
      {
        id: "b4",
        type: "soru",
        question:
          "y = sin(4x³ − 2x) fonksiyonunun türevini bulunuz.",
        solution:
          "Dış fonksiyon sin(u), iç fonksiyon u = 4x³ − 2x.\n\n1) Dışın türevi: cos(u) = cos(4x³ − 2x)\n2) İçin türevi: u' = 12x² − 2\n3) Çarp: y' = cos(4x³ − 2x) · (12x² − 2)\n\nSonuç: y' = (12x² − 2)·cos(4x³ − 2x)",
        citation: "2024 Vize · Soru 3 · s. 2",
      },
      {
        id: "b5",
        type: "soru",
        question: "f(x) = √(x² + 9) ise f'(1) kaçtır?",
        solution:
          "f(x) = (x² + 9)^(1/2) yazalım.\n\n1) Dışın türevi: (1/2)(x² + 9)^(−1/2)\n2) İçin türevi: 2x\n3) Çarp: f'(x) = (1/2)(x² + 9)^(−1/2) · 2x = x / √(x² + 9)\n\nx = 1 için: f'(1) = 1 / √10 ≈ 0,316",
        citation: "Thomas Calculus · Alıştırma 3.6 · s. 158",
      },
      {
        id: "b6",
        type: "cheatsheet",
        title: "Sınavda işine yarayacak kalıplar",
        items: [
          "[f(g(x))]' = f'(g(x)) · g'(x) — önce dış, sonra iç",
          "[sin u]' = cos u · u'   ·   [cos u]' = −sin u · u'",
          "[eᵘ]' = eᵘ · u'   ·   [ln u]' = u' / u",
          "[uⁿ]' = n·uⁿ⁻¹ · u'   ·   [√u]' = u' / (2√u)",
          "Üç katmanlı bileşkede kural zincirlenir: f'(g(h(x))) · g'(h(x)) · h'(x)",
          "Klasik hata: iç türevi (u') ile çarpmayı unutmak — puanın yarısı burada gider",
        ],
        citation: "Slayt 12 · s. 30",
      },
    ],
  },
  {
    id: "note-aksiyon-potansiyeli",
    title: "Fizyoloji — Aksiyon Potansiyeli",
    subject: "Tıp / Fizyoloji",
    createdAt: "2026-07-27T14:05:00.000Z",
    mode: "gorsel",
    version: 1,
    sources: [
      { id: "s4", name: "Fizyoloji_Ders4_Sinir.pptx", pages: 45, kind: "notlar" },
      { id: "s5", name: "Guyton_Bolum5.pdf", pages: 26, kind: "kitap" },
    ],
    blocks: [
      {
        id: "c1",
        type: "ozet",
        title: "Aksiyon potansiyeli tek bakışta",
        content:
          "Sinir hücresi dinlenim halindeyken içi dışına göre **negatiftir** (yaklaşık −70 mV). Uyarı **eşik değere** ulaşınca voltaj kapılı **Na⁺ kanalları** açılır, hücre içine sodyum dolar ve zar hızla **depolarize** olur. Zirveye çıkıldığında sodyum kanalları kapanır, **K⁺ kanalları** açılır ve potasyum dışarı çıkarak **repolarizasyon** gerçekleşir. Kısa bir **hiperpolarizasyon**dan sonra Na⁺/K⁺ pompası dinlenim durumunu geri kurar.",
        citation: "Slayt 5 · s. 11",
      },
      {
        id: "c2",
        type: "animasyon",
        title: "Zar potansiyelinin zaman içindeki seyri",
        animation: "aksiyon-potansiyeli",
        caption:
          "Eğri çizilirken her evrede hangi iyon kanalının açık olduğu vurgulanır: dinlenim → depolarizasyon → repolarizasyon → hiperpolarizasyon.",
        citation: "Slayt 9 · s. 18",
      },
      {
        id: "c3",
        type: "tanim",
        term: "Eşik değer (threshold)",
        content:
          "Zar potansiyelinin, voltaj kapılı Na⁺ kanallarını topluca açacak kadar yükselmesi gereken kritik seviye; genellikle −55 mV civarındadır. Eşik aşılmazsa aksiyon potansiyeli oluşmaz — bu yüzden olay 'ya hep ya hiç' yasasına uyar.",
        citation: "Guyton · Bölüm 5 · s. 63",
      },
      {
        id: "c4",
        type: "tanim",
        term: "Refrakter dönem",
        content:
          "Mutlak refrakter dönemde Na⁺ kanalları inaktive olduğu için ne kadar güçlü olursa olsun yeni bir aksiyon potansiyeli üretilemez. Göreli refrakter dönemde ise ancak normalden güçlü bir uyaranla yanıt alınabilir. Bu dönem, uyarının tek yönde ilerlemesini sağlar.",
        citation: "Slayt 14 · s. 26",
      },
      {
        id: "c5",
        type: "soru",
        question:
          "Bir nöronda hücre dışı K⁺ derişimi deneysel olarak artırılırsa dinlenim zar potansiyeli nasıl değişir? Nedenini açıklayınız.",
        solution:
          "Dinlenim potansiyeli büyük ölçüde K⁺'un denge potansiyeline yakındır.\n\n1) Hücre dışı K⁺ artınca içeri–dışarı arasındaki K⁺ derişim farkı azalır.\n2) Nernst denklemine göre K⁺ denge potansiyeli daha pozitif bir değere kayar.\n3) Dolayısıyla zar kısmen depolarize olur (örn. −70 mV → −60 mV).\n\nSonuç: Hücre eşiğe yaklaştığı için başlangıçta daha uyarılabilir hâle gelir; aşırı artışta ise Na⁺ kanalları inaktive kalacağından uyarılabilirlik kaybolur.",
        citation: "Guyton · Bölüm 5 · Soru 4 · s. 71",
      },
      {
        id: "c6",
        type: "cheatsheet",
        title: "Evreler ve iyon hareketleri",
        items: [
          "Dinlenim: −70 mV · Na⁺/K⁺ pompası aktif (3 Na⁺ dışarı / 2 K⁺ içeri)",
          "Eşik: −55 mV · voltaj kapılı Na⁺ kanalları açılır",
          "Depolarizasyon: Na⁺ içeri · potansiyel +30 mV'a çıkar",
          "Repolarizasyon: Na⁺ kanalı inaktive · K⁺ dışarı",
          "Hiperpolarizasyon: K⁺ kanalları geç kapanır · −80 mV'a iner",
          "Ya hep ya hiç: eşik aşılırsa genlik hep aynıdır, uyarı şiddeti frekansı değiştirir",
        ],
        citation: "Slayt 17 · s. 33",
      },
    ],
  },
];

/** Kaynak sekmelerine sürükle-bırak yerine "dosya seç" ile eklenebilecek örnek dosyalar */
export const DEMO_FILE_NAMES = [
  "Ders_Notlari_Hafta8.pdf",
  "Sunum_Ozet.pptx",
  "Konu_Anlatimi.docx",
  "Cikmis_Sorular_2023.pdf",
  "Kitap_Bolum_4.pdf",
];
