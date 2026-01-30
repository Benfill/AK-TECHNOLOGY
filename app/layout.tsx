import type { Metadata } from "next";
import "./globals.css";
import ToastProvider from "@/components/ToastProvider";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { getServerLang } from "@/lib/i18n/server";

function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return new URL("http://localhost:3000");
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "AK-TECHNOLOGY",
    template: "%s | AK-TECHNOLOGY"
  },
  description: "IT, systems and security products — AK-TECHNOLOGY.",
  icons: [{ rel: "icon", url: "/favicon.png" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getServerLang();
  return (
    <html lang={lang}>
      <head>
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
            (function () {
              try {
                var storageKey = 'ak_theme';
                var m = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
                var root = document.documentElement;

                function getPref() {
                  try { return localStorage.getItem(storageKey) || 'system'; } catch (e) { return 'system'; }
                }

                function computeIsDark(pref) {
                  if (pref === 'dark') return true;
                  if (pref === 'light') return false;
                  return !!(m && m.matches);
                }

                function apply(pref) {
                  var isDark = computeIsDark(pref);
                  root.classList.toggle('dark', isDark);
                  root.style.colorScheme = isDark ? 'dark' : 'light';
                  root.dataset.theme = pref;
                }

                function setPref(pref) {
                  try {
                    if (pref === 'system') localStorage.removeItem(storageKey);
                    else localStorage.setItem(storageKey, pref);
                  } catch (e) {}
                  apply(pref);
                }

                // Expose minimal API for the toggle (client components).
                window.__akTheme = {
                  get: getPref,
                  set: setPref
                };

                var pref = getPref();
                apply(pref);

                function onSystemChange() {
                  if (getPref() !== 'system') return;
                  apply('system');
                }

                if (m && m.addEventListener) m.addEventListener('change', onSystemChange);
                else if (m && m.addListener) m.addListener(onSystemChange);
              } catch (e) {}
            })();
          `
          }}
        />
      </head>
      <body className="min-h-screen bg-[rgb(var(--page-bg))] text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-50">
        <ToastProvider>
          {children}
          <WhatsAppWidget />
        </ToastProvider>
      </body>
    </html>
  );
}
