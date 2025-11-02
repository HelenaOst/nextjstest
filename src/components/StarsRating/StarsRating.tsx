import "./StarsRating.css";

// StarsRating Component Props
interface IStarsRatingProps {
    rating: number;
    voteCount: number;
    maxStars?: number;
    showDetails?: boolean;
}

/**
 * Stars Rating Component
 *
 * Visual star-based rating display that converts TMDB's 10-point rating system
 * to a more familiar 5-star format. Shows filled stars based on rating value
 * and optionally displays numeric details.
 *
 * Rating conversion:
 * - TMDB rating (0-10) is divided by 2 to get 5-star equivalent
 * - Example: 7.5/10 becomes 3.75 stars (3 filled, 1 partial)
 * - Partial stars are handled by CSS (via decimal comparison)
 *
 * Features:
 * - Visual star representation (⭐ emoji)
 * - Automatic conversion from 10-point to 5-star scale
 * - Optional numeric details (rating/10 and vote count)
 * - Formatted vote count with locale-aware thousands separators
 * - Configurable number of stars (defaults to 5)
 */
export const StarsRating = ({
                                rating,
                                voteCount,
                                maxStars = 5,
                                showDetails = true
                            }: IStarsRatingProps) => {
    /**
     * Converts TMDB's 10-point rating to 5-star scale.
     */
    const starRating = (rating / 2);

    return (
        <div className="stars-rating">
            {/*
              Stars visualization: Renders star emojis based on rating.
              Filled class is applied to stars below the starRating threshold.
            */}
            <div className="stars-container" aria-label={`Rating: ${rating} out of 10`}>
                {Array.from({ length: maxStars }, (_, i) => (
                    <span
                        key={i}
                        className={i < starRating ? 'star filled' : 'star'}
                        aria-hidden="true" // Decorative, actual rating in parent aria-label
                    >
                        ⭐
                    </span>
                ))}
            </div>

            {/*
              Numeric rating details: Shows exact rating and vote count.
              Vote count is formatted with locale-aware separators (e.g., 1,234).
            */}
            {showDetails && (
                <span className="rating-details">
                    {rating.toFixed(1)}/10 ({voteCount.toLocaleString()} votes)
                </span>
            )}
        </div>
    );
};