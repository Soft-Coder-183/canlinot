"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import NoteView from "@/components/NoteView";
import NewNoteFlow from "@/components/NewNoteFlow";
import EmptyState from "@/components/EmptyState";
import { MenuIcon, SparkIcon } from "@/components/icons";

export default function Home() {
  const { hydrated, view, activeNote } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // localStorage'daki notlar ancak istemcide bilinir; ilk render'da tüm kabuğu
  // beklemeye alarak hidrasyon uyuşmazlığını önlüyoruz.
  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center text-[13px] text-neutral-400">
        CanlıNote yükleniyor…
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5 md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Menüyü aç"
            className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100"
          >
            <MenuIcon />
          </button>
          <span className="flex items-center gap-1.5 text-[14px] font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#5B2D82] text-white">
              <SparkIcon width={13} height={13} />
            </span>
            CanlıNote
          </span>
        </div>

        {view === "new" ? (
          <NewNoteFlow />
        ) : activeNote ? (
          <NoteView key={activeNote.id} note={activeNote} />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}
