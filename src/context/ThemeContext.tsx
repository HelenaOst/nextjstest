import { createContext } from "react";


// -----------------------------
// Theme Context Configuration
// -----------------------------

/**
 * Defines the structure of the ThemeContext.
 *
 * @property theme - The current theme mode (e.g. 'light-mode' or 'dark-mode')
 * @property changeTheme - Function to update the current theme
 */
type ContextProps = {
    theme: string;
    changeTheme: (theme: string) => void;
};


/**
 * Default context values.
 * Used as a fallback when no ThemeContext.Provider is found.
 *
 * Note: The default `changeTheme` function only logs the new theme
 * and should be overridden by the provider in App.tsx.
 */
const defaultTheme: ContextProps = {
    theme: 'light-mode',
    changeTheme: (theme: string) => {
        console.log(theme);
    },
};


/**
 * Global Theme Context.
 * Provides theme mode and theme-switching logic
 * across the entire application.
 */
export const ThemeContext = createContext<ContextProps>(defaultTheme);
