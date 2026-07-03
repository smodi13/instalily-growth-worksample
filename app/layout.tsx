import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InstaLILY Growth Work Sample",
  description: "Use case assessment, pilot ROI toolkit, and analyst module for an industrial distribution workflow."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
