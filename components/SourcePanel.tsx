"use client";

import { useState } from "react";
import type { SourceFile, SourceKind } from "@/lib/types";
import { uid } from "@/lib/mock-ai";
import { DEMO_FILE_NAMES } from "@/lib/mock-data";
import { FileIcon, TrashIcon, UploadIcon } from "./icons";

const TABS: { key: SourceKind; label: string; hint: string }[] = [
  {
    key: "notlar",
    label: "Notlar & slaytlar",
    hint: "Ders sunumları, el yazısı notların, PDF özetler",
  },
  {
    key: "sinavlar",
    label: "Çıkmış sınavlar",
    hint: "Geçmiş vize/final soruları, quizler, cevap anahtarları",
  },
  {
    key: "kitap",
    label: "Kitap bölümleri",
    hint: "Ders kitabından taranmış bölümler, kaynak okumalar",
  },
];

const KIND_BADGE: Record<SourceKind, string> = {
  notlar: "Not/Slayt",
  sinavlar: "Sınav",
  kitap: "Kitap",
};

const KIND_COLOR: Record<SourceKind, string> = {
  notlar: "bg-[#f4eefa] text-[#5B2D82]",
  sinavlar: "bg-amber-50 text-amber-700",
  kitap: "bg-emerald-50 text-emerald-700",
};

export default function SourcePanel({
  sources,
  onChange,
}: {
  sources: SourceFile[];
  onChange: (next: SourceFile[]) => void;
}) {
  const [tab, setTab] = useState<SourceKind>("notlar");
  const [dragOver, setDragOver] = useState(false);

  const addFiles = (names: string[], kind: SourceKind) => {
    const added = names.map((name) => ({
      id: uid("src"),
      name,
      pages: 4 + Math.floor(Math.random() * 44),
      kind,
    }));
    onChange([...sources, ...added]);
  };

  const current = sources.filter((s) => s.kind === tab);
  const activeTab = TABS.find((t) => t.key === tab)!;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap gap-1.5 rounded-xl bg-neutral-100 p-1">
        {TABS.map((t) => {
          const count = sources.filter((s) => s.kind === t.key).length;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                tab === t.key
                  ? "bg-white text-[#5B2D82] shadow-sm"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              {t.label}
              {count > 0 && (
                <span className="ml-1.5 rounded-full bg-[#5B2D82] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[12.5px] text-neutral-500">{activeTab.hint}</p>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const names = Array.from(e.dataTransfer.files).map((f) => f.name);
          addFiles(names.length ? names : [DEMO_FILE_NAMES[0]], tab);
        }}
        className={`mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
          dragOver
            ? "border-[#5B2D82] bg-[#f4eefa]"
            : "border-neutral-300 bg-neutral-50/60 hover:border-[#5B2D82]/60 hover:bg-[#f4eefa]/40"
        }`}
      >
        <input
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            const names = Array.from(e.target.files ?? []).map((f) => f.name);
            if (names.length) addFiles(names, tab);
            e.target.value = "";
          }}
        />
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#5B2D82] shadow-sm">
          <UploadIcon width={19} height={19} />
        </span>
        <span className="text-[13.5px] font-medium">
          Dosyaları buraya sürükle ya da <span className="text-[#5B2D82]">seç</span>
        </span>
        <span className="text-[11.5px] text-neutral-500">PDF, PPTX, DOCX, JPG · en fazla 50 MB</span>
      </label>

      <button
        type="button"
        onClick={() => addFiles([DEMO_FILE_NAMES[sources.length % DEMO_FILE_NAMES.length]], tab)}
        className="mt-2 w-full rounded-lg border border-dashed border-neutral-300 py-1.5 text-[12px] text-neutral-500 hover:border-[#5B2D82]/50 hover:text-[#5B2D82]"
      >
        Demo için örnek dosya ekle
      </button>

      {current.length > 0 && (
        <ul className="mt-4 space-y-2">
          {current.map((s) => (
            <li
              key={s.id}
              className="cn-fade-up flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-3 py-2.5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
                <FileIcon width={17} height={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium">{s.name}</span>
                <span className="text-[11.5px] text-neutral-500">{s.pages} sayfa</span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${KIND_COLOR[s.kind]}`}
              >
                {KIND_BADGE[s.kind]}
              </span>
              <button
                onClick={() => onChange(sources.filter((x) => x.id !== s.id))}
                aria-label="Kaynağı kaldır"
                className="shrink-0 rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600"
              >
                <TrashIcon width={16} height={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
