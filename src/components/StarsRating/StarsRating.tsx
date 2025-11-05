import "./StarsRating.css";

/**
 * StarsRating component
 * ---------------------
 * A reusable visual component that displays a star-based rating system.
 *
 * Converts a numeric rating (e.g., 0–10) into a 5-star visual scale.
 * Optionally shows additional rating details, such as numeric score and total votes.
 */

interface IStarsRatingProps {
    /** Numeric rating, typically from 0 to 10 */
    rating: number;

    /** Number of total votes for this rating */
    voteCount: number;

    /** Maximum number of stars to display (default: 5) */
    maxStars?: number;

    /** Whether to display numeric rating and vote count (default: true) */
    showDetails?: boolean;
}

export const StarsRating = ({
                                rating,
                                voteCount,
                                maxStars = 5,
                                showDetails = true
                            }: IStarsRatingProps) => {

    /**
     * Convert the 10-point rating scale to a 5-star scale.
     * Example: 8.0 → 4 stars.
     */
    const starRating = rating / 2;

    return (
        /**
         * Root wrapper that holds both the visual stars and optional details.
         */
        <div className="stars-rating">

            {/**
             * Container for star icons.
             * Uses an ARIA label to expose the exact rating value for screen readers.
             */}
            <div
                className="stars-container"
                aria-label={`Rating: ${rating} out of 10`}
            >
                {/**
                 * Generate an array of stars dynamically.
                 * Each star is filled if its index is less than the computed star rating.
                 */}
                {Array.from({ length: maxStars }, (_, i) => (
                    <span
                        key={i}
                        className={i < starRating ? 'star filled' : 'star'}
                        aria-hidden="true" // Decorative: rating value is already announced via aria-label
                    >
                        ⭐
                    </span>
                ))}
            </div>

            {/**
             * Conditionally render rating details (e.g., "8.5/10 (12,345 votes)")
             * This section is optional and controlled via `showDetails` prop.
             */}
            {showDetails && (
                <span className="rating-details">
                    {rating.toFixed(1)}/10 ({voteCount.toLocaleString()} votes)
                </span>
            )}
        </div>
    );
};
