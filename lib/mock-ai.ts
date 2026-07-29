import type { Block, NoteMode, Note, SourceFile } from "./types";
import { MODE_LABELS } from "./types";

export const GENERATION_STEPS = [
  "Dosyalar okunuyor…",
  "Metin çıkarılıyor…",
  "Bölümler yazılıyor…",
  "Animasyonlar hazırlanıyor…",
  "Çalışma kağıdı derleniyor…",
];

export function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function guessSubject(sources: SourceFile[]): { title: string; subject: string } {
  // Başlık için ders notu / kitap bölümü, sınav dosyasından daha açıklayıcıdır
  const primary =
    sources.find((s) => s.kind === "notlar") ??
    sources.find((s) => s.kind === "kitap") ??
    sources[0];
  const first = primary?.name ?? "Yeni konu";
  const base = first.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim();
  const pretty = base.charAt(0).toUpperCase() + base.slice(1);
  return { title: pretty || "Adsız çalışma kağıdı", subject: "Genel" };
}

function citationFor(sources: SourceFile[], i: number) {
  const s = sources[i % Math.max(sources.length, 1)];
  if (!s) return undefined;
  const label = s.kind === "sinavlar" ? "Çıkmış sınav" : s.kind === "kitap" ? "Kitap" : "Slayt";
  const page = 3 + ((i * 7) % Math.max(s.pages - 3, 5));
  return `${label} ${i + 1} · s. ${page}`;
}

/** Seçilen tarza göre blok karışımını değiştiren sahte üretici */
export function generateBlocks(
  mode: NoteMode,
  sources: SourceFile[],
  extraRequest?: string
): Block[] {
  const topic = guessSubject(sources).title;
  const blocks: Block[] = [];

  blocks.push({
    id: uid("b"),
    type: "ozet",
    title: `${topic} — genel bakış`,
    content:
      mode === "basit"
        ? `Bu bölümde konuyu **adım adım** ve acele etmeden ele alıyoruz. Önce **temel tanımları** oturtuyor, sonra her kavramı günlük hayattan bir örnekle bağlıyoruz. Amaç formül ezberlemek değil, **neden böyle olduğunu** görmek. Yüklediğin kaynaklarda geçen tüm ana başlıklar aşağıda sırayla açıklanıyor.`
        : `Yüklediğin ${sources.length} kaynaktan çıkarılan **ana fikirler** burada toplandı. Konunun omurgasını oluşturan **temel tanım**, sık çıkan **soru tipleri** ve dikkat edilmesi gereken **klasik hatalar** ayrı bloklarda ele alınıyor. Tarz olarak **${MODE_LABELS[mode]}** seçtiğin için anlatım buna göre ayarlandı.`,
    citation: citationFor(sources, 0),
  });

  blocks.push({
    id: uid("b"),
    type: "tanim",
    term: `${topic} — temel tanım`,
    content:
      "Kaynaklarda geçen tanım sadeleştirilerek yazıldı: konunun temel kavramı, hangi koşullar altında geçerli olduğu ve hangi büyüklükler arasında ilişki kurduğu tek paragrafta özetlendi.",
    citation: citationFor(sources, 1),
  });

  if (mode === "gorsel" || mode === "dengeli") {
    blocks.push({
      id: uid("b"),
      type: "animasyon",
      title: "Süreci adım adım izle",
      animation: "generic",
      caption:
        "Sahneyi oynat ya da adım adım ilerleterek her aşamada neyin değiştiğini gör.",
      citation: citationFor(sources, 2),
    });
  }

  if (mode === "gorsel") {
    blocks.push({
      id: uid("b"),
      type: "animasyon",
      title: "İkinci sahne: karşılaştırmalı görünüm",
      animation: "generic",
      caption: "İki durumun yan yana nasıl farklılaştığını gösteren sahne.",
      citation: citationFor(sources, 3),
    });
  }

  const questionCount = mode === "islem" ? 3 : 1;
  for (let i = 0; i < questionCount; i++) {
    blocks.push({
      id: uid("b"),
      type: "soru",
      question: `Örnek soru ${i + 1}: Kaynaklardaki veriler kullanılarak istenen değeri bulunuz.`,
      solution:
        "1) Verilenleri yaz ve neyin sorulduğunu belirle.\n2) Uygun bağıntıyı seç ve bilinmeyeni yalnız bırak.\n3) Sayısal değerleri yerine koy, birimleri kontrol et.\n\nSonuç: İstenen değer bu adımların sonunda elde edilir.",
      citation: citationFor(sources, 4 + i),
    });
  }

  blocks.push({
    id: uid("b"),
    type: "cheatsheet",
    title: "Sınav öncesi hızlı tekrar",
    items: [
      "Temel tanımı kendi cümlelerinle bir kez yazabiliyor musun?",
      "Formülün hangi koşulda geçerli olmadığını biliyor musun?",
      "Çıkmış sorularda en sık hangi tip soruluyor?",
      extraRequest
        ? `Senin isteğin: "${extraRequest}" — bu konuya ekstra ağırlık verildi.`
        : "Klasik hata: ara adımı atlayıp doğrudan sonuca gitmek.",
    ],
    citation: citationFor(sources, 7),
  });

  return blocks;
}

export function createNote(
  mode: NoteMode,
  sources: SourceFile[],
  extraRequest?: string
): Note {
  const { title, subject } = guessSubject(sources);
  return {
    id: uid("note"),
    title,
    subject,
    createdAt: new Date().toISOString(),
    mode,
    version: 1,
    sources,
    blocks: generateBlocks(mode, sources, extraRequest),
    extraRequest,
  };
}

/**
 * Bir bloğa gelen "sor / değiştir" mesajına sahte cevap üretir.
 * Blok içeriğini isteğe göre günceller ve kullanıcıya gösterilecek metni döndürür.
 */
export function applyBlockEdit(
  block: Block,
  message: string
): { block: Block; reply: string } {
  const m = message.toLocaleLowerCase("tr");
  const wantsShorter = /kısa|sadeleş|özetle|kisalt/.test(m);
  const wantsSimpler = /basit|anlamadım|anlamadim|kolay|açıkla|acikla/.test(m);
  const wantsExample = /örnek|ornek|soru/.test(m);

  switch (block.type) {
    case "ozet": {
      const content = wantsShorter
        ? `**Kısa özet:** ${block.content.split(".")[0].replace(/\*\*/g, "**")}. Gerisi ayrıntı — sınavda bu cümle yeter.`
        : wantsSimpler
          ? `${block.content}\n\n**Daha sade anlatım:** Bunu şöyle düşün — konuyu bir tarif gibi ele al; önce malzemeler (**tanımlar**), sonra sıra (**adımlar**), en sonda tat kontrolü (**kontrol sorusu**). Aklında kalması gereken tek şey adımların sırası.`
          : `${block.content}\n\n**Ek not:** İsteğin doğrultusunda ("${message}") bu bölüm genişletildi ve konunun sık atlanan yönü vurgulandı.`;
      return {
        block: { ...block, content },
        reply: wantsShorter
          ? "Özeti tek cümleye indirdim, vurguları korudum."
          : "Bölümü isteğine göre yeniden yazdım — değişen kısım blokta işaretli.",
      };
    }
    case "tanim": {
      return {
        block: {
          ...block,
          content: wantsSimpler
            ? `${block.content}\n\nDaha gündelik bir dille: bu tanım aslında "hangi durumda ne olur" sorusunun cevabı. Koşul sağlanırsa sonuç kesin, sağlanmazsa bağıntı geçerliliğini yitirir.`
            : `${block.content}\n\nEk açıklama ("${message}"): tanımın sınavda en çok karıştırılan yönü, koşulun kendisi değil koşulun sağlanmadığı durumdur.`,
        },
        reply: "Tanımı genişlettim ve karıştırılan noktayı ekledim.",
      };
    }
    case "soru": {
      if (wantsExample) {
        return {
          block: {
            ...block,
            question: `${block.question} (benzer varyant: sayısal değerler değiştirildi)`,
            solution: `${block.solution}\n\n**Benzer soru:** Aynı adımları farklı verilerle tekrarla; yöntem birebir aynı kalır, yalnızca son adımdaki sayısal sonuç değişir.`,
          },
          reply: "Aynı yöntemle çözülen benzer bir varyant ekledim.",
        };
      }
      return {
        block: {
          ...block,
          solution: `${block.solution}\n\n**Daha ayrıntılı:** Her adımda neden o işlemi yaptığımızı da yazdım; "${message}" isteğin için ara basamaklar bölündü.`,
        },
        reply: "Çözümü ara adımlara bölerek ayrıntılandırdım.",
      };
    }
    case "animasyon": {
      return {
        block: {
          ...block,
          caption: `${block.caption} — Sahne, isteğin üzerine ("${message}") daha yavaş ilerleyecek ve her adımda ne olduğu alt yazıda belirtilecek şekilde güncellendi.`,
        },
        reply: "Sahnenin temposunu düşürdüm ve adım açıklamalarını ekledim.",
      };
    }
    case "cheatsheet": {
      return {
        block: {
          ...block,
          items: [...block.items, `Ek madde ("${message}"): bu noktayı sınavdan önce mutlaka tekrar et.`],
        },
        reply: "Listeye isteğinle ilgili bir madde ekledim.",
      };
    }
  }
}
