import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { SwRegister } from "@/components/p2p/sw-register";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Next.js НЕ добавляет basePath к абсолютным путям в metadata (manifest,
// иконки). Для GitHub Pages (/<repo>/) эти файлы лежат под basePath,
// поэтому префикс подставляем вручную. Значение READ_ONLY: подставляется
// из env на этапе сборки (пусто для корневого хостинга).
const BASE = (() => {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();
  return raw.startsWith("/") && raw !== "/" ? raw.replace(/\/+$/, "") : "";
})();

export const metadata: Metadata = {
  title: "Walt P2P Терминал — децентрализованный мониторинг курсов",
  description:
    "Инструмент для работы с P2P API Walt: лучшие курсы, спред, матрица рынков, избранное, алерты, калькулятор сделки и P2P-сеть между браузерами через WebRTC. Работает офлайн. © Дуплей Максим Игоревич (maestro7it, quadd4rv1n7).",
  keywords: ["P2P", "Walt", "P2P API", "курсы", "USDT", "мониторинг", "трейдинг", "WebRTC", "PWA"],
  authors: [{ name: "Дуплей Максим Игоревич" }],
  creator: "Дуплей Максим Игоревич (maestro7it, quadd4rv1n7)",
  publisher: "Дуплей Максим Игоревич",
  manifest: `${BASE}/manifest.webmanifest`,
  applicationName: "Walt P2P Терминал",
  icons: {
    icon: [
      { url: `${BASE}/icons/icon-64.png`, sizes: "64x64", type: "image/png" },
      { url: `${BASE}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${BASE}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: `${BASE}/icons/icon-192.png`,
  },
  appleWebApp: {
    capable: true,
    title: "P2P Терминал",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#101613",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          themes={["light", "dark", "orange", "purple", "sky"]}
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors closeButton />
          <SwRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
