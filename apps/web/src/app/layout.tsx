import type { Metadata } from "next";
import { Onest } from "next/font/google";

import "@affise/ui/globals.css";
import { RootProvider } from "./provider";

export const fontOnest = Onest({
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Affise",
    default: "Affise",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${fontOnest.variable} h-full font-sans antialiased`}
      suppressHydrationWarning
    >
      <body>
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
