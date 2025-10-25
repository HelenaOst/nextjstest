import type { FC } from "react";
import { useNavigate } from "react-router";
import "./GenreBadge.css";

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
    const navigate = useNavigate();

    // -----------------------------
    // Event Handlers
    // -----------------------------
    const handleClick = () => {
        if (!isClickable) return;

        if (onClick) {
            onClick(genre.id);
        } else {
            navigate(`/?genre=${genre.id}&page=1`);
        }
    };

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