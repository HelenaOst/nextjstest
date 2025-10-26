import type {Metadata} from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import {Footer} from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Okten Movies",
  description: "Your gateway to cinema",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
      <Header/>
      <main className="main-content">
        {children}
      </main>
      <Footer/>
      </body>
    </html>
  );
}
