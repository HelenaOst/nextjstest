'use client'

import "./MovieInfo.css";
import { PosterPreview } from "@/components/PosterPreview/PosterPreview";
import { StarsRating } from "@/components/StarsRating/StarsRating";
import { GenreBadge } from "@/components/GenreBadge/GenreBadge";
import { useRouter } from "next/navigation";
import { IMovieDetails } from "@/models/IMovieDetails";
import { ITrailer } from "@/models/ITrailersListResponse";

interface IMovieInfoProps {
    /** Full movie details object */
    movie: IMovieDetails;
    /** Optional trailer data (usually the first official trailer from YouTube) */
    trailer?: ITrailer;
}

/**
 * MovieInfo Component
 *
 * Displays detailed information about a selected movie,
 * including poster, metadata, genres, overview, and trailer video.
 * Provides navigation controls and clickable genres for filtering.
 */
export const MovieInfo = ({ movie, trailer }: IMovieInfoProps) => {
    const router = useRouter();

    /**
     * Navigate to the movie list page filtered by a specific genre.
     * Triggered when the user clicks a genre badge.
     */
    const handleGenreClick = (genreId: number) => {
        router.push(`/?genre=${genreId}&page=1`);
    };

    return (
        <div className="movie-detail-container">
            {/**
             * Left-side poster section.
             * Includes main poster image and a "Go back" action.
             */}
            <div className="movie-poster">
                <PosterPreview
                    posterPath={movie.poster_path}
                    size="w500"
                    alt={movie.title}
                    className="movie-detail__poster"
                />

                {/** Navigation controls (only "Go back" button for now) */}
                <div className="actions">
                    <button onClick={() => router.push('/')}>← Go back</button>
                </div>
            </div>

            {/**
             * Right-side content section containing detailed movie info.
             */}
            <div className="movie-info">
                {/** Movie title */}
                <h1>{movie.title}</h1>

                {/** Optional tagline (short slogan shown below title) */}
                {movie.tagline && <p className="tagline">{movie.tagline}</p>}

                {/** Rating block with stars and total vote count */}
                <StarsRating
                    rating={movie.vote_average}
                    voteCount={movie.vote_count}
                />

                {/**
                 * Movie metadata section:
                 * release year, runtime, and main production country.
                 */}
                <div className="movie-meta">
                    {/** Release year with fallback for missing or invalid date */}
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">📅</span>
                        <span>
                            Release year:
                            <span className="movie-meta-text">
                                {movie.release_date
                                    ? new Date(movie.release_date).getFullYear() || 'N/A'
                                    : 'N/A'}
                            </span>
                        </span>
                    </div>

                    {/** Runtime formatted as hours and minutes */}
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">⏱️</span>
                        <span>
                            Duration:
                            <span className="movie-meta-text">
                                {Math.floor(movie.runtime / 60)}hrs {movie.runtime % 60} min
                            </span>
                        </span>
                    </div>

                    {/** First production country listed (if available) */}
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">🌍</span>
                        <span>
                            Country:
                            <span className="movie-meta-text">
                                {movie.production_countries?.[0]?.name || 'N/A'}
                            </span>
                        </span>
                    </div>
                </div>

                {/**
                 * Genre section: renders clickable badges
                 * that navigate to filtered movie lists by genre.
                 */}
                <div className="genres">
                    {movie.genres.map((genre) => (
                        <GenreBadge
                            key={genre.id}
                            genre={genre}
                            onClick={handleGenreClick}
                            isClickable={true}
                        />
                    ))}
                </div>

                {/** Movie plot summary / description */}
                <div className="overview">
                    <h3>Overview</h3>
                    <p>{movie.overview}</p>
                </div>

                {/**
                 * Trailer section.
                 * Embeds a YouTube player if the trailer is available,
                 * otherwise displays a fallback message.
                 */}
                <div className="trailer-section">
                    <h3>🎬 Trailer</h3>
                    {trailer ? (
                        <iframe
                            width="560"
                            height="315"
                            src={`https://www.youtube.com/embed/${trailer.key}`}
                            title={trailer.name}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <p>No trailer available</p>
                    )}
                </div>
            </div>
        </div>
    );
};
