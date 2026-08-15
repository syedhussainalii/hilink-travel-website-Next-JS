// app/layout.tsx
// import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel App", 
  description: "Explore and travel with ease", 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {/* <Footer /> */}
        <main className="relative overflow-hidden">{children}</main>
      </body>
    </html>
  );
}