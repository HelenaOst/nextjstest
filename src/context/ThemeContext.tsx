import { createContext } from "react";

/**
 * Theme Context Props Interface
 *
 * Defines the shape of the theme context value that will be provided
 * to all consuming components throughout the application.
 *
 * @interface IContextProps
 * @property {string} theme - Current active theme ('light-mode' or 'dark-mode')
 * @property {(theme: string) => void} changeTheme - Function to update the theme
 */
interface IContextProps {
    theme: string;
    changeTheme: (theme: string) => void;
}

/**
 * Default theme context value.
 *
 * Provides fallback values used when ThemeContext is accessed outside
 * of a ThemeProvider. This should rarely happen in production but provides
 * a safe default to prevent runtime errors during development or testing.
 *
 * Default behavior:
 * - theme: 'light-mode' (safe, widely compatible default)
 * - changeTheme: No-op function that logs to console (development aid)
 *
 * Note: The console.log helps developers identify when components
 * are consuming ThemeContext without being wrapped in ThemeProvider.
 *
 * @constant
 * @type {IContextProps}
 */
const defaultTheme: IContextProps = {
    theme: 'light-mode',
    changeTheme: (theme: string) => {
        console.log('ThemeContext: changeTheme called outside provider:', theme);
    },
};

/**
 * Theme Context
 *
 * React context for managing application-wide theme state.
 * Provides theme value and updater function to all descendant components.
 *
 * Architecture:
 * - Created with default values (fallback behavior)
 * - Actual values provided by ThemeProvider component
 * - Consumed by components via useContext(ThemeContext)
 *
 * Usage pattern:
 * 1. Wrap app in ThemeProvider (RootLayout)
 * 2. Access in components via useContext
 * 3. Read theme or call changeTheme as needed
 *
 * @constant
 * @type {React.Context<IContextProps>}
 *
 * @example
 * // Provider setup in RootLayout
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 *
 * @example
 * // Consumer usage in any component
 * const { theme, changeTheme } = useContext(ThemeContext);
 *
 * // Read current theme
 * console.log(theme); // 'light-mode' or 'dark-mode'
 *
 * // Update theme
 * changeTheme('dark-mode');
 *
 * @see ThemeProvider - Provider component that supplies actual theme values
 * @see ThemeToggle - Example consumer component that uses this context
 */
export const ThemeContext = createContext<IContextProps>(defaultTheme);