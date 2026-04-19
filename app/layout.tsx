import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Remote Work Productivity Tracker",
  description: "Track remote work productivity and get AI-driven insights",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
