'use client'
import {memo, useCallback, useContext} from "react";
import { Sun, Moon } from "lucide-react";
import "./ThemeToggle.css";
import {ThemeContext} from "@/context/ThemeContext";

/**
 * Theme type definition
 * @typedef {'light-mode' | 'dark-mode'} Theme
 */
type Theme = "light-mode" | "dark-mode";

/**
 * Horizontal positions for the animated slider (in pixels).
 *
 * Defines the translateX values for the slider element that
 * indicates the currently active theme.
 *
 * @constant
 * @type {{light: number, dark: number}}
 */
const SLIDER_POSITIONS = { light: 0, dark: 28 };

/**
 * Theme Toggle Component
 *
 * An interactive switch button that toggles between light and dark themes.
 * Uses a slider animation to indicate the current theme state.
 *
 * Features:
 * - Visual toggle with sun/moon icons
 * - Smooth slider animation (translateX transition)
 * - Memoized to prevent unnecessary re-renders
 * - Full accessibility with ARIA attributes
 * - Persists theme preference via ThemeContext
 * - Optimized with useCallback for performance
 *
 * Visual structure:
 * - Sun icon (left) - Represents light mode
 * - Moon icon (right) - Represents dark mode
 * - Animated slider - Moves between icons to indicate active theme
 *
 * @component
 * @memoized
 * @returns {JSX.Element} Rendered theme toggle switch
 *
 * @example
 * // Basic usage in header
 * <ThemeToggle />
 *
 * @example
 * // Component automatically reads/updates theme from ThemeContext
 * // User clicks → Theme changes → localStorage updates → Body class updates
 *
 * @requires ThemeContext - Must be used within ThemeProvider
 */
export const ThemeToggle = memo(() => {
    // Access theme state and updater from context
    const { theme, changeTheme } = useContext(ThemeContext);

    /**
     * Whether light mode is currently active.
     * Used for conditional styling and slider positioning.
     *
     * @type {boolean}
     */
    const isLight = theme === "light-mode";

    /**
     * Toggles between light and dark themes.
     *
     * Memoized with useCallback to prevent re-creating the function
     * on every render, which is important for the memo() wrapper
     * to work effectively.
     *
     * Flow:
     * 1. Determines opposite theme
     * 2. Calls changeTheme from context
     * 3. Context updates localStorage and body className
     *
     * @function
     * @returns {void}
     */
    const handleToggle = useCallback(() => {
        const newTheme: Theme = isLight ? "dark-mode" : "light-mode";
        changeTheme(newTheme);
    }, [isLight, changeTheme]);

    /**
     * Dynamic ARIA label for accessibility.
     * Announces the action that will occur on click.
     *
     * @type {string}
     */
    const ariaLabel = isLight
        ? "Switch to dark mode"
        : "Switch to light mode";

    return (
        <button
            className="theme-toggle"
            onClick={handleToggle}
            aria-label={ariaLabel}
            aria-pressed={!isLight} // Pressed state for dark mode (toggle switch semantics)
            role="switch" // Semantic role for toggle switches
            type="button"
        >
            {/*
              Sun icon: Represents light mode.
              Positioned on the left side of the toggle.
            */}
            <Sun
                size={16}
                className="sunIcon"
                aria-hidden="true" // Decorative, meaning conveyed by aria-label
            />

            {/*
              Moon icon: Represents dark mode.
              Positioned on the right side of the toggle.
            */}
            <Moon
                size={16}
                className="moonIcon"
                aria-hidden="true" // Decorative, meaning conveyed by aria-label
            />

            {/*
              Animated slider indicator.
              Moves horizontally to highlight the active theme icon.
              CSS transition provides smooth animation between positions.
            */}
            <span
                className="slider"
                style={{
                    transform: `translateX(${SLIDER_POSITIONS[isLight ? 'light' : 'dark']}px)`,
                }}
                aria-hidden="true" // Purely visual, no semantic meaning
            />
        </button>
    );
});

/**
 * Display name for React DevTools.
 * Required when using memo() to maintain readable component names.
 */
ThemeToggle.displayName = "ThemeToggle";