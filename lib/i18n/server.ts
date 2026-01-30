import { cookies } from "next/headers";
import { DEFAULT_LANG, LANG_COOKIE, normalizeLang, type Lang } from "@/lib/i18n/shared";

export function getServerLang(): Lang {
  try {
    const raw = cookies().get(LANG_COOKIE)?.value;
    return normalizeLang(raw);
  } catch {
    return DEFAULT_LANG;
  }
}

