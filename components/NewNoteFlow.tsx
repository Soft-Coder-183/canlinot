"use client";

import { useState } from "react";
import type { NoteMode, SourceFile } from "@/lib/types";
import { createNote } from "@/lib/mock-ai";
import { useStore } from "@/lib/store";
import SourcePanel from "./SourcePanel";
import ModePicker from "./ModePicker";
import GeneratingScreen from "./GeneratingScreen";
import { ChevronIcon, SparkIcon } from "./icons";

const STEPS = ["Kaynakları ekle", "Tarzını seç", "Notu üret"];

export default function NewNoteFlow() {
  const { addNote } = useStore();
  const [step, setStep] = useState(0);
  const [sources, setSources] = useState<SourceFile[]>([]);
  const [mode, setMode] = useState<NoteMode | null>(null);
  const [extra, setExtra] = useState("");
  const [generating, setGenerating] = useState(false);

  if (generating) {
    return (
      <GeneratingScreen
        onDone={() => addNote(createNote(mode ?? "dengeli", sources, extra.trim() || undefined))}
      />
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-7">
          <h1 className="text-[24px] font-semibold tracking-tight sm:text-[27px]">
            Yeni çalışma kağıdı
          </h1>
          <p className="mt-1.5 text-[13.5px] text-neutral-500">
            Materyallerini yükle, anlatım tarzını seç — gerisini CanlıNote halleder.
          </p>
        </div>

        {/* Adım göstergesi */}
        <ol className="mb-7 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <button
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={`flex items-center gap-2 text-left ${i <= step ? "" : "opacity-45"}`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11.5px] font-semibold ${
                    i <= step
                      ? "bg-[#5B2D82] text-white"
                      : "border border-neutral-300 text-neutral-400"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="hidden text-[12.5px] font-medium sm:inline">{label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <span
                  className={`h-px flex-1 ${i < step ? "bg-[#5B2D82]" : "bg-neutral-200"}`}
                />
              )}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div className="cn-fade-up">
            <h2 className="mb-1 text-[16px] font-semibold">Kaynaklarını ekle</h2>
            <p className="mb-4 text-[13px] text-neutral-500">
              Her tür kaynağı kendi sekmesine bırak — CanlıNote hangisinin ne olduğunu bilirse
              daha isabetli üretir.
            </p>
            <SourcePanel sources={sources} onChange={setSources} />

            <div className="mt-5 flex items-center justify-between">
              <span className="text-[12.5px] text-neutral-500">
                {sources.length === 0
                  ? "Devam etmek için en az bir kaynak ekle"
                  : `${sources.length} kaynak eklendi`}
              </span>
              <button
                onClick={() => setStep(1)}
                disabled={sources.length === 0}
                className="flex items-center gap-1.5 rounded-xl bg-[#5B2D82] px-4 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#4a2469] disabled:opacity-40"
              >
                Devam
                <ChevronIcon width={15} height={15} />
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="cn-fade-up">
            <h2 className="mb-1 text-[16px] font-semibold">Nasıl anlatalım?</h2>
            <p className="mb-4 text-[13px] text-neutral-500">
              Seçtiğin tarz, çalışma kağıdındaki blokların dağılımını belirler.
            </p>
            <ModePicker
              value={mode}
              onChange={setMode}
              extra={extra}
              onExtraChange={setExtra}
            />

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => setStep(0)}
                className="rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-neutral-600 hover:bg-neutral-100"
              >
                Geri
              </button>
              <button
                onClick={() => setStep(2)}
                disabled={!mode}
                className="flex items-center gap-1.5 rounded-xl bg-[#5B2D82] px-4 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#4a2469] disabled:opacity-40"
              >
                Devam
                <ChevronIcon width={15} height={15} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="cn-fade-up">
            <h2 className="mb-1 text-[16px] font-semibold">Her şey hazır</h2>
            <p className="mb-4 text-[13px] text-neutral-500">
              Üretim birkaç saniye sürer; sonrasında her bloğu tek tek düzenleyebilirsin.
            </p>

            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <dl className="space-y-3 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Kaynaklar</dt>
                  <dd className="text-right font-medium">
                    {sources.length} dosya ·{" "}
                    {sources.reduce((a, s) => a + s.pages, 0)} sayfa
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Tarz</dt>
                  <dd className="text-right font-medium">
                    {mode === "islem"
                      ? "İşlem ağırlıklı"
                      : mode === "basit"
                        ? "Basit ve uzun"
                        : mode === "gorsel"
                          ? "Görsel ağırlıklı"
                          : "Dengeli"}
                  </dd>
                </div>
                {extra.trim() && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Ek istek</dt>
                    <dd className="text-right font-medium">{extra.trim()}</dd>
                  </div>
                )}
              </dl>

              <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-[12.5px] text-neutral-500">
                {sources.slice(0, 5).map((s) => (
                  <li key={s.id} className="truncate">
                    · {s.name}
                  </li>
                ))}
                {sources.length > 5 && <li>· ve {sources.length - 5} dosya daha</li>}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-neutral-600 hover:bg-neutral-100"
              >
                Geri
              </button>
              <button
                onClick={() => setGenerating(true)}
                className="flex items-center gap-2 rounded-xl bg-[#5B2D82] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition hover:bg-[#4a2469]"
              >
                <SparkIcon width={16} height={16} />
                Notu üret
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
