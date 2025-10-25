// src/components/StarsRating/StarsRating.tsx

import type { FC } from "react";
import "./StarsRating.css";

// -----------------------------
// StarsRating Props
// -----------------------------

interface IStarsRatingProps {
    /** Rating value from 0 to 10 (TMDB format) */
    rating: number;
    /** Total number of votes */
    voteCount: number;
    /** Maximum number of stars to display (default: 5) */
    maxStars?: number;
    /** Show numeric rating and vote count (default: true) */
    showDetails?: boolean;
}

// -----------------------------
// StarsRating Component
// -----------------------------

/**
 * Responsibilities:
 * - Displays movie rating as filled/unfilled stars
 * - Shows numeric rating and vote count
 * - Converts 10-point scale to 5-star scale
 *
 * @param rating - Movie rating (0-10)
 * @param voteCount - Number of votes
 * @param maxStars - Number of stars to display (default: 5)
 * @param showDetails - Whether to show numeric details (default: true)
 */
export const StarsRating: FC<IStarsRatingProps> = ({
                                                      rating,
                                                      voteCount,
                                                      maxStars = 5,
                                                      showDetails = true
                                                  }) => {
    // Convert 10-point rating to 5-star scale
    const starRating = (rating / 2);

    return (
        <div className="stars-rating">
            {/* Stars visualization */}
            <div className="stars-container">
                {Array.from({ length: maxStars }, (_, i) => (
                    <span
                        key={i}
                        className={i < starRating ? 'star filled' : 'star'}
                    >
                        ⭐
                    </span>
                ))}
            </div>

            {/* Numeric rating and votes */}
            {showDetails && (
                <span className="rating-details">
                    {rating.toFixed(1)}/10 ({voteCount.toLocaleString()} votes)
                </span>
            )}
        </div>
    );
};