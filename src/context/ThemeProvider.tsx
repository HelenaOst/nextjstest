'use client'

import { useState } from "react";
import { ThemeContext } from "@/context/ThemeContext";

/**
 * Helper function to determine the initial theme value.
 *
 * Runs only on the client side. If localStorage is available,
 * it retrieves the previously saved theme. Otherwise, it defaults to 'light-mode'.
 *
 * This logic prevents hydration mismatch by avoiding direct access
 * to browser APIs during SSR (Server-Side Rendering).
 */
const getInitialTheme = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
        // Retrieve saved theme or fallback to light mode
        return localStorage.getItem("theme") || 'light-mode';
    }

    // Default theme for SSR environment
    return 'light-mode';
};

/**
 * ThemeProvider component
 *
 * Provides the current theme and a function to change it
 * through React Context API. It ensures:
 *  - Synchronization between React state and localStorage
 *  - Immediate DOM update via document.body.className
 *  - Persistent theme across browser sessions
 */
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {

    // Initialize theme state with persisted or default value
    const [theme, setTheme] = useState(getInitialTheme);

    /**
     * Updates the theme:
     *  - Changes local React state
     *  - Persists the new theme in localStorage
     *  - Applies the theme class to <body> for instant visual update
     */
    const changeTheme = (newTheme: string) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);

        // Guard against SSR: document is available only in the browser
        if (typeof document !== 'undefined') {
            document.body.className = newTheme;
        }
    };

    // Provide theme context to all child components
    return (
        <ThemeContext.Provider value={{ theme, changeTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
