import type {Metadata} from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import {Footer} from "@/components/Footer/Footer";
import ClientLayout from "@/app/ClientLayout";
import {ThemeProvider} from "@/context/ThemeProvider";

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
      <ThemeProvider>
      <Header/>
      <main className="main-content">
        <ClientLayout>{children}</ClientLayout>
      </main>
      <Footer/>
      </ThemeProvider>
      </body>
    </html>
  );
}
