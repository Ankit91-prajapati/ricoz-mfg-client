import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ClerkProvider } from "@clerk/nextjs";
import { ricozClerkAppearance } from "@/lib/clerkAppearance";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ricoz | Manufacturing Operations ERP",
  description: "Manufacturing operations management, shop-floor dispatch, and machine telemetry cockpit.",
};

const defaultDevPublishableKey = "pk_test_Y2xlcmsuaHR0cDovL2xvY2FsaG9zdDozMDAwJAA";
const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || defaultDevPublishableKey;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased bg-[#000521] text-[#F4F7FF] theme-scrollbar font-sans selection:bg-[#0E4EB2] selection:text-[#F4F7FF]">
        <ClerkProvider
          publishableKey={clerkPublishableKey}
          appearance={ricozClerkAppearance}
        >
          {children}
        </ClerkProvider>

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#020C47",
              color: "#F4F7FF",
              border: "1px solid #011F65",
            },
          }}
        />
      </body>
    </html>
  );
}
