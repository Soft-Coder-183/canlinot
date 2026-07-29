"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { Block, Note } from "./types";
import { SAMPLE_NOTES } from "./mock-data";

const STORAGE_KEY = "canlinote:v1";

type View = "note" | "new";

interface UndoEntry {
  noteId: string;
  block: Block;
  version: number;
  label: string;
}

interface StoreValue {
  hydrated: boolean;
  notes: Note[];
  activeNoteId: string | null;
  activeNote: Note | null;
  view: View;
  undo: UndoEntry | null;
  selectNote: (id: string) => void;
  startNewNote: () => void;
  addNote: (note: Note) => void;
  renameNote: (id: string, title: string) => void;
  deleteNote: (id: string) => void;
  updateBlock: (noteId: string, block: Block, label: string) => void;
  applyUndo: () => void;
  clearUndo: () => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

interface Persisted {
  notes: Note[];
  activeNoteId: string | null;
}

function load(): Persisted {
  if (typeof window === "undefined") return { notes: SAMPLE_NOTES, activeNoteId: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { notes: SAMPLE_NOTES, activeNoteId: null };
    const parsed = JSON.parse(raw) as Persisted;
    if (!Array.isArray(parsed.notes)) return { notes: SAMPLE_NOTES, activeNoteId: null };
    return { notes: parsed.notes, activeNoteId: parsed.activeNoteId ?? null };
  } catch {
    return { notes: SAMPLE_NOTES, activeNoteId: null };
  }
}

const noopSubscribe = () => () => {};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // localStorage yalnızca istemcide okunabilir. İlk render (SSR + hidrasyon)
  // hydrated=false döner, böylece sunucu çıktısıyla uyuşmazlık olmaz.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const [stored] = useState<Persisted>(load);
  const [notes, setNotes] = useState<Note[]>(stored.notes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(
    stored.activeNoteId ?? stored.notes[0]?.id ?? null
  );
  const [view, setView] = useState<View>("note");
  const [undo, setUndo] = useState<UndoEntry | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ notes, activeNoteId } satisfies Persisted)
      );
    } catch {
      /* kota dolu olabilir — prototipte yok sayıyoruz */
    }
  }, [notes, activeNoteId, hydrated]);

  const selectNote = useCallback((id: string) => {
    setActiveNoteId(id);
    setView("note");
    setUndo(null);
  }, []);

  const startNewNote = useCallback(() => {
    setView("new");
    setUndo(null);
  }, []);

  const addNote = useCallback((note: Note) => {
    setNotes((prev) => [note, ...prev]);
    setActiveNoteId(note.id);
    setView("note");
  }, []);

  const renameNote = useCallback((id: string, title: string) => {
    const clean = title.trim();
    if (!clean) return;
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, title: clean } : n)));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      setActiveNoteId((current) => (current === id ? next[0]?.id ?? null : current));
      return next;
    });
  }, []);

  const updateBlock = useCallback((noteId: string, block: Block, label: string) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== noteId) return n;
        const old = n.blocks.find((b) => b.id === block.id);
        if (old) setUndo({ noteId, block: old, version: n.version, label });
        return {
          ...n,
          version: n.version + 1,
          blocks: n.blocks.map((b) => (b.id === block.id ? block : b)),
        };
      })
    );
  }, []);

  const applyUndo = useCallback(() => {
    setUndo((entry) => {
      if (!entry) return null;
      setNotes((prev) =>
        prev.map((n) =>
          n.id === entry.noteId
            ? {
                ...n,
                version: entry.version,
                blocks: n.blocks.map((b) => (b.id === entry.block.id ? entry.block : b)),
              }
            : n
        )
      );
      return null;
    });
  }, []);

  const clearUndo = useCallback(() => setUndo(null), []);

  const resetDemo = useCallback(() => {
    setNotes(SAMPLE_NOTES);
    setActiveNoteId(SAMPLE_NOTES[0].id);
    setView("note");
    setUndo(null);
  }, []);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeNoteId) ?? null,
    [notes, activeNoteId]
  );

  const value: StoreValue = {
    hydrated,
    notes,
    activeNoteId,
    activeNote,
    view,
    undo,
    selectNote,
    startNewNote,
    addNote,
    renameNote,
    deleteNote,
    updateBlock,
    applyUndo,
    clearUndo,
    resetDemo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore, StoreProvider içinde kullanılmalı");
  return ctx;
}
