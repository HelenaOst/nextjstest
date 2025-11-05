'use client'

import type { IMovie } from "@/models/IMovie";
import './MovieListCard.css';
import { PosterPreview } from "@/components/PosterPreview/PosterPreview";
import { ENDPOINTS } from "@/constants/apiUrls";
import Link from "next/link";

interface IMovieInfoProps {
    /** Movie data object containing id, title, poster, etc. */
    movie: IMovie;
    /**
     * Visual presentation mode of the card:
     * - `default`: standard layout
     * - `compact`: smaller, minimal layout
     * - `overlay`: text over image
     */
    variant?: 'default' | 'compact' | 'overlay';
}

/**
 * MovieListCard Component
 *
 * Represents a single movie item inside a grid or list.
 * Displays the movie poster and links to its details page.
 * The appearance adapts depending on the `variant` prop.
 */
const MovieListCard = ({ movie, variant = 'default' }: IMovieInfoProps) => {
    return (
        <div className={`movie-card movie-card--${variant}`}>
            {/**
             * Entire card acts as a clickable link.
             * Uses Next.js `Link` for client-side navigation to the movie details page.
             */}
            <Link
                href={ENDPOINTS.MOVIE_DETAILS(movie.id)}
                className="movie-card__link"
                aria-label={`Open details for ${movie.title}`}
            >
                {/**
                 * Poster image of the movie.
                 * Rendered via `PosterPreview` for unified image loading, sizing, and accessibility.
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
