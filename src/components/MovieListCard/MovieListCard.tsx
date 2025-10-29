'use client'

import type {IMovie} from "../../models/IMovie.ts";
import './MovieListCard.css';
import {PosterPreview} from "@/components/PosterPreview/PosterPreview";
import {ENDPOINTS} from "@/constants/apiUrls";
import Link from "next/link";

// -----------------------------
// MovieCardComponent Props
// -----------------------------

/**
 * Props for MovieCardComponent
 * @property movie - movie data to display, of type IMovie
 * @property variant - visual variant of the card ('default' | 'compact' | 'overlay')
 */
interface IMovieInfoProps {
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
const MovieListCard = ({ movie, variant = 'default' }: IMovieInfoProps) => {
    return (
        <div className={`movie-card movie-card--${variant}`}>
            {/* Link to movie details page */}
            <Link href={ENDPOINTS.MOVIE_DETAILS(movie.id)} className="movie-card__link">
                {/* Movie poster using PosterPreview */}
                <PosterPreview
                    posterPath={movie.poster_path}
                    size="w400"
                    alt={movie.title || 'Movie poster'}
                    isClickable={true}
                />
            </Link>
        </div>
    );
};

export default MovieListCard;