export type SourceKind = "notlar" | "sinavlar" | "kitap";

export interface SourceFile {
  id: string;
  name: string;
  pages: number;
  kind: SourceKind;
}

export type NoteMode = "islem" | "basit" | "gorsel" | "dengeli";

export const MODE_LABELS: Record<NoteMode, string> = {
  islem: "İşlem ağırlıklı",
  basit: "Basit ve uzun",
  gorsel: "Görsel ağırlıklı",
  dengeli: "Dengeli",
};

export type AnimationKind = "zincir-kurali" | "aksiyon-potansiyeli" | "generic";

export type Block =
  | {
      id: string;
      type: "ozet";
      title: string;
      /** **kelime** ile işaretlenen kısımlar vurgulanır */
      content: string;
      citation?: string;
    }
  | {
      id: string;
      type: "tanim";
      term: string;
      content: string;
      citation?: string;
    }
  | {
      id: string;
      type: "animasyon";
      title: string;
      animation: AnimationKind;
      caption: string;
      citation?: string;
    }
  | {
      id: string;
      type: "soru";
      question: string;
      solution: string;
      citation?: string;
    }
  | {
      id: string;
      type: "cheatsheet";
      title: string;
      items: string[];
      citation?: string;
    };

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export interface Note {
  id: string;
  title: string;
  subject: string;
  createdAt: string; // ISO
  mode: NoteMode;
  version: number;
  sources: SourceFile[];
  blocks: Block[];
  extraRequest?: string;
}
