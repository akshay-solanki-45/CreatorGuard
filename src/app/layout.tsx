import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CreatorGuard — Local collaborations. Fair deals.",
  description: "Delhi's creator-first marketplace for clear collaboration terms and content permissions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
