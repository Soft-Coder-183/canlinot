"use client";

import { useStore } from "@/lib/store";
import { PlusIcon, RestartIcon, SparkIcon } from "./icons";

const HIGHLIGHTS = [
  {
    title: "Kaynağını yükle",
    desc: "Slaytlar, çıkmış sınavlar ve kitap bölümleri ayrı ayrı işlenir.",
  },
  {
    title: "Tarzını seç",
    desc: "İşlem ağırlıklı mı, görsel mi? Anlatım sana göre şekillenir.",
  },
  {
    title: "Canlı düzenle",
    desc: "Beğenmediğin bloğa sor, yerinde değişsin — istersen geri al.",
  },
];

export default function EmptyState() {
  const { startNewNote, resetDemo } = useStore();

  return (
    <div className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg text-center">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f4eefa] text-[#5B2D82]">
          <SparkIcon width={26} height={26} />
        </span>
        <h1 className="text-[25px] font-semibold tracking-tight">CanlıNote’a hoş geldin</h1>
        <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-neutral-500">
          Ders materyallerini yükle, sana özel animasyonlu ve düzenlenebilir bir çalışma
          kağıdı çıkaralım.
        </p>

        <div className="mt-7 grid gap-2.5 text-left sm:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.title} className="rounded-2xl border border-neutral-200 p-3.5">
              <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#f4eefa] text-[11.5px] font-semibold text-[#5B2D82]">
                {i + 1}
              </span>
              <p className="text-[13px] font-semibold">{h.title}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">{h.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={startNewNote}
            className="flex items-center gap-2 rounded-xl bg-[#5B2D82] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm hover:bg-[#4a2469]"
          >
            <PlusIcon width={16} height={16} />
            İlk notunu oluştur
          </button>
          <button
            onClick={resetDemo}
            className="flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2.5 text-[13.5px] font-medium text-neutral-700 hover:border-[#5B2D82] hover:text-[#5B2D82]"
          >
            <RestartIcon width={15} height={15} />
            Örnek notları geri yükle
          </button>
        </div>
      </div>
    </div>
  );
}
