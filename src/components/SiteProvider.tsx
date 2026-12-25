"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { SearchModal } from "@/components/SearchModal";
import { ConciergeDrawer } from "@/components/ConciergeDrawer";
import { QuickActionModals } from "@/components/QuickActionModals";
import { useModalLock } from "@/lib/useModalLock";

interface SiteContextValue {
  openSearch: () => void;
  openConcierge: (prefill?: string) => void;
  openAbsenceModal: () => void;
  openTourModal: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSiteUI() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteUI must be used inside SiteProvider");
  }
  return ctx;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [conciergePrefill, setConciergePrefill] = useState<string | undefined>(undefined);
  const [absenceOpen, setAbsenceOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const anyModalOpen = searchOpen || conciergeOpen || absenceOpen || tourOpen;
  useModalLock(anyModalOpen);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const openConcierge = useCallback((prefill?: string) => {
    setConciergePrefill(prefill);
    setConciergeOpen(true);
  }, []);
  const openAbsenceModal = useCallback(() => setAbsenceOpen(true), []);
  const openTourModal = useCallback(() => setTourOpen(true), []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setConciergeOpen(false);
        setAbsenceOpen(false);
        setTourOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        openSearch,
        openConcierge,
        openAbsenceModal,
        openTourModal,
      }}
    >
      <div id="site-shell">{children}</div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ConciergeDrawer
        open={conciergeOpen}
        prefill={conciergePrefill}
        onClearPrefill={() => setConciergePrefill(undefined)}
        onClose={() => setConciergeOpen(false)}
      />
      <QuickActionModals
        absenceOpen={absenceOpen}
        onCloseAbsence={() => setAbsenceOpen(false)}
        tourOpen={tourOpen}
        onCloseTour={() => setTourOpen(false)}
      />
    </SiteContext.Provider>
  );
}
