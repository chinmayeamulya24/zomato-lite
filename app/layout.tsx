import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { UtensilsIcon } from "@/components/icons";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["600", "700"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Zomato Lite",
  description: "Reviews for Ludhiana Burrito",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <div className="mx-auto max-w-[560px] px-5 pb-16">
          <header className="flex items-center py-5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral text-white">
                <UtensilsIcon className="h-[18px] w-[18px]" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">Zomato Lite</span>
            </Link>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
