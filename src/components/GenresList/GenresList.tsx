'use client'

import type { IGenre } from "@/models/IGenre";
import './GenresList.css';
import { useRouter, useSearchParams } from "next/navigation";

/**
 * GenresList Component
 *
 * Displays a horizontally scrollable list of movie genres.
 * Allows users to filter movies by genre, clear filters, or show all movies.
 *
 * Features:
 *  - Integrates with Next.js router and query params for dynamic filtering.
 *  - Automatically highlights the selected genre.
 *  - Provides accessible buttons (ARIA support).
 *  - Handles mutually exclusive filters (genre vs. search).
 */

// Props definition for GenresList component
interface IGenrePanelProps {
    genres: IGenre[];           // Array of available genres from API or state
    selectedGenreId: string;    // Currently active genre ID from URL query
}

export default function GenresList({ genres, selectedGenreId }: IGenrePanelProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    /**
     * Handles user click on a specific genre chip.
     * Updates the URL query parameters to reflect the selected genre.
     *
     * Behavior:
     *  - If the clicked genre is already active → deselect it (toggle off).
     *  - Otherwise → set new genre, clear search, reset pagination to page 1.
     */
    const handleGenreClick = (genreId: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (genreId === selectedGenreId) {
            // Toggle off: clicking active genre deselects it
            params.delete("genre");
        } else {
            // Select new genre
            params.set("genre", genreId);

            // Clear search term (genres and search are mutually exclusive)
            params.delete("search");

            // Reset pagination when filter changes
            params.set("page", "1");
        }

        // Push updated query parameters to the router
        router.push(`/?${params.toString()}`);
    };

    /**
     * Handles the "All Movies" button click.
     * Clears genre and search filters, showing the complete movie list.
     */
    const handleAllClick = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("genre");
        params.delete("search");
        router.push(`/?${params.toString()}`);
    };

    /**
     * Returns dynamic class names for a genre chip button.
     * Adds visual indicators for active state and adjusts layout for long names.
     */
    const getGenreClassName = (genreName: string, genreId: string) => {
        const baseClass = `genre-chip ${selectedGenreId === genreId ? 'genre-chip-active' : ''}`;

        // Apply special class for long genre names to prevent overflow
        if (genreName.length > 12) {
            return `${baseClass} genre-chip-long`;
        }

        return baseClass;
    };

    return (
        /**
         * Wrapper for horizontally scrollable genre list.
         * Contains a set of buttons (chips) for each genre.
         * Includes the "All Movies" option to reset filters.
         */
        <div className="genres-panel">
            <div className="genres-scroll-container">
                <div className="genres-list">

                    {/* "All Movies" button - resets filters and shows all results */}
                    <button
                        onClick={handleAllClick}
                        className={`genre-chip genre-chip-all ${!selectedGenreId ? 'genre-chip-active' : ''}`}
                        aria-pressed={!selectedGenreId}
                        aria-label="Show all movies"
                    >
                        All Movies
                    </button>

                    {/* Dynamically render genre chips from provided genre list */}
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
