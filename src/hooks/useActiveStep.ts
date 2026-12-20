// src/hooks/useActiveStep.ts
// Which of a list of elements is crossing the middle of the screen.
import { useEffect, useRef, useState } from "react";

export function useActiveStep<T extends HTMLElement>() {
  const refs = useRef<(T | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(refs.current.indexOf(hit.target as T));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return { refs, active };
}
