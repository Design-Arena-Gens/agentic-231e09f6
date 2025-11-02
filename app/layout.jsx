import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import Providers from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-satoshi",
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "Echelon AI Marketing Platform",
  description:
    "Echelon is the AI-first marketing intelligence platform that orchestrates campaigns, insights, and creative production in real time."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={cn("bg-background text-foreground", inter.variable)}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
