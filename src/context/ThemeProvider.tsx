'use client'

import { useState } from "react";
import { ThemeContext } from "@/context/ThemeContext";

/**
 * Retrieves the initial theme preference.
 *
 * Lazy initialization function that reads the theme from localStorage
 * on the client side. This function is called only once during the
 * first render, avoiding unnecessary re-execution on subsequent renders.
 *
 * Execution context:
 * - Runs only on client (component has 'use client' directive)
 * - Called once during useState initialization
 * - Not called on SSR (returns default immediately)
 *
 * Fallback strategy:
 * 1. Try to read from localStorage (persisted user preference)
 * 2. If localStorage unavailable or empty, return 'light-mode'
 * 3. If window is undefined (SSR), return 'light-mode'
 *
 * @function
 * @returns {string} Theme value - either 'light-mode' or 'dark-mode'
 *
 * @example
 * // First visit (no localStorage)
 * getInitialTheme() // Returns: 'light-mode'
 *
 * @example
 * // Returning user (localStorage exists)
 * getInitialTheme() // Returns: 'dark-mode' (if previously saved)
 */
const getInitialTheme = () => {
    // Client-side check: Ensure we're in browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
        // Read from localStorage, fallback to 'light-mode' if empty
        return localStorage.getItem("theme") || 'light-mode';
    }

    // SSR or localStorage unavailable: Return default theme
    return 'light-mode';
};

/**
 * Theme Provider Component
 *
 * Context provider that manages global theme state and persistence.
 * Handles theme initialization from localStorage and synchronizes
 * theme changes across the application.
 *
 * Responsibilities:
 * - Initialize theme from localStorage (lazy initialization)
 * - Provide theme value and updater to all child components
 * - Persist theme changes to localStorage
 * - Update document body className for CSS theme application
 *
 * Theme synchronization points:
 * 1. Inline script in RootLayout (prevents FOUC before hydration)
 * 2. ThemeProvider initialization (after hydration)
 * 3. changeTheme function (user-triggered updates)
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that can access theme context
 * @returns {JSX.Element} Theme context provider wrapping children
 *
 * @example
 * // Wrap application in RootLayout
 * <ThemeProvider>
 *   <Header />
 *   <main>{children}</main>
 *   <Footer />
 * </ThemeProvider>
 *
 * @example
 * // Access theme in child components
 * const { theme, changeTheme } = useContext(ThemeContext);
 *
 * @see RootLayout - Contains inline script for FOUC prevention
 * @see ThemeContext - Context definition and type information
 */
export const ThemeProvider = ({ children }: {children: React.ReactNode}) => {
    /**
     * Current theme state.
     *
     * Initialized using lazy initialization pattern (function parameter)
     * instead of useEffect. This improves performance by:
     * - Reading localStorage only once (not on every render)
     * - Avoiding flash of wrong theme during initial render
     * - Eliminating unnecessary re-render from useEffect
     *
     * Note: The inline script in RootLayout prevents FOUC before this
     * component hydrates, so this initialization is purely for React state.
     *
     * @type {string}
     */
    const [theme, setTheme] = useState(getInitialTheme);

    /**
     * Updates theme and persists the change.
     *
     * Performs three actions:
     * 1. Updates React state (triggers re-render of consuming components)
     * 2. Persists to localStorage (survives page reloads)
     * 3. Updates body className (applies CSS theme immediately)
     *
     * The body className update is redundant with the inline script
     * but ensures consistency if changeTheme is called after hydration.
     *
     * @function
     * @param {string} newTheme - New theme value ('light-mode' or 'dark-mode')
     * @returns {void}
     *
     * @example
     * changeTheme('dark-mode') // Switches to dark mode
     */
    const changeTheme = (newTheme: string) => {
        // Update React state
        setTheme(newTheme);

        // Persist to localStorage for future sessions
        localStorage.setItem("theme", newTheme);

        // Update body class for immediate CSS effect
        if (typeof document !== 'undefined') {
            document.body.className = newTheme;
        }
    };

    return (
        <ThemeContext.Provider value={{theme, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};