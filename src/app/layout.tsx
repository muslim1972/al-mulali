import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "تطبيق عشيرة الملالي العنزية | قبيلة عنزة الوائلية بالنجف الأشرف",
  description: "المنصة الرسمية الموحدة لتوثيق أنساب وشجرة وتاريخ وسير أبناء عشيرة الملالي العنزية المنحدرة من الملة عبد الله والملة محمود في النجف الأشرف والعراق منذ 300 عام إلى الحاضر.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-512.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1917",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-screen bg-heritage-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors duration-200 antialiased selection:bg-amber-500 selection:text-stone-950">
        <ThemeProvider>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <footer className="border-t border-stone-200 dark:border-stone-800/80 bg-white/60 dark:bg-stone-900/60 py-8 text-center text-xs text-stone-600 dark:text-stone-400 transition-colors">
                <div className="max-w-7xl mx-auto px-4 space-y-2">
                  <p className="font-amiri text-base text-amber-700 dark:text-amber-300 font-bold">
                    عشيرة الملالي العنزية — قبيلة عنزة الوائلية
                  </p>
                  <p>
                    أحفاد الملة عبد الله والملة محمود — موثق ومهندس وفق إطار عمل <strong className="text-stone-800 dark:text-stone-300">B.R.I.C.K v4.0</strong> ومحرك الإنفاذ الحتمي.
                  </p>
                  <p className="text-stone-500 dark:text-stone-500">
                    رئيس مجلس الإدارة ومطور المنظومة: م. مسلم عقيل عبد الحسن العنزي © {new Date().getFullYear()}
                  </p>
                </div>
              </footer>
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
