"use client";

import { ThemeProvider } from "@teispace/next-themes/client";

interface RootProviderProps {
  children: React.ReactNode;
}

function RootProvider({ children }: RootProviderProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}

export { RootProvider };
