"use client";

import { useEffect, useState } from "react";
import type { AnimationKind } from "@/lib/types";
import { PauseIcon, PlayIcon, RestartIcon, StepIcon } from "./icons";

const MOR = "#5B2D82";

interface Scene {
  steps: string[];
  render: (step: number) => React.ReactNode;
}

/* ---------- Sahne 1: Zincir kuralı, formülün adım adım belirmesi ---------- */

function chainScene(): Scene {
  const steps = [
    "Fonksiyonu tanı: dış kuvvet, iç polinom",
    "İç fonksiyonu u olarak adlandır",
    "Dışın türevini al, içi olduğu gibi bırak",
    "İç fonksiyonun türevini al",
    "İkisini çarp ve sadeleştir",
  ];

  const render = (s: number) => (
    <svg viewBox="0 0 420 200" className="h-full w-full">
      <text x="24" y="36" fontSize="20" fill="#1c1b22" fontFamily="Georgia, serif">
        y ={" "}
        <tspan fill={s >= 1 ? MOR : "#1c1b22"} style={{ transition: "fill .5s" }}>
          (3x² + 1)
        </tspan>
        <tspan fill="#1c1b22">⁵</tspan>
      </text>

      {s >= 1 && (
        <text
          className="cn-fade-up"
          x="24"
          y="62"
          fontSize="13"
          fill="#6b6577"
          fontFamily="Georgia, serif"
        >
          iç fonksiyon: u = 3x² + 1 · dış fonksiyon: y = u⁵
        </text>
      )}

      {s >= 2 && (
        <g className="cn-fade-up">
          <text x="24" y="98" fontSize="12.5" fill="#9a93a6">
            1) Dışın türevi
          </text>
          <text x="150" y="100" fontSize="18" fill={MOR} fontFamily="Georgia, serif">
            5(3x² + 1)⁴
          </text>
        </g>
      )}

      {s >= 3 && (
        <g className="cn-fade-up">
          <text x="24" y="132" fontSize="12.5" fill="#9a93a6">
            2) İçin türevi
          </text>
          <text x="150" y="134" fontSize="18" fill={MOR} fontFamily="Georgia, serif">
            u′ = 6x
          </text>
        </g>
      )}

      {s >= 4 && (
        <g className="cn-fade-up">
          <line x1="24" y1="150" x2="396" y2="150" stroke="#e6e2ec" strokeWidth="1.2" />
          <text x="24" y="180" fontSize="12.5" fill="#9a93a6">
            3) Çarp
          </text>
          <rect x="140" y="160" width="215" height="28" rx="8" fill="#f4eefa" />
          <text x="152" y="180" fontSize="18" fill={MOR} fontFamily="Georgia, serif">
            y′ = 30x(3x² + 1)⁴
          </text>
        </g>
      )}
    </svg>
  );

  return { steps, render };
}

/* ---------- Sahne 2: Aksiyon potansiyeli eğrisi ---------- */

const AP_SEGMENTS = [
  { d: "M30 130 L110 130", color: "#9a93a6", label: "Dinlenim (−70 mV)", ion: "Na⁺/K⁺ pompası" },
  { d: "M110 130 L140 118", color: "#c99a2e", label: "Eşik (−55 mV)", ion: "Na⁺ kanalları açılıyor" },
  { d: "M140 118 C160 110 168 40 190 36", color: "#d1442f", label: "Depolarizasyon (+30 mV)", ion: "Na⁺ içeri" },
  { d: "M190 36 C212 32 220 110 244 128", color: "#2f6fd1", label: "Repolarizasyon", ion: "K⁺ dışarı" },
  { d: "M244 128 C258 140 268 152 288 150", color: "#2f9d6f", label: "Hiperpolarizasyon (−80 mV)", ion: "K⁺ kanalları geç kapanır" },
  { d: "M288 150 C310 146 340 132 390 130", color: "#9a93a6", label: "Dinlenime dönüş", ion: "Pompa dengeyi kurar" },
];

function apScene(): Scene {
  const steps = AP_SEGMENTS.map((s) => `${s.label} · ${s.ion}`);

  const render = (s: number) => (
    <svg viewBox="0 0 420 200" className="h-full w-full">
      {/* eksenler */}
      <line x1="30" y1="20" x2="30" y2="170" stroke="#ddd8e4" strokeWidth="1.4" />
      <line x1="30" y1="170" x2="400" y2="170" stroke="#ddd8e4" strokeWidth="1.4" />
      <text x="6" y="40" fontSize="9" fill="#9a93a6">
        +30
      </text>
      <text x="4" y="134" fontSize="9" fill="#9a93a6">
        −70
      </text>
      <text x="356" y="186" fontSize="9" fill="#9a93a6">
        zaman (ms)
      </text>
      <line
        x1="30"
        y1="118"
        x2="400"
        y2="118"
        stroke="#e2c98a"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text x="340" y="114" fontSize="8.5" fill="#c99a2e">
        eşik −55 mV
      </text>

      {AP_SEGMENTS.map((seg, i) => (
        <path
          key={seg.d}
          d={seg.d}
          fill="none"
          stroke={i <= s ? seg.color : "#eeebf1"}
          strokeWidth={i === s ? 4 : 2.6}
          strokeLinecap="round"
          style={{ transition: "stroke .45s, stroke-width .45s" }}
        />
      ))}

      {s >= 0 && s < AP_SEGMENTS.length && (
        <g className="cn-fade-up">
          <rect
            x="150"
            y="6"
            width="252"
            height="24"
            rx="8"
            fill={`${AP_SEGMENTS[s].color}1a`}
          />
          <text x="162" y="22" fontSize="11.5" fill={AP_SEGMENTS[s].color} fontWeight="600">
            {AP_SEGMENTS[s].label} — {AP_SEGMENTS[s].ion}
          </text>
        </g>
      )}
    </svg>
  );

  return { steps, render };
}

/* ---------- Sahne 3: Genel süreç şeması ---------- */

function genericScene(): Scene {
  const boxes = ["Kaynak", "Kavram", "Bağıntı", "Sonuç"];
  const steps = boxes.map((b, i) => `${i + 1}. aşama: ${b}`);

  const render = (s: number) => (
    <svg viewBox="0 0 420 200" className="h-full w-full">
      {boxes.map((b, i) => {
        const x = 20 + i * 100;
        const on = i <= s;
        return (
          <g key={b} style={{ transition: "opacity .5s" }} opacity={on ? 1 : 0.3}>
            <rect
              x={x}
              y={70}
              width="82"
              height="56"
              rx="12"
              fill={on ? "#f4eefa" : "#f6f5f8"}
              stroke={i === s ? MOR : "#e2ddea"}
              strokeWidth={i === s ? 2 : 1.2}
            />
            <text x={x + 41} y={103} fontSize="13" textAnchor="middle" fill={on ? MOR : "#9a93a6"}>
              {b}
            </text>
            {i < boxes.length - 1 && (
              <path
                d={`M${x + 84} 98 L${x + 96} 98`}
                stroke={i < s ? MOR : "#e2ddea"}
                strokeWidth="2"
                markerEnd=""
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      <text x="210" y="164" fontSize="11.5" textAnchor="middle" fill="#6b6577">
        {steps[Math.min(s, steps.length - 1)]}
      </text>
    </svg>
  );

  return { steps, render };
}

function buildScene(kind: AnimationKind): Scene {
  if (kind === "zincir-kurali") return chainScene();
  if (kind === "aksiyon-potansiyeli") return apScene();
  return genericScene();
}

export default function AnimationPlayer({
  kind,
  title,
  caption,
}: {
  kind: AnimationKind;
  title: string;
  caption: string;
}) {
  const scene = buildScene(kind);
  const total = scene.steps.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setStep((s) => {
        if (s + 1 >= total) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1400);
    return () => clearTimeout(t);
  }, [playing, step, total]);

  const atEnd = step >= total - 1;

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-neutral-100 px-4 py-3">
        <div className="min-w-0">
          <h4 className="truncate text-[14px] font-semibold">{title}</h4>
          <p className="truncate text-[11.5px] text-neutral-500">
            Adım {step + 1}/{total} · {scene.steps[step]}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#f4eefa] px-2.5 py-1 text-[10.5px] font-semibold text-[#5B2D82]">
          Animasyon
        </span>
      </div>

      <div className="bg-[#fcfbfd] px-3 py-3">
        <div className="aspect-[21/10] w-full rounded-xl bg-white ring-1 ring-neutral-100">
          {scene.render(step)}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-neutral-100 px-4 py-3">
        <button
          onClick={() => {
            if (atEnd && !playing) setStep(0);
            setPlaying((p) => !p);
          }}
          className="flex items-center gap-1.5 rounded-lg bg-[#5B2D82] px-3 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#4a2469]"
        >
          {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
          {playing ? "Duraklat" : atEnd ? "Baştan oynat" : "Oynat"}
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.min(s + 1, total - 1));
          }}
          disabled={atEnd}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-[12.5px] font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-40"
        >
          <StepIcon width={14} height={14} />
          Adım adım
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-[12.5px] font-medium text-neutral-700 hover:bg-neutral-50"
        >
          <RestartIcon width={14} height={14} />
          Başa dön
        </button>

        <div className="ml-auto flex items-center gap-1">
          {scene.steps.map((_, i) => (
            <button
              key={i}
              aria-label={`${i + 1}. adım`}
              onClick={() => {
                setPlaying(false);
                setStep(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === step ? "w-5 bg-[#5B2D82]" : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="border-t border-neutral-100 px-4 py-2.5 text-[12px] leading-relaxed text-neutral-500">
        {caption}
      </p>
    </div>
  );
}
