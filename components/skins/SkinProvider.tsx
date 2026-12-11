"use client";

import { createContext, type ReactNode, useContext, useEffect, useMemo } from "react";
import { applySkinToDocument, getSkinById } from "@/lib/skins";
import type { ThemeSkinId } from "@/lib/skins/contract";

const SkinContext = createContext({ skin: getSkinById() });

export function useSkin() {
  return useContext(SkinContext);
}

export function SkinProvider({ children, skinId }: { children: ReactNode; skinId: ThemeSkinId }) {
  const value = useMemo(() => ({ skin: getSkinById(skinId) }), [skinId]);

  useEffect(() => {
    applySkinToDocument(value.skin);
  }, [value]);

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}
