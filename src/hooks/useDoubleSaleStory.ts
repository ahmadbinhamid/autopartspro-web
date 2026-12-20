// src/hooks/useDoubleSaleStory.ts
// Plays the double-sale story once visible; can be switched and replayed.
import { useCallback, useEffect, useState } from "react";
import { SALE_STEP_MS, SALE_STORY } from "@/constants/doubleSale";
import type { SaleMode } from "@/types/marketing";

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useDoubleSaleStory(started: boolean) {
  const [mode, setMode] = useState<SaleMode>("separate");
  const [step, setStep] = useState(0);
  const last = SALE_STORY[mode].length - 1;

  useEffect(() => {
    if (!started || step >= last) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), prefersStill() ? 0 : SALE_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [started, step, last]);

  const play = useCallback((next: SaleMode) => {
    setMode(next);
    setStep(0);
  }, []);

  return { mode, step, finished: step === last, current: SALE_STORY[mode][step], play };
}
