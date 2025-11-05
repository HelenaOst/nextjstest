'use client'

import "./GenreBadge.css";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * GenreBadge Component
 *
 * Displays a small interactive badge representing a movie genre.
 * Can be used both as:
 *  - A clickable filter (navigates or updates URL query)
 *  - A static label (when `isClickable` is false)
 *
 * Features:
 *  - Integrates with Next.js routing to apply genre-based filtering.
 *  - Supports custom click handler via props.
 *  - Provides accessible labels and visual states.
 */

// Component props definition
interface IGenreBadgeProps {
    genre: {
        id: number;    // Unique genre identifier
        name: string;  // Genre display name (e.g. "Action", "Comedy")
    };
    onClick?: (genreId: number) => void;  // Optional external click handler
    isClickable?: boolean;                // Enables or disables click behavior
}

export const GenreBadge = ({
                               genre,
                               onClick,
                               isClickable = true
                           }: IGenreBadgeProps) => {

    const router = useRouter();
    const searchParams = useSearchParams();

    /**
     * Handles user click on the badge.
     *
     * Behavior:
     *  - If the badge is not clickable → exit immediately.
     *  - If a custom onClick handler is provided → execute it.
     *  - Otherwise → update query parameters and navigate using Next.js router.
     *
     * Query logic:
     *  - Sets the "genre" parameter to the clicked genre.
     *  - Resets pagination to page 1.
     *  - Removes the "search" parameter (filters are mutually exclusive).
     */
    const handleClick = () => {
        if (!isClickable) return;

        if (onClick) {
            // Execute custom click handler if provided
            onClick(genre.id);
        } else {
            // Default behavior: update router query params
            const params = new URLSearchParams(searchParams.toString());

            // Apply genre filter
            params.set('genre', genre.id.toString());

            // Reset pagination to avoid out-of-range pages
            params.set('page', '1');

            // Remove search filter (genres and search cannot be active simultaneously)
            params.delete('search');

            // Navigate to homepage with updated query
            router.push(`/?${params.toString()}`);
        }
    };

    return (
        /**
         * Genre badge button.
         *
         * Visual states:
         *  - Default: standard badge style.
         *  - Clickable: adds hover/active effects via CSS.
         *
         * Accessibility:
         *  - ARIA label improves screen reader navigation.
         *  - Disabled state when interaction is not allowed.
         */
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
