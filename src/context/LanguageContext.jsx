import { createContext, useContext, useEffect, useState, useMemo } from "react";

const SUPPORTED_LANGUAGES = ["fa", "en", "ar"];
const DEFAULT_LANGUAGE = "fa";
const STORAGE_KEY = "app_lang";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    const direction = language === "en" ? "ltr" : "rtl";
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language]);

  const value = useMemo(() => {
    const isRtl = language === "fa" || language === "ar";
    const dir = isRtl ? "rtl" : "ltr";

    const changeLanguage = (nextLang) => {
      if (SUPPORTED_LANGUAGES.includes(nextLang)) {
        setLanguage(nextLang);
      }
    };

    return {
      language,
      setLanguage: changeLanguage,
      isRtl,
      dir,
      supportedLanguages: SUPPORTED_LANGUAGES,
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }

  return context;
}
