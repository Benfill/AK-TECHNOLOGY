"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n/shared";
import { DEFAULT_LANG, LANG_COOKIE, normalizeLang } from "@/lib/i18n/shared";

function getCookieLang(): Lang | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";").map((s) => s.trim());
  const raw = parts.find((p) => p.startsWith(`${LANG_COOKIE}=`));
  if (!raw) return null;
  const value = raw.split("=").slice(1).join("=");
  return normalizeLang(decodeURIComponent(value));
}

export function useLang() {
  const router = useRouter();
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ak_lang");
      if (saved) return setLangState(normalizeLang(saved));
    } catch {
      // ignore
    }
    const fromCookie = getCookieLang();
    if (fromCookie) setLangState(fromCookie);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    try {
      window.localStorage.setItem("ak_lang", next);
    } catch {
      // ignore
    }
    try {
      document.cookie = `${LANG_COOKIE}=${encodeURIComponent(next)}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } catch {
      // ignore
    }
    router.refresh();
  }

  return { lang, setLang };
}
