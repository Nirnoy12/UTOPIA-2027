"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function ThemeRuntime() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("grayscale") === "1") {
      document.documentElement.setAttribute("data-grayscale", "true");
    } else {
      document.documentElement.removeAttribute("data-grayscale");
    }
  }, [searchParams]);

  return null;
}
