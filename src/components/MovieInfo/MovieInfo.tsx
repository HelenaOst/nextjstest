'use client'

import "./MovieInfo.css";
import {PosterPreview} from "@/components/PosterPreview/PosterPreview";
import {StarsRating} from "@/components/StarsRating/StarsRating";
import {GenreBadge} from "@/components/GenreBadge/GenreBadge";
import {useRouter} from "next/navigation";
import {IMovieDetails} from "@/models/IMovieDetails";
import {ITrailer} from "@/models/ITrailersListResponse";

// MovieInfo Component Props
interface IMovieInfoProps {
    movie: IMovieDetails;
    trailer?: ITrailer;
}

/**
 * Movie Information Component
 *
 * Detailed view displaying comprehensive information about a single movie.
 * Renders a two-column layout with poster on the left and details on the right.
 *
 * Display sections:
 * - Movie poster with back navigation button
 * - Title, tagline, and rating
 * - Metadata (release year, duration, country)
 * - Genre badges (clickable filters)
 * - Synopsis/overview
 * - Embedded YouTube trailer (if available)
 */
export const MovieInfo = ({movie, trailer}: IMovieInfoProps) => {
    const router = useRouter();

    /**
     * Handles genre badge click event.
     *
     * Navigates to homepage with the selected genre filter applied.
     * Resets pagination to page 1 to ensure results are available.
     */
    const handleGenreClick = (genreId: number) => {
        router.push(`/?genre=${genreId}&page=1`);
    };

    return (
        <div className="movie-detail-container">
            {/*
              Left column: Movie poster and navigation.
              Displays high-resolution poster with back button.
            */}
            <div className="movie-poster">
                <PosterPreview
                    posterPath={movie.poster_path}
                    size="w500"
                    alt={movie.title}
                    className="movie-detail__poster"
                />

                {/* Back navigation to previous page */}
                <div className="actions">
                    <button onClick={() => router.push('/')}>← Go back</button>
                </div>
            </div>

            {/*
              Right column: Detailed movie information.
              Contains all metadata, descriptions, and media.
            */}
            <div className="movie-info">
                {/* Movie title */}
                <h1>{movie.title}</h1>

                {/* Optional tagline (marketing slogan) */}
                {movie.tagline && <p className="tagline">{movie.tagline}</p>}

                {/* Star rating with vote count */}
                <StarsRating
                    rating={movie.vote_average}
                    voteCount={movie.vote_count}
                />

                {/*
                  Metadata section: Release year, runtime, country.
                  Uses emoji icons for visual clarity.
                */}
                <div className="movie-meta">
                    {/* Release year with fallback handling */}
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">📅</span>
                        <span>
                            Release year:
                            <span className="movie-meta-text">
                                {movie.release_date
                                    ? new Date(movie.release_date).getFullYear() || 'N/A' // Handle invalid dates
                                    : 'N/A'
                                }
                            </span>
                        </span>
                    </div>

                    {/* Runtime converted to hours and minutes */}
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">⏱️</span>
                        <span>
                            Duration:
                            <span className="movie-meta-text">
                                {Math.floor(movie.runtime / 60)}hrs {movie.runtime % 60} min
                            </span>
                        </span>
                    </div>

                    {/* Primary production country */}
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

                {/*
                  Genre badges: Clickable chips that filter movies by genre.
                */}
                <div className="genres">
                    {movie.genres.map(genre => (
                        <GenreBadge
                            key={genre.id}
                            genre={genre}
                            onClick={handleGenreClick}
                            isClickable={true}
                        />
                    ))}
                </div>

                {/* Movie synopsis/description */}
                <div className="overview">
                    <h3>Overview</h3>
                    <p>{movie.overview}</p>
                </div>

                {/*
                  Trailer section: Embedded YouTube video player.
                  Shows fallback message if no trailer is available.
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