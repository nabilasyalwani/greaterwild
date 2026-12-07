import type { Metadata, Viewport } from "next";
import { site } from "@/shared/config";
import { fontVariables } from "@/shared/config/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#1A1015",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
