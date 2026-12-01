import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { AppToaster } from "@/components/providers/toaster";
import { ThemeProvider } from "@/components/providers/theme-provider";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MonMag - Personal money management",
    template: "%s | MonMag",
  },
  description:
    "Track transactions, accounts, budgets, savings goals and debts in one clear, private workspace.",
  applicationName: "MonMag",
  robots: { index: false, follow: false },
  icons: {
    icon: "/monmag-logo.png",
    shortcut: "/monmag-logo.png",
    apple: "/monmag-logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "var(--brand)",
              borderRadius: "16px",
              fontFamily: "var(--font-sans), sans-serif",
              colorBackground: "var(--surface)",
              colorForeground: "var(--foreground)",
              colorMutedForeground: "var(--mist)",
              colorInput: "var(--input)",
              colorInputForeground: "var(--foreground)",
            },
            options: {
              unsafe_disableDevelopmentModeWarnings: true,
            },
          }}
          localization={{
            signIn: {
              start: {
                title: "Sign In to MonMag",
              },
            },
          }}
        >
          <ThemeProvider>
            {children}
            <AppToaster />
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}