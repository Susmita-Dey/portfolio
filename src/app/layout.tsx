import type { Metadata } from "next";
import {
  DM_Sans,
  Great_Vibes,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import CommandPalette from "@/components/CommandPalette";
// import { Analytics } from "@vercel/analytics/react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://susmitadey.vercel.app"),
  title: {
    default: "Susmita Dey | Full-Stack Developer & Designer",
    template: "%s | Susmita Dey",
  },
  description:
    "Full-Stack Software Developer, Mobile App Builder, UI/UX Designer & Agentic AI Engineer available for hire and freelance projects worldwide.",
  keywords: [
    "Susmita Dey",
    "Software Developer",
    "Web Developer",
    "Mobile App Developer",
    "Agentic AI",
    "UI/UX Designer",
    "Freelancer",
    "Portfolio",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "Susmita Dey | Full-Stack Developer & Designer",
    description:
      "Full-Stack Software Developer, Mobile App Builder, UI/UX Designer & Agentic AI Engineer.",
    url: "https://susmitadey.vercel.app/",
    siteName: "Susmita Dey Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Susmita Dey | Full-Stack Developer & Designer",
    description:
      "Full-Stack Software Developer, Mobile App Builder, UI/UX Designer & Agentic AI Engineer.",
    creator: "@its_Susmita_Dey",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html
        lang="en"
        suppressHydrationWarning
        className={`${dmSans.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${greatVibes.variable}`}
      >
        <head />
        <body className="font-sans antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navigation />
            <MobileNav />
            <CommandPalette />
            {children}
            <Footer />
            {/* <Analytics /> */}
          </ThemeProvider>
        </body>
      </html>
    </>
  );
}
