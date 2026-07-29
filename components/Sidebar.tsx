"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { MODE_LABELS } from "@/lib/types";
import { CloseIcon, DotsIcon, PencilIcon, PlusIcon, SparkIcon, TrashIcon } from "./icons";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
}

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { notes, activeNoteId, view, selectNote, startNewNote, renameNote, deleteNote } =
    useStore();
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (renamingId) inputRef.current?.focus();
  }, [renamingId]);

  useEffect(() => {
    if (!menuFor) return;
    const close = () => setMenuFor(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [menuFor]);

  const commitRename = () => {
    if (renamingId) renameNote(renamingId, draft);
    setRenamingId(null);
  };

  return (
    <>
      {open && (
        <button
          aria-label="Kenar çubuğunu kapat"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col border-r border-neutral-200 bg-[#faf9fb] transition-transform duration-200 md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B2D82] text-white">
              <SparkIcon width={17} height={17} />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">CanlıNote</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-200/60 md:hidden"
            aria-label="Kapat"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="px-3 pb-3 pt-1">
          <button
            onClick={() => {
              startNewNote();
              onClose();
            }}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              view === "new"
                ? "bg-[#4a2469] text-white"
                : "bg-[#5B2D82] text-white hover:bg-[#4a2469]"
            } shadow-sm`}
          >
            <PlusIcon width={17} height={17} />
            Yeni not
          </button>
        </div>

        <div className="px-4 pb-1 text-[11px] font-medium uppercase tracking-wide text-neutral-400">
          Çalışma kağıtların
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-2">
          {notes.length === 0 && (
            <p className="px-3 py-6 text-center text-[13px] leading-relaxed text-neutral-400">
              Henüz not yok.
              <br />
              Yukarıdan yeni bir tane oluştur.
            </p>
          )}
          {notes.map((note) => {
            const active = note.id === activeNoteId && view === "note";
            return (
              <div
                key={note.id}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setMenuFor(note.id);
                }}
                className={`group relative rounded-xl transition ${
                  active ? "bg-[#f4eefa]" : "hover:bg-neutral-200/50"
                }`}
              >
                {renamingId === note.id ? (
                  <input
                    ref={inputRef}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={commitRename}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitRename();
                      if (e.key === "Escape") setRenamingId(null);
                    }}
                    className="w-full rounded-xl border border-[#5B2D82] bg-white px-3 py-2 text-sm outline-none"
                  />
                ) : (
                  <button
                    onClick={() => {
                      selectNote(note.id);
                      onClose();
                    }}
                    className="w-full px-3 py-2 pr-9 text-left"
                  >
                    <span
                      className={`block truncate text-[13.5px] font-medium ${
                        active ? "text-[#5B2D82]" : "text-neutral-800"
                      }`}
                    >
                      {note.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[11.5px] text-neutral-500">
                      {note.subject} · {formatDate(note.createdAt)} ·{" "}
                      {MODE_LABELS[note.mode]}
                    </span>
                  </button>
                )}

                {renamingId !== note.id && (
                  <button
                    aria-label="Not menüsü"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuFor(menuFor === note.id ? null : note.id);
                    }}
                    className={`absolute right-1.5 top-2 rounded-lg p-1 text-neutral-500 transition hover:bg-white ${
                      menuFor === note.id
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100 max-md:opacity-100"
                    } focus:opacity-100`}
                  >
                    <DotsIcon width={16} height={16} />
                  </button>
                )}

                {menuFor === note.id && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-2 top-9 z-50 w-44 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-lg"
                  >
                    <button
                      onClick={() => {
                        setDraft(note.title);
                        setRenamingId(note.id);
                        setMenuFor(null);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] hover:bg-neutral-50"
                    >
                      <PencilIcon width={15} height={15} /> Yeniden adlandır
                    </button>
                    <button
                      onClick={() => {
                        setConfirmId(note.id);
                        setMenuFor(null);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] text-red-600 hover:bg-red-50"
                    >
                      <TrashIcon width={15} height={15} /> Sil
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 px-3 py-3">
          <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-neutral-200/50">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5B2D82]/10 text-[12px] font-semibold text-[#5B2D82]">
              EA
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-medium">Elif Aydın</span>
              <span className="block truncate text-[11px] text-neutral-500">
                Öğrenci · Ücretsiz plan
              </span>
            </span>
          </div>
        </div>
      </aside>

      {confirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <h3 className="text-[15px] font-semibold">Not silinsin mi?</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-600">
              “{notes.find((n) => n.id === confirmId)?.title}” kalıcı olarak silinecek. Bu
              işlem geri alınamaz.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setConfirmId(null)}
                className="rounded-lg px-3 py-2 text-[13px] font-medium text-neutral-600 hover:bg-neutral-100"
              >
                Vazgeç
              </button>
              <button
                onClick={() => {
                  deleteNote(confirmId);
                  setConfirmId(null);
                }}
                className="rounded-lg bg-red-600 px-3 py-2 text-[13px] font-medium text-white hover:bg-red-700"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
