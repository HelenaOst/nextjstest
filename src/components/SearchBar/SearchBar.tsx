'use client'

import { useState } from "react";
import "./SearchBar.css";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * SearchBar component
 * -------------------
 * A client-side search bar that integrates with Next.js routing.
 *
 * - Supports live input validation (minimum 3 characters).
 * - Updates the URL search parameters dynamically via `useRouter`.
 * - Allows clearing the input and resetting the query state.
 * - Provides accessible controls and visual feedback.
 */
const SearchBar = () => {
    /** Next.js navigation hooks for managing URL parameters and routing */
    const router = useRouter();
    const searchParams = useSearchParams();

    /** Local state for managing the user’s current search input */
    const [localSearchInput, setLocalSearchInput] = useState('');

    /**
     * Updates local search input when the user types in the field.
     * @param value - The new value entered by the user.
     */
    const handleInputChange = (value: string) => {
        setLocalSearchInput(value);
    };

    /**
     * Handles form submission or manual search button click.
     * Trims whitespace, validates input length, and updates the URL query string.
     */
    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        const trimmedValue = localSearchInput.trim();

        // Validate minimum character requirement
        if (trimmedValue.length >= 3) {
            // Create a new query string (clears genre and pagination filters)
            const params = new URLSearchParams();
            params.set('search', trimmedValue);

            // Push the new search query to the router
            router.push(`/?${params.toString()}`);

            // Reset input after submission for cleaner UX
            setLocalSearchInput('');
        }
    };

    /**
     * Clears the current search input and removes related query parameters.
     * Resets pagination and returns the user to the default or previous filtered state.
     */
    const handleClearSearch = () => {
        setLocalSearchInput('');

        const params = new URLSearchParams(searchParams);
        params.delete('search');
        params.delete('page'); // Reset pagination when clearing search

        // Navigate to a clean URL or homepage if all params were removed
        if (params.toString()) {
            router.push(`/?${params.toString()}`);
        } else {
            router.push('/');
        }
    };

    /**
     * Enables submitting the search by pressing the Enter key.
     * Improves accessibility and UX for keyboard users.
     */
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    /** Remaining characters required before search becomes active */
    const charsNeeded = 3 - localSearchInput.length;

    /** Determines if the search can be performed */
    const canSearch = localSearchInput.trim().length >= 3;

    return (
        /**
         * Main container for the search form.
         * Handles layout, input field, buttons, and hint display.
         */
        <div className="search-bar">
            <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-container">

                    {/** Text input field for user search query */}
                    <input
                        type="text"
                        value={localSearchInput}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type to search movie"
                        className="search-input"
                        aria-label="Search movies"
                    />

                    {/** Clear (×) button appears only when input is not empty */}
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

                    {/** Search submit button (disabled until input meets 3-character requirement) */}
                    <button
                        type="submit"
                        onClick={handleSearch}
                        disabled={!canSearch}
                        className="search-submit-button"
                        title="Search"
                        aria-label="Submit search"
                    >
                        🔎︎
                    </button>
                </div>

                {/** Displays a live hint when user input is too short for a valid search */}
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
