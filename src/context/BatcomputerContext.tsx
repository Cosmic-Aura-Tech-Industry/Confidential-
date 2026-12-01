"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { batAudio } from "@/lib/batSound";

interface BatcomputerContextValue {
  detectiveMode: boolean;
  pulseKey: number;
  audioEnabled: boolean;
  toggleDetectiveMode: () => void;
  toggleAudio: () => void;
}

const BatcomputerContext = createContext<BatcomputerContextValue | null>(null);

export function BatcomputerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [detectiveMode, setDetectiveMode] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const toggleDetectiveMode = useCallback(() => {
    setDetectiveMode((prev) => {
      const next = !prev;
      batAudio.playDetectivePulse(next);
      return next;
    });
    setPulseKey((k) => k + 1);
  }, []);

  const toggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      batAudio.setEnabled(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "v" || e.key === "V" || e.key === "d" || e.key === "D") {
        toggleDetectiveMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleDetectiveMode]);

  return (
    <BatcomputerContext.Provider
      value={{
        detectiveMode,
        pulseKey,
        audioEnabled,
        toggleDetectiveMode,
        toggleAudio,
      }}
    >
      {children}
    </BatcomputerContext.Provider>
  );
}

export function useBatcomputer() {
  const ctx = useContext(BatcomputerContext);
  if (!ctx) {
    throw new Error("useBatcomputer must be used within BatcomputerProvider");
  }
  return ctx;
}
