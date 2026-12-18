import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALTMANMUSKFLIPPENING | The Relationship Index",
  description:
    "Two tech titans. Two relationship metrics. One extremely unserious index.",
  metadataBase: new URL("https://altmanmuskflippening.vercel.app"),
  openGraph: {
    title: "ALTMANMUSKFLIPPENING",
    description: "The Relationship Index",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
