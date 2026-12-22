"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useScrollTo } from "./smooth-scroll-provider";

export type EnquiryTab = "family" | "professional";

type EnquiryContextValue = {
  tab: EnquiryTab;
  setTab: (tab: EnquiryTab) => void;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
  startEnquiry: (role?: string, tab?: EnquiryTab) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/**
 * Carries a role or audience selection from anywhere on the page into the
 * concierge form, then glides the visitor down to begin their request.
 */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<EnquiryTab>("family");
  const [selectedRole, setSelectedRole] = useState("");
  const scrollTo = useScrollTo();

  const startEnquiry = useCallback(
    (role?: string, nextTab: EnquiryTab = "family") => {
      setTab(nextTab);
      if (role) setSelectedRole(role);

      scrollTo("#concierge", {
        offset: 0,
        duration: 1.5,
      });
    },
    [scrollTo],
  );

  const value = useMemo(
    () => ({ tab, setTab, selectedRole, setSelectedRole, startEnquiry }),
    [tab, selectedRole, startEnquiry],
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }

  return context;
}
