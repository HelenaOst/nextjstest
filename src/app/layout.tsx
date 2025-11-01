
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

/**
 * Мінімізований інлайн-скрипт для миттєвого запобігання "червоному мерехтінню".
 * Виконується до гідратації, миттєво встановлюючи клас теми на body.
 */
const themeSetterScript = `
(function() {
  function getTheme() {
    try {
      const t = localStorage.getItem('theme');
      return (t === 'dark-mode' || t === 'light-mode') ? t : 'light-mode';
    } catch (e) {
      return 'light-mode';
    }
  }
  // МИТТЄВО застосовуємо клас до body
  document.body.className = getTheme();
})();
`;

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body suppressHydrationWarning={true}>
        <script
            dangerouslySetInnerHTML={{ __html: themeSetterScript }}
            suppressHydrationWarning={true}
        />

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