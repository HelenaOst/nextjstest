import type { IMovie } from "../../models/IMovie.ts";
import type { FC } from "react";
import { ENDPOINTS } from "../../constants/apiUrls.ts";
import { Link } from "react-router";
import { PosterPreview } from "../PosterPreview/PosterPreview.tsx";
import './MovieListCard.css';

// -----------------------------
// MovieCardComponent Props
// -----------------------------

/**
 * Props for MovieCardComponent
 * @property movie - movie data to display, of type IMovie
 * @property variant - visual variant of the card ('default' | 'compact' | 'overlay')
 */
type MovieInfoProps = {
    movie: IMovie;
    variant?: 'default' | 'compact' | 'overlay';
}

// -----------------------------
// MovieListCard
// -----------------------------

/**
 * Responsibilities:
 * - Displays movie poster using PosterPreview
 * - Wraps content in a link to movie details page
 * - Provides consistent poster handling with fallback images
 * - Supports different visual variants for various contexts
 *
 * Notes:
 * - Uses PosterPreview for consistent poster display
 * - Poster size is optimized for grid layout ('w400')
 * - Movie title is used as alt text for accessibility
 * - Supports compact and overlay variants for different layouts
 */
const MovieListCard: FC<MovieInfoProps> = ({ movie, variant = 'default' }) => {
    return (
        <div className={`movie-card movie-card--${variant}`}>
            {/* Link to movie details page */}
            <Link to={ENDPOINTS.MOVIE_DETAILS(movie.id)} className="movie-card__link">
                {/* Movie poster using PosterPreview */}
                <PosterPreview
                    posterPath={movie.poster_path}
                    size="w400"
                    alt={movie.title}
                    isClickable={true}
                />
            </Link>
        </div>
    );
};

export default MovieListCard;