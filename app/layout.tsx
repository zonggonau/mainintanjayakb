import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Kabupaten Intan Jaya - Website Resmi Pemerintah",
  description: "Website resmi Pemerintah Kabupaten Intan Jaya, Papua Tengah. Informasi profil, pemerintahan, layanan publik, dan berita terkini.",
  keywords: "Intan Jaya, Papua Tengah, Pemerintah Kabupaten, Layanan Publik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
