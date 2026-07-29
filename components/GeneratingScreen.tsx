"use client";

import { useEffect, useState } from "react";
import { GENERATION_STEPS } from "@/lib/mock-ai";
import { CheckIcon, SparkIcon } from "./icons";

const STEP_MS = 700;

export default function GeneratingScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= GENERATION_STEPS.length) {
      const t = setTimeout(onDone, 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step, onDone]);

  const progress = Math.min((step / GENERATION_STEPS.length) * 100, 100);

  return (
    <div className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5B2D82] text-white">
          <SparkIcon width={26} height={26} />
        </span>
        <h2 className="text-[19px] font-semibold tracking-tight">
          Çalışma kağıdın hazırlanıyor
        </h2>
        <p className="mt-1.5 text-[13px] text-neutral-500">
          Bu genelde birkaç saniye sürer, sayfadan ayrılmana gerek yok.
        </p>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
          <div
            className="h-full rounded-full bg-[#5B2D82] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ul className="mt-6 space-y-2.5 text-left">
          {GENERATION_STEPS.map((label, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li
                key={label}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] transition ${
                  active
                    ? "bg-[#f4eefa] text-[#5B2D82]"
                    : done
                      ? "text-neutral-500"
                      : "text-neutral-300"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    done
                      ? "bg-[#5B2D82] text-white"
                      : active
                        ? "border-2 border-[#5B2D82]"
                        : "border-2 border-neutral-200"
                  }`}
                >
                  {done && <CheckIcon width={11} height={11} />}
                  {active && <span className="cn-dot h-1.5 w-1.5 rounded-full bg-[#5B2D82]" />}
                </span>
                {label}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
