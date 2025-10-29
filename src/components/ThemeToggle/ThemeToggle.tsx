'use client'
import {memo, useCallback, useContext} from "react";
import { Sun, Moon } from "lucide-react";
import "./ThemeToggle.css";
import {ThemeContext} from "@/context/ThemeContext";


// -----------------------------
// ThemeToggle component
// -----------------------------
/**
 * Responsibilities:
 * - Allows switching between light and dark themes
 * - Uses ThemeContext to read and update the current theme
 * - Shows Sun icon for light mode and Moon icon for dark mode
 * - Animates the slider based on current theme
 */


type Theme = "light-mode" | "dark-mode";

// Horizontal positions for the slider animation (in px)
const SLIDER_POSITIONS = { light: 0, dark: 28 };

export const ThemeToggle = memo(() => {
    const { theme, changeTheme } = useContext(ThemeContext);
    const isLight = theme === "light-mode";

    /**
     * Toggles the theme between light and dark.
     * Uses useCallback to avoid unnecessary re-renders.
     */
    const handleToggle = useCallback(() => {
        const newTheme: Theme = isLight ? "dark-mode" : "light-mode";
        changeTheme(newTheme);
    }, [isLight, changeTheme]);

    // Dynamic label for accessibility
    const ariaLabel = isLight
        ? "Switch to dark mode"
        : "Switch to light mode";

    return (
        <button
            className="theme-toggle"
            onClick={handleToggle}
            aria-label={ariaLabel}
            aria-pressed={!isLight}
            role="switch"
            type="button"
        >
            {/* Static icons, one for each theme */}
            <Sun size={16} className="sunIcon" aria-hidden="true" />
            <Moon size={16} className="moonIcon" aria-hidden="true" />

            {/* Animated slider indicating the active theme */}
            <span
                className="slider"
                style={{
                    transform: `translateX(${SLIDER_POSITIONS[isLight ? 'light' : 'dark']}px)`,
                }}
                aria-hidden="true"
            />
        </button>
    );
});

ThemeToggle.displayName = "ThemeToggle";