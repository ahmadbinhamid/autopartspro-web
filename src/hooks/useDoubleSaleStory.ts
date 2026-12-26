// src/hooks/useDoubleSaleStory.ts
// Steps both endings together once visible, so they can be compared.
import { useCallback, useEffect, useState } from "react";
import { SALE_STEP_MS, SALE_STORY_STEPS } from "@/constants/doubleSale";

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useDoubleSaleStory(started: boolean) {
  const [step, setStep] = useState(0);
  const last = SALE_STORY_STEPS - 1;

  useEffect(() => {
    if (!started || step >= last) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), prefersStill() ? 0 : SALE_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [started, step, last]);

  const replay = useCallback(() => setStep(0), []);

  return { step, finished: step === last, replay };
}
