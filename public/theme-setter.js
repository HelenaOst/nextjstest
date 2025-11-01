/**
 * Theme Initialization Script
 *
 * This is an inline script that must execute immediately before the page renders.
 * Its primary function is to apply the saved theme class to the <body> element
 * synchronously, preventing flash of unstyled content (FOUC) or theme flickering.
 *
 * @module ThemeInit
 * @description Prevents visual "flashing" by applying theme before DOM render
 */

(function() {
    /**
     * Retrieves the saved theme preference from localStorage.
     *
     * Attempts to read the user's theme preference from browser storage.
     * If no valid theme is found or localStorage is unavailable, returns
     * the default theme.
     *
     * @function getThemeClass
     * @returns {string} Theme class name - either 'dark-mode' or 'light-mode'
     * @private
     */
    function getThemeClass() {
        try {
            // Safely attempt to read theme from localStorage
            const savedTheme = localStorage.getItem('theme');

            // Validate that the saved theme is one of our supported options
            if (savedTheme === 'dark-mode' || savedTheme === 'light-mode') {
                return savedTheme;
            }
        } catch (e) {
            // Silently handle localStorage access errors (e.g., in private browsing mode,
            // when cookies are disabled, or in environments where localStorage is unavailable)
        }

        // Return default theme if no valid saved preference exists
        return 'light-mode';
    }

    // Apply theme class to body immediately to prevent flash
    const theme = getThemeClass();
    document.documentElement.setAttribute('data-theme', theme);
    document.body.className = theme;
})();