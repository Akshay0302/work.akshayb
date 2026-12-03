import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeDock from "@/components/ThemeDock";
import NavTracker from "@/components/NavTracker";
import ScrollTop from "@/components/ScrollTop";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://work.akshayb.com"),
  title: "Akshay Bhatnagar — Product Designer, Mobile & AI Workflows",
  description:
    "Product Designer II at Lucid Motors. Mobile apps, design systems and AI-assisted prototyping. Open to relocate to Dubai, UAE.",
  openGraph: {
    title: "Akshay Bhatnagar — Product Designer",
    description: "Mobile products and the AI workflows that help teams ship faster.",
    url: "https://work.akshayb.com",
    type: "website",
    siteName: "Akshay Bhatnagar",
  },
  twitter: { card: "summary_large_image", title: "Akshay Bhatnagar — Product Designer", description: "Mobile products and the AI workflows that help teams ship faster." },
};

// Runs before first paint so there is no theme flash. Saved choice > ?theme= > system preference.
const themeScript = `(function(){try{var ok=['light','warm','dark'];var q=new URLSearchParams(location.search).get('theme');var t=ok.indexOf(q)>-1?q:localStorage.getItem('theme');if(ok.indexOf(t)<0){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ThemeDock />
        <ScrollTop />
        <NavTracker />
      </body>
    </html>
  );
}
