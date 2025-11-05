import { createContext } from "react";

/**
 * Defines the shape of the Theme Context object.
 *
 * Provides the current theme and a method to update it.
 */
interface IContextProps {
    theme: string;
    changeTheme: (theme: string) => void;
}

/**
 * Default context values used when a component consumes the context
 * outside of a ThemeProvider (for example, during initial render or tests).
 *
 * Logs a warning to help detect usage outside a valid provider.
 */
const defaultTheme: IContextProps = {
    theme: 'light-mode',
    changeTheme: (theme: string) => {
        console.log('ThemeContext: changeTheme called outside provider:', theme);
    },
};

/**
 * React Context instance for managing theme state across the application.
 *
 * Components can access or update the theme via useContext(ThemeContext).
 */
export const ThemeContext = createContext<IContextProps>(defaultTheme);
