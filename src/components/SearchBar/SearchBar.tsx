'use client'
import {useState} from "react";
import "./SearchBar.css";
import {useRouter, useSearchParams} from "next/navigation";

// -----------------------------
// SearchBar
// -----------------------------

/**
 * Responsibilities:
 * - Allows users to type a movie name and search
 * - Requires at least 3 characters to trigger search
 * - Clears search input and URL parameters
 * - Supports Enter key submission
 * - Shows hint for remaining characters needed
 */
const SearchBar = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Local state to control input field
    const [localSearchInput, setLocalSearchInput] = useState('');

    /**
     * Updates local input state
     */
    const handleInputChange = (value: string) => {
        setLocalSearchInput(value);
    };

    /**
     * Handles search submission
     * - Trims input
     * - Checks minimum 3 characters
     * - Updates URL with `search` parameter
     */
    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        const trimmedValue = localSearchInput.trim();

        if (trimmedValue.length >= 3) {
            const params = new URLSearchParams();
            params.set('search', trimmedValue);
            router.push(`/?${params.toString()}`);
            setLocalSearchInput(''); // reset input after search
        }
    };

    /**
     * Clears the search input and URL parameters
     */
    const handleClearSearch = () => {
        setLocalSearchInput('');

        const params = new URLSearchParams(searchParams);
        params.delete('search');
        params.delete('page');

        if (params.toString()) {
            router.push(`/?${params.toString()}`);
        } else {
            router.push('/');
        }
    };

    /**
     * Handles Enter key submission in input
     */
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // Number of characters needed to reach minimum
    const charsNeeded = 3 - localSearchInput.length;
    const canSearch = localSearchInput.trim().length >= 3;

    return (
        <div className="search-bar">
            <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-container">
                    <input
                        type="text"
                        value={localSearchInput}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type to search movie"
                        className="search-input"
                    />

                    {/* Clear button */}
                    {localSearchInput && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="search-clear-button"
                            title="Clear search"
                        >
                            &times;
                        </button>
                    )}

                    {/* Submit button */}
                    <button
                        type="submit"
                        onClick={handleSearch}
                        disabled={!canSearch}
                        className="search-submit-button"
                        title="Search"
                    >
                        🔍
                    </button>
                </div>

                {/* Hint for remaining characters */}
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
