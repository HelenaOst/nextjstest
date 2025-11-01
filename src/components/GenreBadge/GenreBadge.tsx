'use client'

import "./GenreBadge.css";
import {useRouter, useSearchParams} from "next/navigation";

/**
 * Genre data structure
 * @typedef {Object} Genre
 * @property {number} id - Unique genre identifier from TMDB API
 * @property {string} name - Display name of the genre (e.g., "Action", "Comedy")
 */

/**
 * GenreBadge Component Props
 * @interface IGenreBadgeProps
 * @property {Genre} genre - Genre object containing id and name
 * @property {(genreId: number) => void} [onClick] - Optional custom click handler (overrides default navigation)
 * @property {boolean} [isClickable=true] - Whether the badge is interactive (default: true)
 */
interface IGenreBadgeProps {
    genre: {
        id: number;
        name: string;
    };
    onClick?: (genreId: number) => void;
    isClickable?: boolean;
}

/**
 * Genre Badge Component
 *
 * An interactive button that represents a movie genre. Can be used as a filter
 * to navigate to movies of a specific genre, or as a display-only badge.
 *
 * Behavior modes:
 * 1. Custom handler: If onClick prop is provided, executes custom logic
 * 2. Default navigation: Updates URL query params to filter by genre
 * 3. Display-only: When isClickable=false, renders as non-interactive badge
 *
 * URL parameter handling (default mode):
 * - Sets 'genre' param to selected genre ID
 * - Resets 'page' to 1 (avoid empty results from pagination)
 * - Clears 'search' param (genre filter takes precedence)
 *
 * @component
 * @param {IGenreBadgeProps} props - Component props
 * @returns {JSX.Element} Rendered genre badge button
 *
 * @example
 * // Interactive genre filter (default behavior)
 * <GenreBadge genre={{ id: 28, name: "Action" }} />
 *
 * @example
 * // Display-only badge (non-clickable)
 * <GenreBadge genre={{ id: 35, name: "Comedy" }} isClickable={false} />
 *
 * @example
 * // Custom click handler
 * <GenreBadge
 *   genre={{ id: 18, name: "Drama" }}
 *   onClick={(genreId) => console.log(`Selected genre: ${genreId}`)}
 * />
 */
export const GenreBadge = ({
                               genre,
                               onClick,
                               isClickable = true
                           }: IGenreBadgeProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    /**
     * Handles genre badge click event.
     *
     * Decision flow:
     * 1. If not clickable, do nothing
     * 2. If custom onClick provided, execute it
     * 3. Otherwise, update URL params and navigate
     *
     * URL updates (default behavior):
     * - genre: Set to clicked genre ID
     * - page: Reset to 1 (prevent pagination issues)
     * - search: Removed (genre filter replaces search)
     *
     * @function
     * @returns {void}
     */
    const handleClick = () => {
        if (!isClickable) return;

        if (onClick) {
            // Execute custom click handler if provided
            onClick(genre.id);
        } else {
            // Default behavior: Update URL query parameters
            const params = new URLSearchParams(searchParams.toString());

            // Set genre filter
            params.set('genre', genre.id.toString());

            // Reset to first page (avoid showing page 5 of a genre with only 2 pages)
            params.set('page', '1');

            // Clear search query when genre is selected (mutually exclusive filters)
            params.delete('search');

            // Navigate to home page with updated query parameters
            router.push(`/?${params.toString()}`);
        }
    };

    return (
        <button
            type="button"
            className={`genre-badge ${isClickable ? "genre-badge--clickable" : ""}`}
            onClick={handleClick}
            disabled={!isClickable}
            aria-label={`Filter movies by ${genre.name} genre`}
        >
            {genre.name}
        </button>
    );
};