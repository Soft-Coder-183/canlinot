"use client";

import type { NoteMode } from "@/lib/types";
import { CheckIcon } from "./icons";

const MODES: { key: NoteMode; label: string; desc: string; art: React.ReactNode }[] = [
  {
    key: "islem",
    label: "İşlem ağırlıklı",
    desc: "Bol çözümlü soru, adım adım işlem, az teori.",
    art: (
      <svg viewBox="0 0 60 34" className="h-9 w-16">
        <text x="2" y="14" fontSize="10" fill="#5B2D82" fontFamily="serif">
          ∫ƒ′(x)
        </text>
        <line x1="2" y1="22" x2="40" y2="22" stroke="#d9d2e4" strokeWidth="2" />
        <line x1="2" y1="28" x2="28" y2="28" stroke="#e6e1ec" strokeWidth="2" />
      </svg>
    ),
  },
  {
    key: "basit",
    label: "Basit ve uzun",
    desc: "Her şeyi baştan, sade dille ve ayrıntılı anlatır.",
    art: (
      <svg viewBox="0 0 60 34" className="h-9 w-16">
        {[6, 12, 18, 24, 30].map((y, i) => (
          <line
            key={y}
            x1="2"
            y1={y}
            x2={i % 2 ? 46 : 54}
            y2={y}
            stroke={i === 0 ? "#5B2D82" : "#ddd8e4"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    ),
  },
  {
    key: "gorsel",
    label: "Görsel ağırlıklı",
    desc: "Animasyon, şema ve grafiklerle görerek öğrenme.",
    art: (
      <svg viewBox="0 0 60 34" className="h-9 w-16">
        <path
          d="M2 28 C12 28 14 8 22 8 C30 8 30 26 40 26 C50 26 52 12 58 12"
          fill="none"
          stroke="#5B2D82"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="22" cy="8" r="3" fill="#5B2D82" />
      </svg>
    ),
  },
  {
    key: "dengeli",
    label: "Dengeli",
    desc: "Teori, görsel ve soru dengeli dağılır — varsayılan.",
    art: (
      <svg viewBox="0 0 60 34" className="h-9 w-16">
        <rect x="2" y="6" width="16" height="22" rx="3" fill="#e9e2f1" />
        <rect x="22" y="6" width="16" height="22" rx="3" fill="#5B2D82" opacity="0.75" />
        <rect x="42" y="6" width="16" height="22" rx="3" fill="#e9e2f1" />
      </svg>
    ),
  },
];

export default function ModePicker({
  value,
  onChange,
  extra,
  onExtraChange,
}: {
  value: NoteMode | null;
  onChange: (m: NoteMode) => void;
  extra: string;
  onExtraChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {MODES.map((m) => {
          const selected = value === m.key;
          return (
            <button
              key={m.key}
              onClick={() => onChange(m.key)}
              className={`relative rounded-2xl border p-4 text-left transition ${
                selected
                  ? "border-[#5B2D82] bg-[#f4eefa] ring-1 ring-[#5B2D82]"
                  : "border-neutral-200 bg-white hover:border-[#5B2D82]/50 hover:bg-neutral-50"
              }`}
            >
              {selected && (
                <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#5B2D82] text-white">
                  <CheckIcon width={12} height={12} />
                </span>
              )}
              <div className="mb-2">{m.art}</div>
              <div className="text-[14px] font-semibold">{m.label}</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-600">{m.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[13px] font-medium text-neutral-700">
          İstersen ekle <span className="font-normal text-neutral-400">(opsiyonel)</span>
        </label>
        <input
          value={extra}
          onChange={(e) => onExtraChange(e.target.value)}
          placeholder="ör. “integrale ağırlık ver”, “sınavda çıkan tipleri öne al”"
          className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-[13.5px] outline-none transition placeholder:text-neutral-400 focus:border-[#5B2D82] focus:ring-1 focus:ring-[#5B2D82]"
        />
      </div>
    </div>
  );
}
