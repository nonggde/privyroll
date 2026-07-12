import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "PrivyRoll | Confidential Payroll", description: "Private payroll settlement powered by iExec Nox" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body style={{"--font-sans":"Arial, Helvetica, sans-serif","--font-mono":"'Courier New', monospace"} as React.CSSProperties}>{children}</body></html>;
}
