import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ThemeProvider } from "@/context/ThemeProvider";


// -----------------------------
// Global Metadata
// -----------------------------

/**
 * Default SEO metadata for the entire application.
 *
 * Automatically applied to all routes unless overridden.
 */
export const metadata: Metadata = {
    title: "Okten Movies",
    description: "Your gateway to cinema",
};


// -----------------------------
// Pre-render Theme Script
// -----------------------------

/**
 * Inline script that sets the correct theme class on <body>
 * before React hydration occurs.
 *
 * This prevents a "flash of incorrect theme" (FOIT)
 * by reading the saved value from localStorage
 * and applying it synchronously.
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
  // Apply theme immediately before render
  document.body.className = getTheme();
})();
`;


// -----------------------------
// Root Layout Component
// -----------------------------

/**
 * Root layout wrapping all pages.
 *
 * Responsibilities:
 *  - Define global HTML structure and <html>/<body> tags
 *  - Inject early theme script before hydration
 *  - Wrap application in ThemeProvider for context access
 *  - Include persistent Header and Footer components
 */
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body suppressHydrationWarning={true}>
        {/* Inject pre-render theme script */}
        <script
            dangerouslySetInnerHTML={{ __html: themeSetterScript }}
            suppressHydrationWarning={true}
        />

        {/* Provide theme context and global layout */}
        <ThemeProvider>
            {/* Persistent header navigation */}
            <Header />

            {/* Main content outlet */}
            <main className="main-content">
                {children}
            </main>

            {/* Persistent footer */}
            <Footer />
        </ThemeProvider>
        </body>
        </html>
    );
}
