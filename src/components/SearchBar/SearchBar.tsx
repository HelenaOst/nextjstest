'use client'
import {useState} from "react";
import "./SearchBar.css";
import {useRouter, useSearchParams} from "next/navigation";

/**
 * Search Bar Component
 *
 * Interactive search input for finding movies by title. Provides real-time
 * validation feedback and enforces a minimum character requirement to prevent
 * excessive API calls and poor results.
 *
 * Features:
 * - Minimum 3-character validation before search
 * - Real-time character count feedback
 * - Clear button to reset search
 * - Submit on Enter key or button click
 * - Automatic input clearing after successful search
 * - URL parameter management (preserves or clears appropriately)
 * - Disabled state for invalid searches
 *
 * Search behavior:
 * - Requires minimum 3 characters (prevents API spam)
 * - Trims whitespace before submission
 * - Clears genre filter when searching (mutually exclusive)
 * - Resets to page 1 on new search
 * - Clears input field after submission
 *
 * @component
 * @returns {JSX.Element} Rendered search bar with form controls
 *
 * @example
 * // Basic usage in header
 * <SearchBar />
 *
 * @example
 * // User types "inc" → Shows "Type 0 more characters to search"
 * // User types "ince" → Search button becomes enabled
 * // User clicks search → Navigates to /?search=ince
 */
const SearchBar = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    /**
     * Local controlled input state.
     *
     * Maintains the search query value independently from URL to allow
     * real-time validation without triggering navigation on each keystroke.
     *
     * @type {string}
     */
    const [localSearchInput, setLocalSearchInput] = useState('');

    /**
     * Updates local input state on user typing.
     *
     * @function
     * @param {string} value - New input value
     * @returns {void}
     */
    const handleInputChange = (value: string) => {
        setLocalSearchInput(value);
    };

    /**
     * Handles search form submission.
     *
     * Validates minimum character requirement (3 chars), trims whitespace,
     * and navigates to search results page. Clears all URL parameters except
     * the new search query to provide a fresh search context.
     *
     * Validation rules:
     * - Minimum 3 characters after trimming
     * - Whitespace is removed before validation
     *
     * URL handling:
     * - Creates fresh URL with only 'search' parameter
     * - Removes genre filter (mutually exclusive)
     * - Resets pagination (implied by fresh params)
     *
     * @function
     * @param {React.FormEvent} [e] - Optional form submit event
     * @returns {void}
     */
    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        const trimmedValue = localSearchInput.trim();

        // Validate minimum character requirement
        if (trimmedValue.length >= 3) {
            // Create fresh URL parameters (clears genre and pagination)
            const params = new URLSearchParams();
            params.set('search', trimmedValue);

            router.push(`/?${params.toString()}`);

            // Clear input after successful submission
            setLocalSearchInput('');
        }
    };

    /**
     * Clears the search input and removes search from URL.
     *
     * Preserves other URL parameters (like genre) if they exist,
     * allowing users to return to their previous filter state.
     *
     * @function
     * @returns {void}
     */
    const handleClearSearch = () => {
        // Clear local input
        setLocalSearchInput('');

        // Remove search and pagination from URL
        const params = new URLSearchParams(searchParams);
        params.delete('search');
        params.delete('page'); // Reset pagination when clearing search

        // Navigate to cleaned URL or homepage
        if (params.toString()) {
            router.push(`/?${params.toString()}`);
        } else {
            router.push('/');
        }
    };

    /**
     * Handles Enter key submission in input field.
     *
     * Provides keyboard shortcut for search submission as an
     * alternative to clicking the search button.
     *
     * @function
     * @param {React.KeyboardEvent} e - Keyboard event
     * @returns {void}
     */
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    /**
     * Number of characters remaining to meet minimum requirement.
     * Used for user feedback in hint message.
     *
     * @type {number}
     */
    const charsNeeded = 3 - localSearchInput.length;

    /**
     * Whether search can be submitted (meets minimum length).
     * Used to enable/disable submit button.
     *
     * @type {boolean}
     */
    const canSearch = localSearchInput.trim().length >= 3;

    return (
        <div className="search-bar">
            <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-container">
                    {/* Search input field */}
                    <input
                        type="text"
                        value={localSearchInput}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type to search movie"
                        className="search-input"
                        aria-label="Search movies"
                    />

                    {/*
                      Clear button: Removes search query and resets input.
                      Only visible when input has content.
                    */}
                    {localSearchInput && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="search-clear-button"
                            title="Clear search"
                            aria-label="Clear search input"
                        >
                            &times;
                        </button>
                    )}

                    {/*
                      Submit button: Triggers search when validation passes.
                      Disabled when input is below minimum character requirement.
                    */}
                    <button
                        type="submit"
                        onClick={handleSearch}
                        disabled={!canSearch}
                        className="search-submit-button"
                        title="Search"
                        aria-label="Submit search"
                    >
                        🔍
                    </button>
                </div>

                {/*
                  Character count hint: Provides real-time feedback.
                  Only shown when user has started typing but hasn't met minimum.
                */}
                <div className="search-hint">
                    {localSearchInput.length > 0 && localSearchInput.length < 3 && (
                        <small>
                            Type {charsNeeded} more character{charsNeeded > 1 ? 's' : ''} to search
                        </small>
                    )}
                </div>
            </form>
        </div>
    );
};

export default SearchBar;