import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AK-TECHNOLOGY",
    template: "%s | AK-TECHNOLOGY"
  },
  description: "IT, systems and security products — AK-TECHNOLOGY.",
  icons: [{ rel: "icon", url: "/favicon.png" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

