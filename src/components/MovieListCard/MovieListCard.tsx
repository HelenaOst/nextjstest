'use client'

import type {IMovie} from "../../models/IMovie.ts";
import './MovieListCard.css';
import {PosterPreview} from "@/components/PosterPreview/PosterPreview";
import {ENDPOINTS} from "@/constants/apiUrls";
import Link from "next/link";

/**
 * MovieListCard Component Props
 * @interface IMovieInfoProps
 * @property {IMovie} movie - Movie data object containing id, title, poster_path, etc.
 * @property {'default' | 'compact' | 'overlay'} [variant='default'] - Visual style variant for different layouts
 */
interface IMovieInfoProps {
    movie: IMovie;
    variant?: 'default' | 'compact' | 'overlay';
}

/**
 * Movie List Card Component
 *
 * A clickable card displaying a movie poster that links to the detailed movie page.
 * Supports multiple visual variants for different UI contexts (grid, list, carousel).
 *
 * Variants:
 * - 'default': Standard card with full poster and spacing
 * - 'compact': Smaller card for dense grid layouts
 * - 'overlay': Poster with text overlay effects
 *
 * Features:
 * - Responsive poster image with optimized sizing
 * - Hover effects and interactions (defined in CSS)
 * - Semantic link wrapping for accessibility
 * - Alt text fallback for missing titles
 *
 * @component
 * @param {IMovieInfoProps} props - Component props
 * @returns {JSX.Element} Rendered movie card
 *
 * @example
 * // Default variant in movie grid
 * <MovieListCard movie={movieData} />
 *
 * @example
 * // Compact variant for sidebar
 * <MovieListCard movie={movieData} variant="compact" />
 *
 * @example
 * // Overlay variant for hero sections
 * <MovieListCard movie={movieData} variant="overlay" />
 */
const MovieListCard = ({ movie, variant = 'default' }: IMovieInfoProps) => {
    return (
        <div className={`movie-card movie-card--${variant}`}>
            {/*
              Link wrapper: Makes entire card clickable.
              Navigates to movie details page with dynamic route.
            */}
            <Link href={ENDPOINTS.MOVIE_DETAILS(movie.id)} className="movie-card__link">
                {/*
                  Movie poster image.
                  - size="w400": Medium resolution optimized for card display
                  - isClickable: Adds hover cursor effects
                  - alt fallback: Ensures accessibility even if title is missing
                */}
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