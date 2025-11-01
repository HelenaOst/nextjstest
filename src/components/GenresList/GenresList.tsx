'use client'

import type {IGenre} from "@/models/IGenre";
import './GenresList.css';
import {useRouter, useSearchParams} from "next/navigation";

/**
 * GenresList Component Props
 * @interface IGenrePanelProps
 * @property {IGenre[]} genres - Array of available movie genres from TMDB API
 * @property {string} selectedGenreId - Currently active genre ID (empty string if none selected)
 */
interface IGenrePanelProps {
    genres: IGenre[];
    selectedGenreId: string;
}

/**
 * Genres List Component
 *
 * A horizontal scrollable panel displaying genre filter chips. Allows users
 * to filter movies by genre or view all movies. Provides visual feedback
 * for the currently selected genre.
 *
 * Features:
 * - "All Movies" button to clear genre filter
 * - Toggle behavior: clicking active genre deselects it
 * - Auto-reset to page 1 when changing genres
 * - Clears search query when genre is selected (mutually exclusive filters)
 * - Dynamic styling for long genre names
 * - Accessible with ARIA attributes
 *
 * @component
 * @param {IGenrePanelProps} props - Component props
 * @returns {JSX.Element} Rendered genres filter panel
 *
 * @example
 * // With no genre selected
 * <GenresList genres={allGenres} selectedGenreId="" />
 *
 * @example
 * // With Action genre selected
 * <GenresList genres={allGenres} selectedGenreId="28" />
 */
export default function GenresList({genres, selectedGenreId}: IGenrePanelProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    /**
     * Handles genre chip click event.
     *
     * Behavior:
     * - If clicking the currently selected genre: deselects it (toggle off)
     * - If clicking a different genre: selects it and updates URL
     *
     * URL parameter updates:
     * - genre: Set to clicked genre ID (or removed if toggling off)
     * - search: Removed (genre filter replaces search)
     * - page: Reset to 1 (prevent pagination issues)
     *
     * @function
     * @param {string} genreId - ID of the clicked genre
     * @returns {void}
     */
    const handleGenreClick = (genreId: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (genreId === selectedGenreId) {
            // Toggle off: clicking active genre deselects it
            params.delete("genre");
        } else {
            // Select new genre
            params.set("genre", genreId);
            // Clear search (mutually exclusive filters)
            params.delete("search");
            // Reset pagination
            params.set("page", "1");
        }

        router.push(`/?${params.toString()}`);
    };

    /**
     * Handles "All Movies" button click.
     *
     * Clears all filters (genre and search) to show unfiltered movie list.
     * Preserves pagination if user was browsing all movies.
     *
     * @function
     * @returns {void}
     */
    const handleAllClick = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("genre");
        params.delete("search");
        router.push(`/?${params.toString()}`);
    };

    /**
     * Generates dynamic CSS class names for genre chips.
     *
     * Applies conditional classes based on:
     * - Selection state: 'genre-chip-active' if genre is selected
     * - Name length: 'genre-chip-long' for names exceeding 12 characters
     *
     * @function
     * @param {string} genreName - Display name of the genre
     * @param {string} genreId - Unique identifier of the genre
     * @returns {string} Concatenated CSS class names
     *
     * @example
     * getGenreClassName("Action", "28")
     * // Returns: "genre-chip" or "genre-chip genre-chip-active"
     *
     * @example
     * getGenreClassName("Science Fiction", "878")
     * // Returns: "genre-chip genre-chip-long" (name > 12 chars)
     */
    const getGenreClassName = (genreName: string, genreId: string) => {
        const baseClass = `genre-chip ${selectedGenreId === genreId ? 'genre-chip-active' : ''}`;

        // Apply special styling for long genre names to prevent overflow
        if (genreName.length > 12) {
            return `${baseClass} genre-chip-long`;
        }

        return baseClass;
    };

    return (
        <div className="genres-panel">
            <div className="genres-scroll-container">
                <div className="genres-list">
                    {/* "All Movies" button - always first, shows unfiltered list */}
                    <button
                        onClick={handleAllClick}
                        className={`genre-chip genre-chip-all ${
                            !selectedGenreId ? 'genre-chip-active' : ''
                        }`}
                        aria-pressed={!selectedGenreId}
                        aria-label="Show all movies"
                    >
                        All Movies
                    </button>

                    {/* Genre filter chips with automatic wrapping */}
                    {genres.map((genre) => (
                        <button
                            key={genre.id}
                            onClick={() => handleGenreClick(genre.id.toString())}
                            className={getGenreClassName(genre.name, genre.id.toString())}
                            data-genre={genre.name}
                            aria-pressed={selectedGenreId === genre.id.toString()}
                            aria-label={`Filter by ${genre.name} genre`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}