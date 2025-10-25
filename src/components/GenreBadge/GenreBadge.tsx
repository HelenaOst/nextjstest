'use client'

import type {FC} from "react";
import "./GenreBadge.css";
import {useRouter, useSearchParams} from "next/navigation";

// -----------------------------
// Props Interface
// -----------------------------
interface IGenreBadgeProps {
    genre: {
        id: number;
        name: string;
    };
    onClick?: (genreId: number) => void;
    isClickable?: boolean;
}

// -----------------------------
// GenreBadge
// -----------------------------

/**
 * Responsibilities:
 * - Displays genre as a styled badge/button
 * - Handles click navigation to genre-filtered movie list
 * - Can use custom click handler or default navigation
 * - Supports disabled (non-clickable) state
 */
export const GenreBadge: FC<IGenreBadgeProps> = ({
                                                     genre,
                                                     onClick,
                                                     isClickable = true
                                                 }) => {
    const router = useRouter()
    const searchParams = useSearchParams()

    // -----------------------------
    // Event Handlers
    // -----------------------------
    const handleClick = () => {
        if (!isClickable) return;

        if (onClick) {
            onClick(genre.id);
        } else {
           const params = new URLSearchParams(searchParams.toString())
            params.set('genre', genre.id.toString())
            params.set('page', '1')
            //скидаємо пошук при виборі жанру
            params.delete('search')

            // Навігація з оновленими параметрами
            router.push(`/?${params.toString()}`)
        }
    };

    const isActive = searchParams.get('genre') === genre.id.toString()

    // -----------------------------
    // Render
    // -----------------------------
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