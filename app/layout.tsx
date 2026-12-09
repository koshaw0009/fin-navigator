import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { BridgeProvider } from "@/components/bridge-provider";
import { FeedbackForm } from "@/components/feedback-form";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const appName = "Фин Навигатор";

export const metadata: Metadata = {
  title: appName,
  description: appName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={cn("font-sans", geist.variable)}>
      <body className="antialiased min-h-screen bg-background flex flex-col">
        <BridgeProvider />
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-14 flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              {appName}
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer id="form" className="border-t scroll-mt-20">
          <div className="container mx-auto px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-2xl">
              <FeedbackForm />
            </div>
          </div>
          <div className="border-t border-white/5">
            <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-8 text-center">
              <div>
                <p className="text-sm font-medium text-white/85">
                  Быстрый вопрос или подбор в мессенджере
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Ответим и поможем выбрать продукт
                </p>
              </div>
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <Link
                  href="https://t.me/finnavigator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-white/85 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
                >
                  <Send className="h-4 w-4 text-emerald-300" />
                  Telegram
                </Link>
                <Link
                  href="https://wa.me/79000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-white/85 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  WhatsApp
                </Link>
              </div>
              <p className="max-w-md text-[11px] leading-relaxed text-white/40 sm:text-xs">
                Сайт носит информационный характер. Мы не выдаём кредиты и займы
              </p>
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} {appName}
              </p>
            </div>
          </div>
        </footer>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
