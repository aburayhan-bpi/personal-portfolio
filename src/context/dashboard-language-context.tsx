"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { translations } from "./translations";
import {
  type DashboardLanguage,
  type TranslationKey,
} from "./translations/types";

interface DashboardLanguageContextValue {
  language: DashboardLanguage;
  setLanguage: (language: DashboardLanguage) => void;
  t: (key: TranslationKey) => string;
}

const DashboardLanguageContext =
  createContext<DashboardLanguageContextValue | null>(null);

const STORAGE_KEY = "dashboard-language";

export function DashboardLanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<DashboardLanguage>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "sq") {
        setLanguageState(saved);
      }
    } catch {
      setLanguageState("en");
    }
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === "en" || event.newValue === "sq") {
        setLanguageState(event.newValue);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setLanguage = (nextLanguage: DashboardLanguage) => {
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Ignore storage write failures and keep in-memory state.
    }
  };

  const value = useMemo<DashboardLanguageContextValue>(() => {
    const bundle = translations[language] as Partial<
      Record<TranslationKey, string>
    >;
    const t = (key: TranslationKey) => bundle[key] ?? key;
    return { language, setLanguage, t };
  }, [language]);

  return (
    <DashboardLanguageContext.Provider value={value}>
      {children}
    </DashboardLanguageContext.Provider>
  );
}

export function useDashboardLanguage() {
  const context = useContext(DashboardLanguageContext);
  if (!context) {
    throw new Error(
      "useDashboardLanguage must be used within DashboardLanguageProvider",
    );
  }
  return context;
}
