"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ACTIVE_SKIN_ID } from "@/data/site";
import { ENV } from "@/lib/env";
import { applySkinToDocument, getSkinById } from "@/lib/skins";
import { ThemeSkin, ThemeSkinId } from "@/lib/skins/contract";

interface SkinContextValue {
  skin: ThemeSkin;
  skinId: ThemeSkinId;
  setSkinId: (next: ThemeSkinId) => void;
}

const initialSkin = getSkinById(ACTIVE_SKIN_ID);

const SkinContext = createContext<SkinContextValue>({
  skin: initialSkin,
  skinId: initialSkin.id,
  setSkinId: () => {},
});

export function useSkin() {
  return useContext(SkinContext);
}

export function SkinProvider({ children }: { children: ReactNode }) {
  const [skinId, setSkinIdState] = useState<ThemeSkinId>(initialSkin.id);

  const skin = useMemo(() => getSkinById(skinId), [skinId]);

  const setSkinId = useCallback((next: ThemeSkinId) => {
    setSkinIdState(next);
  }, []);

  useEffect(() => {
    applySkinToDocument(skin);
  }, [skin]);

  useEffect(() => {
    if (!ENV.enableThemeSwitcher) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const querySkin = params.get("skin");
      if (querySkin) {
        const matched = getSkinById(querySkin);
        if (matched.id === querySkin) {
          setSkinIdState(matched.id);
        }
      }
    } catch {
      // Ignore invalid URL query parsing
    }
  }, []);

  const value = useMemo(
    () => ({
      skin,
      skinId: skin.id,
      setSkinId,
    }),
    [skin, setSkinId]
  );

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}
