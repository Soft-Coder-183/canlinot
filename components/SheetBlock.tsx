"use client";

import { useState } from "react";
import type { Block } from "@/lib/types";
import AnimationPlayer from "./AnimationPlayer";
import { ChatIcon, ChevronIcon } from "./icons";

/** **kelime** işaretlerini mor vurguya çevirir */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong
            key={i}
            className="rounded bg-[#f4eefa] px-1 py-0.5 font-semibold text-[#5B2D82]"
          >
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Citation({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="mt-3 text-[11.5px] text-neutral-400">{text}</p>;
}

const TYPE_BADGE: Record<Block["type"], { label: string; cls: string }> = {
  ozet: { label: "Özet", cls: "bg-[#f4eefa] text-[#5B2D82]" },
  tanim: { label: "Tanım", cls: "bg-sky-50 text-sky-700" },
  animasyon: { label: "Animasyon", cls: "bg-fuchsia-50 text-fuchsia-700" },
  soru: { label: "Örnek soru", cls: "bg-amber-50 text-amber-700" },
  cheatsheet: { label: "Cheatsheet", cls: "bg-emerald-50 text-emerald-700" },
};

export default function SheetBlock({
  block,
  highlighted,
  onAsk,
}: {
  block: Block;
  highlighted: boolean;
  onAsk: () => void;
}) {
  const [showSolution, setShowSolution] = useState(false);
  const badge = TYPE_BADGE[block.type];

  return (
    <section
      className={`group relative scroll-mt-24 rounded-2xl px-1 py-1 ${highlighted ? "cn-highlight" : ""}`}
      id={`block-${block.id}`}
    >
      <button
        onClick={onAsk}
        className="absolute right-2 top-2 z-10 flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[12px] font-medium text-neutral-700 opacity-0 shadow-sm transition hover:border-[#5B2D82] hover:text-[#5B2D82] focus:opacity-100 group-hover:opacity-100 max-md:opacity-100"
      >
        <ChatIcon width={14} height={14} />
        Sor / değiştir
      </button>

      <div className="px-3 py-3 sm:px-4">
        <span
          className={`mb-2.5 inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${badge.cls}`}
        >
          {badge.label}
        </span>

        {block.type === "ozet" && (
          <>
            <h3 className="mb-2 text-[19px] font-semibold tracking-tight sm:text-[21px]">
              {block.title}
            </h3>
            <p className="text-[14.5px] leading-[1.85] text-neutral-800">
              <Rich text={block.content} />
            </p>
            <Citation text={block.citation} />
          </>
        )}

        {block.type === "tanim" && (
          <div className="rounded-2xl border-l-[3px] border-[#5B2D82] bg-[#faf8fc] px-4 py-3.5">
            <h4 className="text-[15px] font-semibold text-[#5B2D82]">{block.term}</h4>
            <p className="mt-1.5 whitespace-pre-line text-[14px] leading-[1.8] text-neutral-800">
              <Rich text={block.content} />
            </p>
            <Citation text={block.citation} />
          </div>
        )}

        {block.type === "animasyon" && (
          <>
            <AnimationPlayer
              kind={block.animation}
              title={block.title}
              caption={block.caption}
            />
            <Citation text={block.citation} />
          </>
        )}

        {block.type === "soru" && (
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <p className="text-[14.5px] font-medium leading-[1.75] text-neutral-900">
              {block.question}
            </p>
            <button
              onClick={() => setShowSolution((v) => !v)}
              className="mt-3 flex items-center gap-1 rounded-lg bg-[#f4eefa] px-3 py-1.5 text-[12.5px] font-medium text-[#5B2D82] hover:bg-[#ebe0f5]"
            >
              <ChevronIcon
                width={14}
                height={14}
                className={`transition-transform ${showSolution ? "rotate-90" : ""}`}
              />
              {showSolution ? "Çözümü gizle" : "Çözümü göster"}
            </button>
            {showSolution && (
              <div className="cn-fade-up mt-3 whitespace-pre-line rounded-xl bg-neutral-50 p-3.5 text-[13.5px] leading-[1.85] text-neutral-800">
                <Rich text={block.solution} />
              </div>
            )}
            <Citation text={block.citation} />
          </div>
        )}

        {block.type === "cheatsheet" && (
          <div className="rounded-2xl border border-dashed border-[#5B2D82]/35 bg-[#faf8fc] p-4">
            <h4 className="text-[15px] font-semibold">{block.title}</h4>
            <ul className="mt-2.5 space-y-2">
              {block.items.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-[13.5px] leading-[1.7] text-neutral-800">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B2D82]" />
                  <span>
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </ul>
            <Citation text={block.citation} />
          </div>
        )}
      </div>
    </section>
  );
}
