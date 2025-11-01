import type {Metadata} from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import {Footer} from "@/components/Footer/Footer";
import ClientLayout from "@/app/ClientLayout";
import {ThemeProvider} from "@/context/ThemeProvider";

/**
 * Application metadata configuration.
 *
 * Defines SEO-critical information including title and description
 * that will be rendered in the document head.
 *
 * @type {Metadata}
 */
export const metadata: Metadata = {
    title: "Okten Movies",
    description: "Your gateway to cinema",
};

/**
 * Minified inline theme initialization script.
 *
 * This script executes synchronously before React hydration to prevent
 * Flash of Unstyled Content (FOUC) or theme flickering. It immediately
 * reads the saved theme from localStorage and applies it to the body element.
 *
 * CRITICAL: Must be inline (not external) to execute before any paint.
 *
 * @constant {string}
 * @see {@link https://web.dev/cls/|Cumulative Layout Shift}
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
  // Apply theme class to body immediately before any rendering occurs
  document.body.className = getTheme();
})();
`;

/**
 * Root Layout Component
 *
 * The main layout wrapper for the entire Next.js application.
 * Provides the basic HTML structure, theme initialization, and common layout elements.
 *
 * Layout hierarchy:
 * - Inline theme script (executes before hydration)
 * - ThemeProvider (manages theme state after hydration)
 * - Header (persistent navigation)
 * - Main content area with ClientLayout wrapper
 * - Footer (persistent footer)
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Page content to be rendered within the layout
 * @returns {JSX.Element} Complete HTML document structure with layout
 *
 * @example
 * // Automatically wraps all pages in the application
 * // app/page.tsx content will be passed as children
 *
 * @remarks
 * - Uses suppressHydrationWarning to prevent warnings from theme script and body className
 * - Theme script modifies DOM before React hydration (intentional hydration mismatch)
 * - Script is safe as it only sets a single className before hydration begins
 */
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body suppressHydrationWarning={true}>
        {/*
          Inline theme initialization script.
          Executes synchronously before React hydration to prevent theme flash.
          suppressHydrationWarning prevents React warnings about pre-hydration DOM modifications.
        */}
        <script
            dangerouslySetInnerHTML={{ __html: themeSetterScript }}
            suppressHydrationWarning={true}
        />

        {/* Theme context provider - manages theme state after hydration */}
        <ThemeProvider>
            {/* Persistent header navigation */}
            <Header/>

            {/* Main content area with client-side layout wrapper */}
            <main className="main-content">
                <ClientLayout>{children}</ClientLayout>
            </main>

            {/* Persistent footer */}
            <Footer/>
        </ThemeProvider>
        </body>
        </html>
    );
}