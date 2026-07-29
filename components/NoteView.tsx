"use client";

import { useEffect, useState } from "react";
import type { Note } from "@/lib/types";
import { MODE_LABELS } from "@/lib/types";
import SheetBlock from "./SheetBlock";
import ChatPanel from "./ChatPanel";
import { DownloadIcon, FileIcon } from "./icons";

export default function NoteView({ note }: { note: Note }) {
  const [openBlockId, setOpenBlockId] = useState<string | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightId) return;
    const t = setTimeout(() => setHighlightId(null), 2600);
    return () => clearTimeout(t);
  }, [highlightId]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const openBlock = note.blocks.find((b) => b.id === openBlockId) ?? null;
  const totalPages = note.sources.reduce((a, s) => a + s.pages, 0);

  return (
    <div className="flex min-h-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/85 px-4 py-3 backdrop-blur sm:px-8">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="min-w-0 flex-1 truncate text-[16px] font-semibold tracking-tight sm:text-[17px]">
              {note.title}
            </h1>
            <span className="rounded-full bg-[#f4eefa] px-2.5 py-1 text-[11px] font-semibold text-[#5B2D82]">
              {MODE_LABELS[note.mode]}
            </span>
            <span
              title="Her düzenlemede sürüm artar"
              className="rounded-full border border-neutral-200 px-2.5 py-1 text-[11px] font-medium text-neutral-600"
            >
              v{note.version}
            </span>
            <button
              onClick={() => setToast("PDF hazırlanıyor… (prototipte indirme devre dışı)")}
              className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12px] font-medium text-neutral-700 hover:border-[#5B2D82] hover:text-[#5B2D82]"
            >
              <DownloadIcon width={15} height={15} />
              PDF indir
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 pb-24 pt-6 sm:px-8">
          <article className="mx-auto max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-2 text-[11.5px] text-neutral-500">
              <span className="flex items-center gap-1.5 rounded-lg bg-neutral-100 px-2.5 py-1">
                <FileIcon width={13} height={13} />
                {note.sources.length} kaynak · {totalPages} sayfa
              </span>
              <span>{note.subject}</span>
              <span>·</span>
              <span>
                {new Date(note.createdAt).toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              {note.extraRequest && (
                <span className="rounded-lg bg-amber-50 px-2 py-1 text-amber-700">
                  İstek: {note.extraRequest}
                </span>
              )}
            </div>

            <div className="space-y-5">
              {note.blocks.map((b) => (
                <SheetBlock
                  key={b.id}
                  block={b}
                  highlighted={highlightId === b.id}
                  onAsk={() => setOpenBlockId(b.id)}
                />
              ))}
            </div>

            <p className="mt-10 border-t border-neutral-100 pt-5 text-center text-[11.5px] text-neutral-400">
              Bu çalışma kağıdı yüklediğin kaynaklardan üretildi. Her bloğun köşesindeki
              “Sor / değiştir” ile içeriği yeniden yazdırabilirsin.
            </p>
          </article>
        </div>
      </div>

      {openBlock && (
        <ChatPanel
          key={openBlock.id}
          noteId={note.id}
          block={openBlock}
          onClose={() => setOpenBlockId(null)}
          onBlockUpdated={(id) => setHighlightId(id)}
        />
      )}

      {toast && (
        <div className="cn-fade-up fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-neutral-900 px-4 py-2.5 text-[12.5px] text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
