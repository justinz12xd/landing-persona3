"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";

export function useSectionBack() {
  const router = useRouter();

  const goBack = useCallback(() => {
    router.push("/");
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" ||
        e.key === "Backspace" ||
        (e.key === "ArrowLeft" && !e.metaKey && !e.ctrlKey)
      ) {
        goBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goBack]);

  return goBack;
}
