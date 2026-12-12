import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natural Fitness Gym | Train Hard. Stay Natural.",
  description: "A premium fitness experience and member-first gym community."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
