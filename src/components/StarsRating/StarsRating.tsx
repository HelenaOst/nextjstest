import "./StarsRating.css";

/**
 * StarsRating Component Props
 * @interface IStarsRatingProps
 * @property {number} rating - Rating value from 0 to 10 (TMDB API format)
 * @property {number} voteCount - Total number of user votes for this rating
 * @property {number} [maxStars=5] - Maximum number of stars to display (typically 5)
 * @property {boolean} [showDetails=true] - Whether to show numeric rating and vote count text
 */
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
 *
 * @component
 * @param {IStarsRatingProps} props - Component props
 * @returns {JSX.Element} Rendered star rating display
 *
 * @example
 * // Full display with details (default)
 * <StarsRating rating={8.5} voteCount={12450} />
 * // Renders: ⭐⭐⭐⭐⭐ 8.5/10 (12,450 votes)
 *
 * @example
 * // Stars only (no numeric details)
 * <StarsRating rating={7.2} voteCount={3200} showDetails={false} />
 * // Renders: ⭐⭐⭐⭐ (3.6 stars filled)
 *
 * @example
 * // Custom star count
 * <StarsRating rating={8.0} voteCount={5000} maxStars={10} />
 * // Renders: 8 out of 10 stars filled
 */
export const StarsRating = ({
                                rating,
                                voteCount,
                                maxStars = 5,
                                showDetails = true
                            }: IStarsRatingProps) => {
    /**
     * Converts TMDB's 10-point rating to 5-star scale.
     *
     * Calculation: rating / 2
     * - 10.0 → 5.0 stars (perfect)
     * - 7.5 → 3.75 stars
     * - 5.0 → 2.5 stars
     * - 0.0 → 0 stars
     *
     * @type {number}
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