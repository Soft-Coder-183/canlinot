"use client";

import { useEffect, useRef, useState } from "react";
import type { Block, ChatMessage } from "@/lib/types";
import { applyBlockEdit, uid } from "@/lib/mock-ai";
import { useStore } from "@/lib/store";
import { CloseIcon, SendIcon, UndoIcon } from "./icons";

const SUGGESTIONS = [
  "Bunu daha basit anlat",
  "Kısalt, tek paragraf olsun",
  "Benzer bir örnek soru ekle",
];

function blockLabel(block: Block) {
  switch (block.type) {
    case "ozet":
      return block.title;
    case "tanim":
      return block.term;
    case "animasyon":
      return block.title;
    case "soru":
      return block.question.slice(0, 60) + (block.question.length > 60 ? "…" : "");
    case "cheatsheet":
      return block.title;
  }
}

export default function ChatPanel({
  noteId,
  block,
  onClose,
  onBlockUpdated,
}: {
  noteId: string;
  block: Block | null;
  onClose: () => void;
  onBlockUpdated: (blockId: string) => void;
}) {
  const { updateBlock, undo, applyUndo } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  if (!block) return null;

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || thinking) return;
    setMessages((m) => [...m, { id: uid("m"), role: "user", text: clean }]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const { block: next, reply } = applyBlockEdit(block, clean);
      updateBlock(noteId, next, blockLabel(block));
      onBlockUpdated(block.id);
      setMessages((m) => [...m, { id: uid("m"), role: "assistant", text: reply }]);
      setThinking(false);
    }, 1500);
  };

  return (
    <>
      <button
        aria-label="Paneli kapat"
        onClick={onClose}
        className="fixed inset-0 z-30 bg-black/25 lg:hidden"
      />
      <aside className="fixed inset-y-0 right-0 z-40 flex w-full max-w-[380px] flex-col border-l border-neutral-200 bg-white shadow-xl lg:static lg:z-auto lg:shadow-none">
        <header className="flex items-start justify-between gap-3 border-b border-neutral-200 px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold">Bu bloğu değiştir</p>
            <p className="mt-0.5 truncate text-[11.5px] text-neutral-500">
              {blockLabel(block)}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100"
          >
            <CloseIcon />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.length === 0 && !thinking && (
            <div className="rounded-xl bg-neutral-50 p-3.5 text-[12.5px] leading-relaxed text-neutral-600">
              Bu bölümle ilgili ne istersen yaz: sadeleştirme, ek örnek, farklı anlatım…
              Değişiklik doğrudan çalışma kağıdına işlenir.
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`cn-fade-up flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "bg-[#5B2D82] text-white"
                    : "bg-neutral-100 text-neutral-800"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1.5 rounded-2xl bg-neutral-100 px-3.5 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="cn-dot h-1.5 w-1.5 rounded-full bg-neutral-500"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          {undo && !thinking && messages.length > 0 && (
            <button
              onClick={applyUndo}
              className="cn-fade-up flex w-full items-center justify-center gap-1.5 rounded-xl border border-neutral-200 py-2 text-[12.5px] font-medium text-neutral-700 hover:border-[#5B2D82] hover:text-[#5B2D82]"
            >
              <UndoIcon width={14} height={14} />
              Geri al
            </button>
          )}
        </div>

        <div className="border-t border-neutral-200 px-3 py-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                disabled={thinking}
                className="rounded-full border border-neutral-200 px-2.5 py-1 text-[11.5px] text-neutral-600 transition hover:border-[#5B2D82] hover:text-[#5B2D82] disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 rounded-xl border border-neutral-200 p-1.5 focus-within:border-[#5B2D82]"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Bu bölüm için ne yapayım?"
              className="max-h-28 flex-1 resize-none bg-transparent px-2 py-1.5 text-[13px] outline-none placeholder:text-neutral-400"
            />
            <button
              type="submit"
              disabled={thinking || !input.trim()}
              aria-label="Gönder"
              className="rounded-lg bg-[#5B2D82] p-2 text-white transition hover:bg-[#4a2469] disabled:opacity-40"
            >
              <SendIcon width={16} height={16} />
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
