import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumkum Hotel | Kishangarh",
  description:
    "Discover Kumkum Hotel in Kishangarh, Rajasthan. Rooms, restaurant, banquet and garden facilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
